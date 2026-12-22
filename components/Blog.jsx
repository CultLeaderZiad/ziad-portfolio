'use client';
import Link from 'next/link';
import { usePrefs } from './Prefs';
import { t } from '@/lib/content';

const inline = (s) =>
  s.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\((?:https?:\/\/|\/)[^)\s]+\))/g).map((x, i) => {
    if (x.startsWith('**') && x.length > 4) return <strong key={i}>{x.slice(2, -2)}</strong>;
    if (x.startsWith('`') && x.length > 2)
      return (
        <code key={i} dir="ltr">
          {x.slice(1, -1)}
        </code>
      );
    const m = x.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? (
      <a key={i} href={m[2]}>
        {m[1]}
      </a>
    ) : (
      x
    );
  });
function Prose({ text }) {
  const out = [];
  text
    .replace(/\r/g, '')
    .split(/```[^\n]*\n([\s\S]*?)```/g)
    .forEach((part, i) => {
      if (i % 2) {
        out.push(
          <pre key={i} tabIndex={0}>
            <code>{part}</code>
          </pre>,
        );
        return;
      }
      part
        .split(/\n{2,}/)
        .map((b) => b.trim())
        .filter(Boolean)
        .forEach((b, j) => {
          const k = `${i}-${j}`,
            head = b.match(/^(##+) (.+)$/);
          if (head) out.push(head[1].length > 2 ? <h3 key={k}>{inline(head[2])}</h3> : <h2 key={k}>{inline(head[2])}</h2>);
          else if (b.split('\n').every((l) => l.startsWith('- ')))
            out.push(
              <ul key={k}>
                {b.split('\n').map((l, n) => (
                  <li key={n}>{inline(l.slice(2))}</li>
                ))}
              </ul>,
            );
          else out.push(<p key={k}>{inline(b)}</p>);
        });
    });
  return (
    <div className="prose" dir="auto">
      {out}
    </div>
  );
}
export function BlogList() {
  const { tr, site } = usePrefs();
  if (!site.posts.length) return null;
  return (
    <section className="blog" id="blog">
      <h2>{tr(t('Blog', 'البلوج'))}</h2>
      <ul>
        {site.posts.map((p) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}`}>
              <div>
                <h3>{tr(p.title)}</h3>
                <p>{tr(p.summary)}</p>
              </div>
              <time>{p.date}</time>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
export function PostView({ slug }) {
  const { tr, site } = usePrefs();
  const p = site.posts.find((x) => x.slug === slug);
  if (!p) return null;
  return (
    <article className="post">
      <p>
        <Link className="back" href="/#blog">
          {tr(t('All posts', 'كل المقالات'))}
        </Link>
      </p>
      <h1>{tr(p.title)}</h1>
      <time>{p.date}</time>
      {p.cover && <img className="cover" src={p.cover} alt="" />}
      <Prose text={tr(p.body)} />
    </article>
  );
}
