'use client';
import { useState } from 'react';
import { usePrefs } from './Prefs';
import { Logo } from './Sections';
import { t } from '@/lib/content';

/** A player address for Google Drive and YouTube links; anything else opens as a normal link. */
const embed = (u) => {
  const d = u.match(/^https:\/\/drive\.google\.com\/file\/d\/([\w-]+)/)?.[1];
  if (d) return `https://drive.google.com/file/d/${d}/preview`;
  const y = u.match(/^https:\/\/(?:youtu\.be\/|(?:www\.)?youtube\.com\/(?:watch\?v=|shorts\/))([\w-]{11})/)?.[1];
  return y ? `https://www.youtube-nocookie.com/embed/${y}?autoplay=1` : '';
};
export function Education() {
  const {
    tr,
    site: { education: e, show },
  } = usePrefs();
  const [at, setAt] = useState(0),
    [play, setPlay] = useState(false);
  if (!show.education) return null;
  const v = e.videos[Math.min(at, e.videos.length - 1)],
    src = v && embed(v.url);
  return (
    <section id="education" className="edu">
      <header>
        {e.logo && (
          <span className="uni">
            <img src={e.logo} alt={tr(e.school)} width={206} height={67} />
          </span>
        )}
        <div>
          <h2>{tr(e.heading)}</h2>
          <p>{tr(e.degree)}</p>
        </div>
      </header>
      <div className="grad">
        <div className="grad-copy">
          <h3>{tr(e.project)}</h3>
          <p className="tag">{tr(e.lead)}</p>
          <p>{tr(e.text)}</p>
          {e.steps.length > 0 && (
            <ol>
              {e.steps.map((s, i) => (
                <li key={i}>{tr(s.text)}</li>
              ))}
            </ol>
          )}
          {e.tools.length > 0 && (
            <>
              <h4>{tr(t('Built with', 'مبني بـ'))}</h4>
              <ul className="built" dir="ltr">
                {e.tools.map((x) => (
                  <li key={x.name}>
                    <Logo {...x} />
                    {x.name}
                  </li>
                ))}
              </ul>
            </>
          )}
          {e.post && <a href={e.post}>{tr(t('Read the post on LinkedIn', 'اقرا البوست على LinkedIn'))}</a>}
        </div>
        {v && (
          <div className="reel">
            <div className="screen-box">
              {play && src ? (
                <iframe key={src} src={src} title={tr(v.title)} allow="autoplay; fullscreen" allowFullScreen />
              ) : (
                <a
                  href={v.url}
                  onClick={(ev) => {
                    if (src) {
                      ev.preventDefault();
                      setPlay(true);
                    }
                  }}
                  aria-label={`${tr(t('Play', 'شغّل'))}: ${tr(v.title)}`}
                >
                  {v.cover && <img key={v.cover} src={v.cover} alt="" width={960} height={540} loading="lazy" />}
                  <span>
                    <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
                      <path d="M8 5v14l11-7z" fill="currentColor" />
                    </svg>
                  </span>
                </a>
              )}
            </div>
            <p className="now">
              <b>{tr(v.title)}</b>
              <a href={v.url}>{tr(t('Open the video', 'افتح الفيديو'))}</a>
            </p>
            {e.videos.length > 1 && (
              <ul>
                {e.videos.map((x, i) => (
                  <li key={i}>
                    <button
                      type="button"
                      aria-pressed={i === at}
                      onClick={() => {
                        setAt(i);
                        setPlay(false);
                      }}
                    >
                      {x.cover && <img src={x.cover} alt="" width={240} height={135} loading="lazy" />}
                      <span>{tr(x.title)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
