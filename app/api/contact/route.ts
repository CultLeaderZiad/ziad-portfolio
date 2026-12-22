import { fail, ip, sameOrigin } from '@/lib/auth';
import { addMessage, allow } from '@/lib/store';
export async function POST(r: Request) {
  if (!sameOrigin(r)) return fail('forbidden', 403);
  const b = await r.json().catch(() => ({}));
  const s = (v: unknown, n: number) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
  const m = { name: s(b.name, 120), reply: s(b.reply, 200), body: s(b.body, 4000) };
  if (b.website) return Response.json({ ok: true });
  if (!m.body || !/^\S+@\S+\.\S+$/.test(m.reply)) return fail('invalid', 400);
  try { if (!(await allow('contact:' + ip(r), 5, 60))) return fail('limit', 429); await addMessage(m); }
  catch (e) { console.error(e); return fail('unavailable', 503); }
  return Response.json({ ok: true });
}
