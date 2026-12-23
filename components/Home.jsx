'use client';
import { Suspense, ViewTransition } from 'react';
import Link from 'next/link';
import { usePrefs } from './Prefs';
import { PatchBay } from './PatchBay';
import { Flow } from './Flow';
import { Logo, Stack, Videos } from './Sections';
import { Founder } from './Cyreax';
import { Education } from './Education';
import { Activity } from './rare/Activity';
import { BlogList } from './Blog';
import { t, ui } from '@/lib/content';

/** The product's own cable, drawn down to its panel as the page scrolls. */
const Lead = ({ flip }) => (
  <svg className={`lead ${flip ? 'flip' : ''}`} viewBox="0 0 320 150" aria-hidden="true">
    <path className="ghost" pathLength={1} d="M24 0C24 104 296 40 296 142" />
    <path className="live" pathLength={1} d="M24 0C24 104 296 40 296 142" />
  </svg>
);
/** Phone apps stand two by two, side by side. Everything else keeps its own full row. */
const rows = (cases) => {
  const small = cases.filter((c) => c.device === 'phone' && c.flow.length);
  return cases.flatMap((c) => {
    const k = small.indexOf(c);
    return k < 0 ? [[c]] : k % 2 ? [] : [small.slice(k, k + 2)];
  });
};
function Product({ c, i }) {
  const { tr } = usePrefs();
  return (
    <div className="slot" style={{ '--c': `var(--c-${c.color})` }}>
      <Lead flip={i % 2 === 1} />
      <article className={`product ${c.flow.length ? `tall ${c.device}` : i % 2 ? '' : 'turn'}`}>
        <div className="copy">
          <header>
            {c.logo && <img className="mark" src={c.logo} alt="" width={64} height={64} />}
            <ViewTransition name={`title-${c.id}`}>
              <h3 dir="ltr">{c.title}</h3>
            </ViewTransition>
          </header>
          <p className="tag">{tr(c.tagline)}</p>
          <p className="why">{tr(c.about)}</p>
          {c.tools.length > 0 && (
            <ul className="kit" aria-label={tr(ui.stack)}>
              {c.tools.map((x) => (
                <li key={x} title={x}>
                  <Logo name={x} icon={x} />
                  <span className="sr">{x}</span>
                </li>
              ))}
            </ul>
          )}
          <p className="go">
            <Link className="btn" href={`/work/${c.id}`}>
              {tr(ui.read)}
            </Link>
            {c.live && <a href={c.live}>{tr(ui.live)}</a>}
          </p>
        </div>
        <Flow c={c} />
      </article>
    </div>
  );
}

/** The same photo with only the head kept, so the name can pass behind it. Works for this photo alone. */
const FRONT = { '/brand/ziad.webp': '/brand/ziad-front.webp' };

export function Home({ activity }) {
  const { tr, site } = usePrefs();
  return (
    <>
      <PatchBay plain={!site.show.bay || !site.cases.length}>
        <h1>
          {tr(t('Ziad Sabry', 'زياد صبري'))
            .split(' ')
            .map((w) => (
              <span key={w}>
                <i>{w}</i>{' '}
              </span>
            ))}
        </h1>
        {site.hero.photo && (
          <figure>
            <img className="portrait" src={site.hero.photo} alt={tr(t('Portrait of Ziad Sabry', 'صورة زياد صبري'))} fetchPriority="high" />
          </figure>
        )}
        {FRONT[site.hero.photo] && (
          <figure className="front" aria-hidden="true">
            <img src={FRONT[site.hero.photo]} alt="" />
          </figure>
        )}
        <div className="pitch">
          <p className="role">{tr(site.hero.role)}</p>
          <p>
            <bdi>{tr(site.hero.intro)}</bdi>
          </p>
        </div>
        <p className="go">
          <a className="btn" href="#work">
            {tr(ui.see)}
          </a>
          <a href="#contact">{tr(t("Let's build something", 'يلا نبني حاجة'))}</a>
          {site.links.cv && <a href={site.links.cv}>{tr(ui.cv)}</a>}
        </p>
      </PatchBay>

      {site.show.work && (
        <section id="work" className="work">
          <h2 className="sr">{tr(ui.work)}</h2>
          {rows(site.cases.filter((c) => c.page)).map((r, i) =>
            r.length > 1 ? (
              <div className="pair" key={r[0].id}>
                {r.map((c, k) => (
                  <Product key={c.id} c={c} i={k} />
                ))}
              </div>
            ) : (
              <Product key={r[0].id} c={r[0]} i={i} />
            ),
          )}
        </section>
      )}

      <Founder />
      <Education />
      {activity && (
        <Suspense fallback={null}>
          <Activity data={activity} />
        </Suspense>
      )}

      {site.bench.length > 0 && (
        <section className="bench">
          <h2>{tr(ui.also)}</h2>
          <ul>
            {site.bench.map((b) => (
              <li key={b.name}>
                <h3 dir="ltr">
                  {b.logo && <img src={b.logo} alt="" width={32} height={32} />}
                  {b.href ? <a href={b.href}>{b.name}</a> : b.name}
                </h3>
                <p>{tr(b.what)}</p>
                <span dir="ltr">{b.tools}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <Stack />
      <Videos />
      <BlogList />

      {site.show.how && (
        <section id="how" className="how">
          <h2>{tr(site.how.heading)}</h2>
          <div>
            {tr(site.how.text)
              .split(/\n{2,}/)
              .map((p) => (
                <p key={p}>{p}</p>
              ))}
          </div>
        </section>
      )}
    </>
  );
}
