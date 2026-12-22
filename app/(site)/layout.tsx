import { Prefs } from '@/components/Prefs';
import { Header, Footer } from '@/components/Chrome';
import { publicSite } from '@/lib/content';
import { getSite } from '@/lib/store';
export const revalidate = 300;
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const site = publicSite(await getSite());
  return (
    <Prefs site={site}>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </Prefs>
  );
}
