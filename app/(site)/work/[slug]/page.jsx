import { notFound } from 'next/navigation';
import { CaseView } from '@/components/CaseView';
import { publicSite } from '@/lib/content';
import { getSite } from '@/lib/store';
const find = async (p) => {
  const { slug } = await p;
  return publicSite(await getSite()).cases.find((c) => c.page && c.id === slug);
};
export const generateStaticParams = async () =>
  publicSite(await getSite())
    .cases.filter((c) => c.page)
    .map((c) => ({ slug: c.id }));
export async function generateMetadata({ params }) {
  const c = await find(params);
  return c ? { title: c.title, description: c.tagline.en } : {};
}
export default async function Page({ params }) {
  const c = await find(params);
  if (!c) notFound();
  return <CaseView id={c.id} />;
}
