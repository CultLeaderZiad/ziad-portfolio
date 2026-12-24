'use client';
import { usePrefs } from './Prefs';
import { Marv } from './Marv';

const WORDMARK = '/brand/cyreax-wordmark.webp';

export function Founder() {
  const {
    tr,
    lang,
    site: { founder: f, show },
  } = usePrefs();
  if (!show.founder) return null;
  const split = f.logo === WORDMARK;
  return (
    <section id="founder" className="founder">
      <div className="brand-stage">
        {f.logo && (
          <div className={`wordmark ${split ? 'split' : ''}`} role="img" aria-label="Cyreax" style={{ '--logo': `url("${f.logo}")` }}>
            <img src={f.logo} alt="" width={1120} height={500} />
            {split && <img className="x" src={f.logo} alt="" width={1120} height={500} />}
            <i />
            {split && <b />}
          </div>
        )}
        {f.bot && (
          <div className="marv-zone">
            <Marv chatty lines={f.says.map((s) => tr(s.text)).filter(Boolean)} home={lang === 'ar' ? 0.04 : 0.96} range={lang === 'ar' ? [0, 0.22] : [0.78, 1]} />
          </div>
        )}
      </div>
      <div className="founder-copy">
        <div>
          <h2>{tr(f.heading)}</h2>
          <p>{tr(f.text)}</p>
        </div>
        <ul>
          {f.updates.map((u, i) => (
            <li key={i}>
              {u.logo && <img src={u.logo} alt="" width={64} height={64} loading="lazy" />}
              <div>
                <h3>{u.url ? <a href={u.url}>{tr(u.title)}</a> : tr(u.title)}</h3>
                <p>{tr(u.text)}</p>
                {u.date && <small>{u.date}</small>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
