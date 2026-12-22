import { cookies } from 'next/headers';
import { Admin, Login } from '@/components/Admin';
import { textIn } from '@/lib/admin-text';
import { isAdmin } from '@/lib/auth';
import { listMedia, listMessages, readSite } from '@/lib/store';
import './admin.css';
export const dynamic = 'force-dynamic';

const adminLang = async () => ((await cookies()).get('admin_lang')?.value === 'en' ? 'en' : 'ar');
export const generateMetadata = async () => ({ title: textIn(await adminLang())('لوحة التحكم'), robots: { index: false, follow: false } });

export default async function Page() {
  const lang = await adminLang();
  // The site remembers its own language, so set the dashboard's before anything is drawn.
  const boot = <script dangerouslySetInnerHTML={{ __html: `document.documentElement.lang='${lang}';document.documentElement.dir='${lang === 'ar' ? 'rtl' : 'ltr'}'` }} />;
  let view;
  if (!(await isAdmin())) view = <Login start={lang} />;
  else
    try {
      const [site, messages, files] = await Promise.all([readSite(), listMessages(), listMedia()]);
      view = <Admin start={lang} site={site} messages={JSON.parse(JSON.stringify(messages))} files={files.map((x) => ({ ...x }))} />;
    } catch (e) {
      console.error(e);
      view = <p className="err lone">{textIn(lang)('مش قادر أوصل لقاعدة البيانات. اتأكد من DATABASE_URL وجرّب تاني.')}</p>;
    }
  return (
    <>
      {boot}
      {view}
    </>
  );
}
