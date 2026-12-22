'use client';
/* Adapted from "GitHub activity" by Rare UI, https://rareui.com. Copyright (c) 2026 Swami Malode. See ./LICENSE */
import { use, useEffect, useRef, useState } from 'react';
import { usePrefs } from '../Prefs';
import { t } from '@/lib/content';

export function Activity({ data }) {
  const a = use(data);
  const { tr, lang, site } = usePrefs();
  const ref = useRef(null);
  const [seen, setSeen] = useState(false),
    [open, setOpen] = useState(false);
  const [tip, setTip] = useState(null);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  if (!a) return null;
  const loc = lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US';
  const day = (d) => new Intl.DateTimeFormat(loc, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(d));
  const weeks = Array.from({ length: Math.ceil(a.days.length / 7) }, (_, i) => a.days[i * 7]);
  const month = (i) => {
    const m = weeks[i].d.slice(0, 7);
    if ((i && weeks[i - 1].d.slice(0, 7) === m) || weeks[i + 2]?.d.slice(0, 7) !== m) return '';
    return new Intl.DateTimeFormat(loc, { month: 'short', timeZone: 'UTC' }).format(new Date(weeks[i].d));
  };
  const bare = (u) => u.toLowerCase().replace(/\/$/, '');
  const live = new Map(a.repos.map((r) => [bare(r.url), r]));
  const known = site.activity.extra.map((x) => ({ name: x.name, title: x.name, logo: x.logo, url: x.url, commits: Math.max(Number(x.commits) || 0, live.get(bare(x.url))?.commits ?? 0) }));
  const others = a.repos.filter((r) => !known.some((k) => bare(k.url) === bare(r.url))).map((r) => ({ ...r, title: r.name.replace(/[-_]/g, ' '), logo: '' }));
  const repos = [...known, ...others]
    .filter((x) => x.commits)
    .sort((x, y) => y.commits - x.commits)
    .slice(0, 5);
  const dated = /^\d{4}-\d\d-\d\d$/.test(site.activity.since);
  const max = repos[0]?.commits ?? 1,
    num = (n) => n.toLocaleString('en-US');
  const Mark = ({ r }) => (r.logo ? <img src={r.logo} alt="" width={36} height={36} /> : <i>{r.title[0].toUpperCase()}</i>);
  return (
    <section className="activity" aria-labelledby="act-h">
      <h2 id="act-h">
        <b>{num(a.total)}</b> {tr(t('contributions on GitHub in the last year', 'مساهمة على GitHub في آخر سنة'))}
      </h2>
      <div ref={ref} className={`act-card ${seen ? 'on' : ''} ${open ? 'open' : ''}`}>
        <div
          className="act-grid"
          dir="ltr"
          role="img"
          aria-label={`${num(a.total)} ${tr(t('contributions in the last year', 'مساهمة في آخر سنة'))}`}
          onPointerLeave={() => setTip(null)}
          onPointerOver={(e) => {
            const i = e.target.dataset.i,
              box = ref.current.getBoundingClientRect();
            if (!i) return;
            const r = e.target.getBoundingClientRect(),
              x = a.days[+i];
            setTip({
              x: Math.max(100, Math.min(box.width - 100, r.left - box.left + r.width / 2)),
              y: r.top - box.top,
              s: lang === 'ar' ? `${x.n} مساهمة، ${day(x.d)}` : `${x.n} ${x.n === 1 ? 'contribution' : 'contributions'}, ${day(x.d)}`,
            });
          }}
        >
          <div className="act-months" aria-hidden="true">
            {weeks.map((w, i) => (
              <span key={w.d}>{month(i)}</span>
            ))}
          </div>
          <div className="act-days">
            {a.days.map((x, i) => (
              <span key={x.d} data-i={i} data-l={x.l} style={{ '--w': Math.floor(i / 7) }} />
            ))}
          </div>
        </div>
        {tip && (
          <p className="act-tip" style={{ left: tip.x, top: tip.y }} aria-hidden="true">
            {tip.s}
          </p>
        )}
        {repos.length > 0 && (
          <div className="act-foot">
            <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
              <span>{dated ? tr(t('Most commits since ', 'أكتر commits من ')) + day(site.activity.since) : tr(t('Most commits in', 'أكتر commits في'))}</span>
              <span className="act-stack">
                {repos.slice(0, 4).map((r) => (
                  <Mark key={r.name} r={r} />
                ))}
              </span>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="m6 15 6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="act-repos" inert={!open}>
              <ol>
                {repos.map((r, i) => (
                  <li key={r.name} style={{ '--p': r.commits / max, '--i': i }}>
                    <a href={r.url}>
                      <Mark r={r} />
                      <bdi>{r.title}</bdi>
                      <b>{num(r.commits)}</b>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
