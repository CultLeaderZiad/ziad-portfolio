import { fail, isAdmin, sameOrigin } from '@/lib/auth';
import { deleteMedia, readSite } from '@/lib/store';
export async function DELETE(r) {
  if (!sameOrigin(r) || !(await isAdmin())) return fail('سجّل دخولك تاني', 401);
  const id = new URL(r.url).searchParams.get('id') ?? '';
  try {
    if (id && JSON.stringify(await readSite()).includes(id)) return fail('الملف ده مستخدم في الموقع. شيله من مكانه واحفظ الأول', 409);
    await deleteMedia(id);
  } catch (e) {
    console.error(e);
    return fail('قاعدة البيانات مش متاحة دلوقتي', 503);
  }
  return Response.json({ ok: true });
}
