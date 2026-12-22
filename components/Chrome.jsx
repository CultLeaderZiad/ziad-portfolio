'use client';
import Link from 'next/link';
import { usePrefs } from './Prefs';
import { Contact } from './Contact';
import { ui, t } from '@/lib/content';

export function Header() {
  const { tr, site, lang, setLang, theme, setTheme } = usePrefs();
  return (
    <header className="top">
      <Link prefetch={false} href="/" className="brand" aria-label="Ziad Sabry, home">
        Ziad Sabry
      </Link>
      <nav aria-label={tr(t('Main', 'الرئيسية'))}>
        {site.show.work && site.cases.some((c) => c.page) && (
          <Link prefetch={false} href="/#work">
            {tr(ui.work)}
          </Link>
        )}
        {site.stack.length > 0 && (
          <Link prefetch={false} href="/#stack" className="opt">
            {tr(t('Stack', 'الستاك'))}
          </Link>
        )}
        {site.show.founder && (
          <Link prefetch={false} href="/#founder" className="opt">
            Cyreax
          </Link>
        )}
        {site.show.education && (
          <Link prefetch={false} href="/#education" className="opt">
            {tr(t('Graduation', 'التخرج'))}
          </Link>
        )}
        {site.posts.length > 0 && (
          <Link prefetch={false} href="/#blog" className="opt">
            {tr(t('Blog', 'البلوج'))}
          </Link>
        )}
        <Link prefetch={false} href="/#contact">
          {tr(ui.contact)}
        </Link>
      </nav>
      <div className="prefs">
        <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} lang={lang === 'en' ? 'ar' : 'en'}>
          {lang === 'en' ? 'عربي' : 'English'}
        </button>
        <button className="switch" role="switch" aria-checked={theme === 'light'} aria-label={tr(t('Light theme', 'الثيم الفاتح'))} onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
          <i />
        </button>
      </div>
    </header>
  );
}

export function Footer() {
  const {
    tr,
    site: { links },
  } = usePrefs();
  return (
    <footer id="contact" className="contact">
      <Contact />
      <div className="foot">
        {links.cv && <a href={links.cv}>{tr(ui.cv)}</a>}
        <span>{tr(t('Cairo, Egypt', 'القاهرة، مصر'))}</span>
        <small>
          {tr(t('Envelope, activity grid and paper plane adapted from', 'الظرف ونشاط GitHub والطيارة الورق معدّلين من'))} <a href="https://rareui.com">Rare UI</a>
        </small>
      </div>
    </footer>
  );
}
