import { notFound } from 'next/navigation';
import { PostView } from '@/components/Blog';
import { publicSite } from '@/lib/content';
import { getSite } from '@/lib/store';
type P = { params: Promise<{ slug: string }> };
const find = async (p: P['params']) => { const { slug } = await p; return publicSite(await getSite()).posts.find((c) => c.published && c.slug === slug); };
export const generateStaticParams = async () => publicSite(await getSite()).posts.filter((c) => c.published).map((c) => ({ slug: c.slug }));
export async function generateMetadata({ params }: P) { const c = await find(params); return c ? { title: c.title.en || c.title.ar, description: c.summary.en || c.summary.ar } : {}; }
export default async function Page({ params }: P) { const c = await find(params); if (!c) notFound(); return <PostView slug={c.slug} />; }
