import { revalidatePath } from 'next/cache';
import { fail, isAdmin, sameOrigin } from '@/lib/auth';
import { clean, schema } from '@/lib/schema';
import { saveSite } from '@/lib/store';
export async function PUT(r) {
  if (!sameOrigin(r) || !(await isAdmin())) return fail('سجّل دخولك تاني', 401);
  const input = await r.json().catch(() => null);
  if (!input || schema.some((x) => !(x.k in input))) return fail('البيانات ناقصة', 400);
  const errors = [],
    site = clean(schema, input, '', errors);
  if (errors.length) return fail(errors.slice(0, 4).join(' | '), 400);
  try {
    await saveSite(site);
  } catch (e) {
    console.error(e);
    return fail('الحفظ فشل. اتأكد إن DATABASE_URL مظبوط', 503);
  }
  revalidatePath('/', 'layout');
  return Response.json({ ok: true });
}
