'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import type { Lang, Site, T } from '@/lib/content';

type Ctx = { site: Site; lang: Lang; theme: string; setLang: (l: Lang) => void; setTheme: (t: string) => void; tr: (x: T) => string };
const C = createContext<Ctx>(null!);
export const usePrefs = () => useContext(C);
const save = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch {} };

export function Prefs({ site, children }: { site: Site; children: React.ReactNode }) {
  const [lang, setL] = useState<Lang>('en');
  const [theme, setT] = useState('dark');
  useEffect(() => {
    const d = document.documentElement;
    setL(d.lang === 'ar' ? 'ar' : 'en');
    setT(d.dataset.theme || 'dark');
  }, []);
  const setLang = (l: Lang) => {
    const d = document.documentElement;
    d.lang = l; d.dir = l === 'ar' ? 'rtl' : 'ltr'; save('lang', l); setL(l);
  };
  const setTheme = (x: string) => { document.documentElement.dataset.theme = x; save('theme', x); setT(x); };
  return <C value={{ site, lang, theme, setLang, setTheme, tr: (x) => x[lang] || x.en || x.ar }}>{children}</C>;
}
