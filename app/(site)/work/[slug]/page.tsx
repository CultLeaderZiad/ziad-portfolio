import { notFound } from 'next/navigation';
import { CaseView } from '@/components/CaseView';
import { publicSite } from '@/lib/content';
import { getSite } from '@/lib/store';
type P = { params: Promise<{ slug: string }> };
const find = async (p: P['params']) => { const { slug } = await p; return publicSite(await getSite()).cases.find((c) => c.page && c.id === slug); };
export const generateStaticParams = async () => publicSite(await getSite()).cases.filter((c) => c.page).map((c) => ({ slug: c.id }));
export async function generateMetadata({ params }: P) { const c = await find(params); return c ? { title: c.title, description: c.tagline.en } : {}; }
export default async function Page({ params }: P) { const c = await find(params); if (!c) notFound(); return <CaseView id={c.id} />; }
