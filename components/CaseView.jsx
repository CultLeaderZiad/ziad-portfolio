'use client';
import { ViewTransition } from 'react';
import Link from 'next/link';
import { usePrefs } from './Prefs';
import { AdsDemo, DmDemo } from './Demos';
import { Flow } from './Flow';
import { Rail } from './rare/Rail';
import { ui, t } from '@/lib/content';

export function CaseView({ id }) {
  const { tr, site } = usePrefs();
  const cases = site.cases.filter((c) => c.page);
  const i = cases.findIndex((c) => c.id === id),
    c = cases[i],
    n = cases[(i + 1) % cases.length];
  if (!c) return null;
  const stops = [
    ...(tr(c.problem) ? [{ id: 'problem', label: tr(ui.problem) }] : []),
    ...(c.features.length ? [{ id: 'features', label: tr(ui.features) }, ...c.features.map((d, k) => ({ id: `feature-${k + 1}`, label: tr(d.h), depth: 1 }))] : []),
    ...(c.decisions.length ? [{ id: 'decisions', label: tr(ui.decisions) }] : []),
    ...(tr(c.limits) ? [{ id: 'limits', label: tr(ui.limits) }] : []),
  ];
  return (
    <article className="case" style={{ '--c': `var(--c-${c.color})` }}>
      <Link className="back" href="/#work">
        {tr(ui.back)}
      </Link>
      {c.logo && <img className="mark" src={c.logo} alt="" width={72} height={72} />}
      <ViewTransition name={`title-${c.id}`}>
        <h1 dir="ltr">{c.title}</h1>
      </ViewTransition>
      <p className="role">{tr(c.tagline)}</p>
      <dl className="meta">
        {tr(c.status) && (
          <div>
            <dt>{tr(ui.status)}</dt>
            <dd>{tr(c.status)}</dd>
          </div>
        )}
        {c.stack && (
          <div>
            <dt>{tr(ui.stack)}</dt>
            <dd dir="ltr">{c.stack}</dd>
          </div>
        )}
      </dl>
      <p className="go">
        {c.live && (
          <a className="btn" href={c.live}>
            {tr(ui.live)}
          </a>
        )}
        {c.repo && (
          <a className={c.live ? '' : 'btn'} href={c.repo}>
            {tr(ui.code)}
          </a>
        )}
      </p>
      <Flow c={c} eager />
      <div className={stops.length > 1 ? 'railed' : ''}>
        {stops.length > 1 && <Rail items={stops} title={tr(t('On this page', 'في الصفحة دي'))} />}
        <div>
          {tr(c.problem) && (
            <section id="problem" className="split">
              <h2>{tr(ui.problem)}</h2>
              <p className="big">{tr(c.problem)}</p>
            </section>
          )}
          {c.facts.length > 0 && (
            <ul className="facts">
              {c.facts.map((f) => (
                <li key={f.k.en}>
                  <b>{f.v}</b>
                  <span>{tr(f.k)}</span>
                </li>
              ))}
            </ul>
          )}
          {c.features.length > 0 && (
            <section id="features" className="split">
              <h2>{tr(ui.features)}</h2>
              <div className="dec">
                {c.features.map((d, k) => (
                  <div key={d.h.en} id={`feature-${k + 1}`}>
                    <h3>{tr(d.h)}</h3>
                    <p>{tr(d.p)}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
          {c.decisions.length > 0 && (
            <section id="decisions" className="split">
              <h2>{tr(ui.decisions)}</h2>
              <div className="dec">
                {c.decisions.map((d) => (
                  <div key={d.h.en}>
                    <h3>{tr(d.h)}</h3>
                    <p>{tr(d.p)}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
          {c.demo === 'dm' && (
            <div className="solo">
              <DmDemo />
            </div>
          )}
          {c.demo === 'ads' && (
            <div className="solo">
              <AdsDemo />
            </div>
          )}
          {tr(c.limits) && (
            <section id="limits" className="split">
              <h2>{tr(ui.limits)}</h2>
              <p>{tr(c.limits)}</p>
            </section>
          )}
        </div>
      </div>
      {n.id !== c.id && (
        <Link className="next" href={`/work/${n.id}`}>
          <span>{tr(ui.next)}</span>
          <b dir="ltr">{n.title}</b>
        </Link>
      )}
    </article>
  );
}
