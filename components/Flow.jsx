'use client';
import { useEffect, useRef, useState } from 'react';
import { usePrefs } from './Prefs';
import { Marv } from './Marv';
import { t, ui } from '@/lib/content';

const Arrow = ({ back }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" className={back ? 'back-arrow' : ''}>
    <path d="M4 12h15M13 5.5 19.5 12 13 18.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Screens where Marv stands on something real: the edge it walks on, in % of the picture. */
const PET = {
  '/flow/ci-ask-v5.webp': { left: '12.6%', right: '12.6%', top: '4%', height: '45.4%' },
  '/flow/ci-studio-v4.webp': { left: '40.8%', right: '17.8%', top: '4%', height: '67.9%' },
  '/flow/ci-models-v4.webp': { left: '71.4%', right: '4.4%', top: '4%', height: '27.8%' },
};

/**
 * Keeps the Dynamic Island off the content. A real iPhone screenshot is blank behind it. If this picture has
 * anything there, it was taken without a status bar, so the whole picture moves below the island instead.
 */
function clearIsland(img) {
  if (!img?.naturalWidth || !img.closest('.phone .screen')) return;
  try {
    const w = 110,
      h = 239,
      cv = Object.assign(document.createElement('canvas'), { width: w, height: h }),
      g = cv.getContext('2d', { willReadFrequently: true });
    g.drawImage(img, 0, 0, w, h);
    const px = (x, y, a, b) => g.getImageData(x, y, a, b).data;
    // Compare each row with itself, so a gradient or a faint pattern does not count as content.
    let busy = 0;
    for (let y = 3; y < 13; y++) {
      const row = px(33, y, 44, 1);
      let lo = 255,
        hi = 0;
      for (let i = 0; i < row.length; i += 4) {
        const v = row[i] * 0.3 + row[i + 1] * 0.59 + row[i + 2] * 0.11;
        lo = Math.min(lo, v);
        hi = Math.max(hi, v);
      }
      if (hi - lo > 45) busy++;
    }
    const [r, gr, b] = px(2, 1, 1, 1);
    img.style.backgroundColor = `rgb(${r} ${gr} ${b})`;
    img.toggleAttribute('data-low', busy > 0);
  } catch {
    // A picture from another site cannot be read. Moving it down is the safe choice.
    img.toggleAttribute('data-low', true);
  }
}

/** A product's screens on a ring: it turns by itself while in view, and by arrows, drag, keys or name. It never ends. */
export function Flow({ c, eager }) {
  const { tr, lang, site } = usePrefs();
  const root = useRef(null);
  const big = useRef(null);
  const from = useRef(null),
    dragged = useRef(false);
  const items = c.flow.filter((x) => x.img),
    n = items.length;
  const twoTone = items.some((x) => x.dark);
  const [tone, setTone] = useState('both');
  // "Both" alternates, so a light and a dark screen are always side by side.
  const src = (i) => (items[i].dark && (tone === 'dark' || (tone === 'both' && i % 2)) ? items[i].dark : items[i].img);
  const [at, setAt] = useState(0);
  const [auto, setAuto] = useState(true),
    [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!root.current) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.45 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);
  // Bring the current name into view in the strip without moving the page.
  useEffect(() => {
    const li = root.current?.querySelector('.steps [aria-current]'),
      ol = li?.closest('ol');
    if (li && ol) ol.scrollTo({ left: li.offsetLeft - ol.clientWidth / 2 + li.clientWidth / 2, behavior: 'smooth' });
  }, [at]);
  if (!n)
    return c.shot ? (
      <div className="flow browser one">
        <div className="stage">
          <img src={c.shot} width={1440} height={900} loading={eager ? 'eager' : 'lazy'} alt={`${c.title}: ${tr(t('home page', 'الصفحة الرئيسية'))}`} />
        </div>
      </div>
    ) : null;
  const side = lang === 'ar' ? -1 : 1,
    now = at % n;
  const turn = (k) => setAt((v) => (((v + k) % n) + n) % n);
  const pick = (k) => {
    setAuto(false);
    turn(k);
  };
  return (
    <div
      ref={root}
      className={`flow ${c.device === 'phone' ? 'phone' : 'browser'} ${seen && auto ? 'run' : ''}`}
      role="group"
      aria-roledescription={tr(t('carousel', 'عرض شاشات'))}
      aria-label={c.title}
      onKeyDown={(e) => {
        const k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (k && n > 1) {
          e.preventDefault();
          pick(k * side);
        }
      }}
    >
      {twoTone && (
        <div className="tone" role="group" aria-label={tr(t('Screen theme', 'لون الشاشات'))}>
          {['both', 'light', 'dark'].map((k) => (
            <button key={k} type="button" aria-pressed={tone === k} onClick={() => setTone(k)}>
              {tr(ui[k])}
            </button>
          ))}
        </div>
      )}
      <div
        className="stage"
        onPointerDown={(e) => {
          from.current = e.clientX;
          dragged.current = false;
        }}
        onPointerUp={(e) => {
          const d = from.current === null ? 0 : e.clientX - from.current;
          from.current = null;
          if (Math.abs(d) > 40 && n > 1) {
            dragged.current = true;
            pick(d * side < 0 ? 1 : -1);
          }
        }}
      >
        {items.map((x, i) => {
          let d = (i - now + n) % n;
          if (d > n / 2) d -= n;
          return (
            <button
              key={i}
              type="button"
              className="screen"
              tabIndex={-1}
              aria-hidden={d !== 0}
              data-far={Math.abs(d) > 1 ? '' : undefined}
              style={{ '--d': d * side, '--a': Math.abs(d), zIndex: 20 - Math.abs(d) }}
              onClick={() => {
                if (dragged.current) return;
                if (d) pick(d);
                else {
                  setAuto(false);
                  big.current?.showModal();
                }
              }}
            >
              <img ref={(el) => { if (el?.complete) clearIsland(el); }} onLoad={(e) => clearIsland(e.currentTarget)} src={src(i)} draggable={false} loading={eager && !i ? 'eager' : 'lazy'} alt={d === 0 ? `${c.title}: ${tr(x.title)}` : ''} />
            </button>
          );
        })}
        {PET[items[now].img] && site.founder.bot && (
          <div className="pet" key={`pet${now}`}>
            <div className="marv-zone" style={PET[items[now].img]}>
              <Marv lines={site.founder.play.map((s) => tr(s.text)).filter(Boolean)} home={0.2} onPlay={() => setAuto(false)} />
            </div>
          </div>
        )}
        {n > 1 && (
          <>
            <button type="button" className="turn-btn go-prev" onClick={() => pick(-1)} aria-label={tr(t('Previous screen', 'الشاشة اللي قبلها'))}>
              <Arrow back />
            </button>
            <button type="button" className="turn-btn go-next" onClick={() => pick(1)} aria-label={tr(t('Next screen', 'الشاشة اللي بعدها'))}>
              <Arrow />
            </button>
          </>
        )}
      </div>
      <div className="tell" aria-live={auto ? 'off' : 'polite'} key={now}>
        <b>{tr(items[now].title)}</b>
        <p>{tr(items[now].text)}</p>
      </div>
      <button
        type="button"
        className="zoom"
        onClick={() => {
          setAuto(false);
          big.current?.showModal();
        }}
      >
        {tr(t('View full size', 'افتحها كبيرة'))}
      </button>
      <dialog
        ref={big}
        className="big"
        aria-label={`${c.title}: ${tr(items[now].title)}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <form method="dialog">
          <b>{tr(items[now].title)}</b>
          <button>{tr(t('Close', 'اقفل'))}</button>
        </form>
        <div tabIndex={0}>
          <img src={src(now)} loading="lazy" alt={`${c.title}: ${tr(items[now].title)}`} />
        </div>
      </dialog>
      {n > 1 && (
        <div className="track">
          <ol className="steps">
            {items.map((x, i) => (
              <li key={i}>
                <button type="button" aria-current={i === now ? 'step' : undefined} onClick={() => pick(i - now)}>
                  {tr(x.title)}
                  <i onAnimationEnd={() => turn(1)} />
                </button>
              </li>
            ))}
          </ol>
          <button type="button" className="hold" onClick={() => setAuto(!auto)} aria-label={auto ? tr(t('Pause the screens', 'وقّف الحركة')) : tr(t('Play the screens', 'شغّل الحركة'))}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path fill="currentColor" d={auto ? 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z' : 'M8 5v14l11-7z'} />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
