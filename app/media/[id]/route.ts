import { isPdf, readMedia } from '@/lib/store';
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const b = await readMedia((await params).id);
  return b && !isPdf(b) ? new Response(new Uint8Array(b), { headers: { 'content-type': 'image/webp', 'cache-control': 'public, max-age=31536000, immutable', 'x-content-type-options': 'nosniff' } }) : new Response('Not found', { status: 404 });
}
