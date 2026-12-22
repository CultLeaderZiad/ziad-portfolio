import { isAdmin } from '@/lib/auth';
import { isPdf, readMedia, readSite } from '@/lib/store';
/** The CV opens only while its switch in /admin is on. The owner can always preview it. */
export async function GET() {
  const none = new Response('Not found', { status: 404 });
  const { links } = await readSite().catch(() => ({ links: null }));
  if (!links?.cv || !(links.showCv || (await isAdmin()))) return none;
  const b = await readMedia(links.cv.split('/').pop());
  return b && isPdf(b)
    ? new Response(new Uint8Array(b), {
        headers: { 'content-type': 'application/pdf', 'content-disposition': 'inline; filename="Ziad_Sabry_CV.pdf"', 'cache-control': 'private, no-store', 'x-content-type-options': 'nosniff' },
      })
    : none;
}
