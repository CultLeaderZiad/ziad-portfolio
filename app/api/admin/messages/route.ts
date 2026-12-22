import { fail, isAdmin, sameOrigin } from '@/lib/auth';
import { deleteMessage } from '@/lib/store';
export async function DELETE(r: Request) {
  if (!sameOrigin(r) || !(await isAdmin())) return fail('سجّل دخولك تاني', 401);
  await deleteMessage(new URL(r.url).searchParams.get('id') ?? ''); return Response.json({ ok: true });
}
