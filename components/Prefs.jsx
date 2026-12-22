'use client';
import { createContext, useContext, useEffect, useState } from 'react';

const C = createContext(null);
export const usePrefs = () => useContext(C);
const save = (k, v) => {
  try {
    localStorage.setItem(k, v);
  } catch {}
};

export function Prefs({ site, children }) {
  const [lang, setL] = useState('en');
  const [theme, setT] = useState('dark');
  useEffect(() => {
    const d = document.documentElement;
    setL(d.lang === 'ar' ? 'ar' : 'en');
    setT(d.dataset.theme || 'dark');
  }, []);
  const setLang = (l) => {
    const d = document.documentElement;
    d.lang = l;
    d.dir = l === 'ar' ? 'rtl' : 'ltr';
    save('lang', l);
    setL(l);
  };
  const setTheme = (x) => {
    document.documentElement.dataset.theme = x;
    save('theme', x);
    setT(x);
  };
  return <C value={{ site, lang, theme, setLang, setTheme, tr: (x) => x[lang] || x.en || x.ar }}>{children}</C>;
}
