import { checkLogin, configured, fail, ip, sameOrigin, signIn, signOut } from '@/lib/auth';
import { allow } from '@/lib/store';
export async function POST(r) {
  if (!sameOrigin(r)) return fail('طلب مرفوض', 403);
  if (!configured()) return fail('ضيف ADMIN_EMAIL و ADMIN_PASSWORD (12 حرف أو أكتر) و SESSION_SECRET في إعدادات البيئة', 503);
  try {
    if (!(await allow('login:' + ip(r), 8, 15))) return fail('محاولات كتير. جرّب بعد ربع ساعة', 429);
  } catch (e) {
    console.error(e);
    return fail('قاعدة البيانات مش متاحة دلوقتي', 503);
  }
  const { email, password } = await r.json().catch(() => ({}));
  if (!checkLogin(email, password)) return fail('الإيميل أو الباسورد غلط', 401);
  await signIn();
  return Response.json({ ok: true });
}
export async function DELETE(r) {
  if (!sameOrigin(r)) return fail('طلب مرفوض', 403);
  await signOut();
  return Response.json({ ok: true });
}
