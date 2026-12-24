import { Archivo, Alexandria } from 'next/font/google';
import './globals.css';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], adjustFontFallback: false, variable: '--f-latin' });
const alex = Alexandria({ subsets: ['arabic'], variable: '--f-arabic' });

const about = 'Founder of Cyreax. I design, build and ship AI products. See five of them screen by screen: Cyreax Intelligence, Cyreax DM, Helix Intelligence, MAXX and SULTAN.';
export const metadata = {
  metadataBase: new URL('https://ziad-portfolio-xi.vercel.app'),
  title: { default: 'Ziad Sabry, Founder & Builder at Cyreax', template: '%s | Ziad Sabry' },
  description: about,
  openGraph: { type: 'website', siteName: 'Ziad Sabry', images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Ziad Sabry, Founder & Builder at Cyreax' }] },
  twitter: { card: 'summary_large_image' },
};
export const viewport = { themeColor: '#121315' };

const boot = `try{var d=document.documentElement,s=localStorage;if(s.theme)d.dataset.theme=s.theme;if(s.lang==='ar'){d.lang='ar';d.dir='rtl'}}catch(e){}`;

export default function Root({ children }) {
  return (
    <html lang="en" dir="ltr" data-theme="dark" className={`${archivo.variable} ${alex.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        {children}
      </body>
    </html>
  );
}
