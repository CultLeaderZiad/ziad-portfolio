import type { Metadata, Viewport } from 'next';
import { Archivo, Alexandria } from 'next/font/google';
import './globals.css';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], adjustFontFallback: false, variable: '--f-latin' });
const alex = Alexandria({ subsets: ['arabic'], variable: '--f-arabic' });

export const metadata: Metadata = {
  title: { default: 'Ziad Sabry, Founder & Builder at Cyreax', template: '%s | Ziad Sabry' },
  description: 'Ziad Sabry, Founder & Builder at Cyreax. Case studies: Cyreax Intelligence, MAXX, Cyreax DM and Helix Intelligence.',
};
export const viewport: Viewport = { themeColor: '#121315' };

const boot = `try{var d=document.documentElement,s=localStorage;if(s.theme)d.dataset.theme=s.theme;if(s.lang==='ar'){d.lang='ar';d.dir='rtl'}}catch(e){}`;

export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" data-theme="dark" className={`${archivo.variable} ${alex.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        {children}
      </body>
    </html>
  );
}
