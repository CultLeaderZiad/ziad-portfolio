'use client';
import { useState } from 'react';
import { usePrefs } from './Prefs';
import { t } from '@/lib/content';

const mono = new Set(['vercel', 'github', 'nextjs', 'railway', 'expo', 'elevenlabs', 'groq', 'render', 'mysql', 'whatsapp', 'hostinger']);
export function Logo({ name, icon }) {
  if (!icon)
    return (
      <span className="letter" aria-hidden="true">
        {name[0]}
      </span>
    );
  if (mono.has(icon)) return <span className="mono" aria-hidden="true" style={{ '--i': `url(/logos/${icon}.svg)` }} />;
  // Small files, fetched quietly up front: waiting for the scroll left the grid empty for a moment.
  return <img src={`/logos/${icon}.svg`} alt="" width={38} height={38} fetchPriority="low" />;
}
export function Stack() {
  const { tr, site } = usePrefs();
  if (!site.stack.length) return null;
  return (
    <section id="stack" className="stack">
      <h2>{tr(t('What I build with', 'ببني بإيه'))}</h2>
      <dl>
        {site.stack.map((g, i) => (
          <div key={i}>
            <dt>{tr(g.name)}</dt>
            <dd>
              {g.items.map((x) => (
                <span className="tool" key={x.name} dir="ltr">
                  <Logo {...x} />
                  {x.name}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
const yt = (u) => u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/)?.[1];
function Video({ v }) {
  const { tr } = usePrefs();
  const [on, setOn] = useState(false);
  const id = yt(v.url),
    play = tr(t('Play video', 'شغّل الفيديو'));
  const cover = v.cover && <img src={v.cover} alt="" loading="lazy" />;
  return (
    <li>
      {id ? (
        on ? (
          <div className="vid">
            <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} title={tr(v.title)} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
          </div>
        ) : (
          <button className="vid" onClick={() => setOn(true)} aria-label={`${play}: ${tr(v.title)}`}>
            {cover}
            <b>{play}</b>
          </button>
        )
      ) : (
        <a className="vid" href={v.url}>
          {cover}
          <b>{tr(t('Watch the video', 'اتفرج على الفيديو'))}</b>
        </a>
      )}
      <h3>{tr(v.title)}</h3>
    </li>
  );
}
export function Videos() {
  const { tr, site } = usePrefs();
  const list = site.videos.filter((v) => v.url);
  if (!list.length) return null;
  return (
    <section className="vids" id="videos">
      <h2>{tr(t('Videos', 'فيديوهات'))}</h2>
      <ul>
        {list.map((v, i) => (
          <Video key={i} v={v} />
        ))}
      </ul>
    </section>
  );
}
