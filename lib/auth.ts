import 'server-only';
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

const NAME = 'admin_session', HOURS = 12;
const secret = () => { const s = process.env.SESSION_SECRET; return s && s.length >= 32 ? s : null; };
export const configured = () => !!secret() && (process.env.ADMIN_PASSWORD?.length ?? 0) >= 12 && !!process.env.ADMIN_EMAIL?.includes('@');
const same = (a: string, b: string) => timingSafeEqual(createHash('sha256').update(a).digest(), createHash('sha256').update(b).digest());
const mail = (s: string) => s.trim().toLowerCase();
// Email and password are part of the key, so changing either signs every session out.
const sign = (exp: string) => createHmac('sha256', secret()! + process.env.ADMIN_PASSWORD + mail(process.env.ADMIN_EMAIL!)).update(exp).digest('hex');

export const checkLogin = (e: unknown, p: unknown) => {
  if (!configured() || typeof e !== 'string' || typeof p !== 'string') return false;
  const okMail = same(mail(e), mail(process.env.ADMIN_EMAIL!)), okPass = same(p, process.env.ADMIN_PASSWORD!);
  return okMail && okPass;
};
export async function signIn() {
  const exp = String(Date.now() + HOURS * 36e5);
  (await cookies()).set(NAME, `${exp}.${sign(exp)}`, { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: HOURS * 3600 });
}
export const signOut = async () => { (await cookies()).delete(NAME); };
export async function isAdmin() {
  if (!configured()) return false;
  const [exp, mac] = ((await cookies()).get(NAME)?.value ?? '').split('.');
  return !!exp && !!mac && Number(exp) > Date.now() && same(mac, sign(exp));
}
/** Rejects cross-site writes. */
export const sameOrigin = (r: Request) => { try { return new URL(r.headers.get('origin') ?? '').host === r.headers.get('host'); } catch { return false; } };
export const ip = (r: Request) => (r.headers.get('x-real-ip') ?? r.headers.get('x-forwarded-for')?.split(',')[0] ?? 'local').trim();
export const fail = (error: string, status: number) => Response.json({ error }, { status });
