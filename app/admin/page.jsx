import { Admin, Login } from '@/components/Admin';
import { isAdmin } from '@/lib/auth';
import { listMedia, listMessages, readSite } from '@/lib/store';
import './admin.css';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'لوحة التحكم', robots: { index: false, follow: false } };
export default async function Page() {
  if (!(await isAdmin()))
    return (
      <div className="adm" lang="ar" dir="rtl">
        <Login />
      </div>
    );
  try {
    const [site, messages, files] = await Promise.all([readSite(), listMessages(), listMedia()]);
    return (
      <div className="adm" lang="ar" dir="rtl">
        <Admin site={site} messages={JSON.parse(JSON.stringify(messages))} files={files.map((x) => ({ ...x }))} />
      </div>
    );
  } catch (e) {
    console.error(e);
    return (
      <div className="adm" lang="ar" dir="rtl">
        <p className="err">مش قادر أوصل لقاعدة البيانات. اتأكد من DATABASE_URL وجرّب تاني.</p>
      </div>
    );
  }
}
