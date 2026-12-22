import sharp from 'sharp';
import { fail, isAdmin, sameOrigin } from '@/lib/auth';
import { isPdf, saveMedia } from '@/lib/store';
export async function POST(r) {
  if (!sameOrigin(r) || !(await isAdmin())) return fail('سجّل دخولك تاني', 401);
  const file = (await r.formData().catch(() => null))?.get('file');
  if (!(file instanceof File) || file.size > 4_000_000) return fail('الملف لازم يكون أقل من 4 ميجا', 400);
  const raw = Buffer.from(await file.arrayBuffer());
  let out;
  if (isPdf(raw)) out = raw;
  else
    try {
      const img = sharp(raw, { limitInputPixels: 5e7 });
      if (!['jpeg', 'png', 'webp', 'heif'].includes((await img.metadata()).format ?? '')) throw new Error('format');
      out = await img.rotate().resize({ width: 1800, height: 2400, fit: 'inside', withoutEnlargement: true }).webp({ quality: 84 }).toBuffer();
    } catch {
      return fail('الملف ده مش صورة مدعومة. استخدم JPG أو PNG أو WebP', 400);
    }
  try {
    return Response.json({ url: await saveMedia(out) });
  } catch (e) {
    console.error(e);
    return fail('رفع الصورة فشل. اتأكد إن DATABASE_URL مظبوط', 503);
  }
}
