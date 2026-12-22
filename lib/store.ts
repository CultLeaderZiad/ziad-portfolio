import 'server-only';
import { randomUUID } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import postgres from 'postgres';
import { seed, type Site } from './content';

export type Message = { id: string; name: string; reply: string; body: string; at: string };
const url = process.env.DATABASE_URL;
const dir = path.join(process.cwd(), 'data');

type G = { sql?: postgres.Sql; ready?: Promise<unknown>; hits?: Map<string, number[]>; last?: Site };
const g = globalThis as unknown as { __portfolio?: G };
const mem: G = (g.__portfolio ??= {});

// Tables live in their own schema so Supabase's public REST API never exposes them.
// Always store the result in a variable first: Turbopack's minifier drops the parentheses in (await db())`...`.
async function db() {
  const sql = (mem.sql ??= postgres(url!, { prepare: false, max: 3, idle_timeout: 20, connect_timeout: 10, onnotice: () => {} }));
  mem.ready ??= sql.unsafe(`create schema if not exists portfolio;
    create table if not exists portfolio.site(id int primary key check (id = 1), data jsonb not null, updated_at timestamptz not null default now());
    create table if not exists portfolio.media(id uuid primary key, bytes bytea not null, created_at timestamptz not null default now());
    create table if not exists portfolio.messages(id uuid primary key, name text not null, reply text not null, body text not null, at timestamptz not null default now());
    create table if not exists portfolio.hits(key text not null, at timestamptz not null default now());
    create index if not exists hits_key on portfolio.hits(key, at);`).catch((e) => { mem.ready = undefined; throw e; });
  await mem.ready;
  return sql;
}
const readJson = async <T,>(f: string, d: T): Promise<T> => {
  try { return JSON.parse(await fs.readFile(path.join(dir, f), 'utf8')); } catch (e: any) { if (e.code === 'ENOENT') return d; throw e; }
};
const writeJson = async (f: string, v: unknown) => {
  await fs.mkdir(dir, { recursive: true });
  const tmp = path.join(dir, `${f}.${randomUUID()}.tmp`);
  await fs.writeFile(tmp, JSON.stringify(v, null, 1)); await fs.rename(tmp, path.join(dir, f));
};

/** Throws when storage is unreachable: the admin must never edit seed data by mistake. */
export async function readSite(): Promise<Site> {
  if (!url) return { ...seed, ...(await readJson<Partial<Site>>('site.json', {})) };
  const sql = await db();
  const [row] = await sql`select data from portfolio.site where id = 1`;
  return { ...seed, ...(row?.data ?? {}) };
}
/**
 * Public pages. If the database is down, use the last copy read, then let Next keep serving its cached page.
 * The built-in content is only for builds: falling back to it live would bring hidden items back.
 */
export async function getSite(): Promise<Site> {
  try { return (mem.last = await readSite()); } catch (e) {
    console.error('content store unavailable', e);
    if (mem.last) return mem.last;
    if (process.env.NEXT_PHASE === 'phase-production-build') return seed;
    throw e;
  }
}
export async function saveSite(site: Site) {
  if (!url) return writeJson('site.json', site);
  const sql = await db();
  await sql`insert into portfolio.site(id, data) values (1, ${sql.json(site as any)}) on conflict (id) do update set data = excluded.data, updated_at = now()`;
}
export async function saveMedia(bytes: Buffer) {
  const id = randomUUID();
  if (!url) { await fs.mkdir(path.join(dir, 'media'), { recursive: true }); await fs.writeFile(path.join(dir, 'media', id), bytes); }
  else { const sql = await db(); await sql`insert into portfolio.media(id, bytes) values (${id}, ${bytes})`; }
  return `/media/${id}`;
}
/** Every uploaded file, newest first. */
export async function listMedia(): Promise<{ id: string; pdf: boolean }[]> {
  if (!url) {
    const names = await fs.readdir(path.join(dir, 'media')).catch(() => [] as string[]);
    const all = await Promise.all(names.map(async (id) => { const p = path.join(dir, 'media', id); return { id, at: (await fs.stat(p)).mtimeMs, pdf: isPdf(await fs.readFile(p)) }; }));
    return all.sort((a, b) => b.at - a.at).map(({ id, pdf }) => ({ id, pdf }));
  }
  const sql = await db();
  return (await sql`select id, substring(bytes from 1 for 5) = '%PDF-'::bytea as pdf from portfolio.media order by created_at desc`) as unknown as { id: string; pdf: boolean }[];
}
export async function deleteMedia(id: string) {
  if (!/^[0-9a-f-]{36}$/.test(id)) return;
  if (!url) return fs.rm(path.join(dir, 'media', id), { force: true });
  const sql = await db(); await sql`delete from portfolio.media where id = ${id}`;
}
export const isPdf = (b: Buffer) => b.subarray(0, 5).toString('latin1') === '%PDF-';
export async function readMedia(id: string): Promise<Buffer | null> {
  if (!/^[0-9a-f-]{36}$/.test(id)) return null;
  if (!url) return fs.readFile(path.join(dir, 'media', id)).catch(() => null);
  const sql = await db();
  const [row] = await sql`select bytes from portfolio.media where id = ${id}`;
  return row?.bytes ?? null;
}
export async function addMessage(m: Pick<Message, 'name' | 'reply' | 'body'>) {
  const id = randomUUID();
  if (!url) { const all = await readJson<Message[]>('messages.json', []); return writeJson('messages.json', [{ id, ...m, at: new Date().toISOString() }, ...all].slice(0, 500)); }
  const sql = await db();
  await sql`insert into portfolio.messages(id, name, reply, body) values (${id}, ${m.name}, ${m.reply}, ${m.body})`;
}
export async function listMessages(): Promise<Message[]> {
  if (!url) return readJson('messages.json', []);
  const sql = await db();
  return (await sql`select id, name, reply, body, at from portfolio.messages order by at desc limit 200`) as unknown as Message[];
}
export async function deleteMessage(id: string) {
  if (!url) return writeJson('messages.json', (await listMessages()).filter((m) => m.id !== id));
  if (/^[0-9a-f-]{36}$/.test(id)) { const sql = await db(); await sql`delete from portfolio.messages where id = ${id}`; }
}
/** Records an attempt and says whether the key is still under its limit for the window. */
export async function allow(key: string, limit: number, minutes: number) {
  if (!url) {
    const m = (mem.hits ??= new Map()), now = Date.now(), list = (m.get(key) ?? []).filter((x: number) => now - x < minutes * 6e4);
    list.push(now); m.set(key, list); return list.length <= limit;
  }
  const sql = await db();
  await sql`insert into portfolio.hits(key) values (${key})`;
  await sql`delete from portfolio.hits where at < now() - interval '1 day'`;
  const [r] = await sql`select count(*)::int as n from portfolio.hits where key = ${key} and at > now() - make_interval(mins => ${minutes})`;
  return r.n <= limit;
}
