'use client';
import { useEffect, useRef, useState } from 'react';
import { optionIn, textIn } from '@/lib/admin-text';
import { blankOf, schema } from '@/lib/schema';
import { Desk, Fields, Icon, Input, List, Pick, Tools, VisSwitch, call, gapText, gaps, useDesk, useDrag, useList } from './AdminFields';
import { Marv } from './Marv';
import { Prefs } from './Prefs';

const menu = [
  ['', ['home']],
  ['المحتوى', ['cases', 'posts', 'videos', 'bench']],
  ['سكاشن الصفحة', ['hero', 'skills', 'founder', 'stack', 'how', 'education', 'activity', 'contact']],
  ['الإعدادات', ['show', 'links']],
  ['المكتبة', ['media', 'inbox']],
];
const labels = { home: 'الرئيسية', media: 'الصور والملفات', inbox: 'الرسايل', ...Object.fromEntries(schema.map((x) => [x.k, x.label])) };
const field = Object.fromEntries(schema.map((x) => [x.k, x]));
const paged = ['cases', 'posts'];

/** The dashboard keeps its own language, separate from the one visitors pick. */
function useLang(start) {
  const [lang, set] = useState(start);
  const flip = () => {
    const l = lang === 'ar' ? 'en' : 'ar',
      d = document.documentElement;
    document.cookie = `admin_lang=${l};path=/admin;max-age=31536000;samesite=strict`;
    d.lang = l;
    d.dir = l === 'ar' ? 'rtl' : 'ltr';
    set(l);
  };
  return { lang, flip, L: textIn(lang), O: optionIn(lang) };
}
const LangButton = ({ lang, flip }) => (
  <button type="button" className="quiet lang-btn" lang={lang === 'ar' ? 'en' : 'ar'} onClick={flip}>
    {lang === 'ar' ? 'English' : 'عربي'}
  </button>
);
function Theme({ L }) {
  const [light, set] = useState(false);
  useEffect(() => set(document.documentElement.dataset.theme === 'light'), []);
  return (
    <button
      type="button"
      className="vis"
      role="switch"
      aria-checked={light}
      onClick={() => {
        const x = light ? 'dark' : 'light';
        document.documentElement.dataset.theme = x;
        try {
          localStorage.setItem('theme', x);
        } catch {}
        set(!light);
      }}
    >
      <i />
      {L('فاتح')}
    </button>
  );
}

export function Login({ start }) {
  const { lang, flip, L } = useLang(start);
  const [m, setM] = useState(''),
    [p, setP] = useState(''),
    [err, setErr] = useState(''),
    [busy, setBusy] = useState(false);
  return (
    <div className="adm door" lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <LangButton lang={lang} flip={flip} />
      <form
        className="login"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setErr('');
          try {
            await call('/api/admin/session', { method: 'POST', body: JSON.stringify({ email: m, password: p }) });
            location.reload();
          } catch (x) {
            setErr(x.message);
            setBusy(false);
          }
        }}
      >
        <div className="door-bot">
          <Prefs site={null}>
            <div className="marv-zone">
              <Marv chatty key={lang} lines={[L('أهلاً يا زياد. الموقع مستنيك.'), L('امسكني وارميني لو زهقان.')]} home={0.5} />
            </div>
          </Prefs>
        </div>
        <h1>{L('لوحة التحكم')}</h1>
        <label>
          {L('الإيميل')}
          <input type="email" value={m} onChange={(e) => setM(e.target.value)} autoComplete="username" dir="ltr" autoFocus required />
        </label>
        <label>
          {L('الباسورد')}
          <input type="password" value={p} onChange={(e) => setP(e.target.value)} autoComplete="current-password" dir="ltr" required />
        </label>
        {err && (
          <p className="err" role="alert">
            {L(err)}
          </p>
        )}
        <button className="btn" disabled={busy}>
          {L(busy ? 'بيدخّلك…' : 'ادخل')}
        </button>
      </form>
    </div>
  );
}

const when = (at, lang) => new Date(at).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' });
const cover = (it) => it.flow?.[0]?.img || it.shot;

/** The real site in a frame, drawn at full size and scaled to fit. */
function Preview({ stamp }) {
  const { L } = useDesk();
  const box = useRef(null);
  const [phone, setPhone] = useState(false),
    [k, setK] = useState(0);
  const w = phone ? 390 : 1280,
    h = phone ? 780 : 800;
  useEffect(() => {
    // Skipped on phones: the real site is one tap away and the frame would only slow the page down.
    const ro = new ResizeObserver(([e]) => setK(innerWidth < 900 ? 0 : Math.min(1, e.contentRect.width / w, 560 / h)));
    ro.observe(box.current);
    return () => ro.disconnect();
  }, [w, h]);
  return (
    <section className="a-now">
      <div className="head">
        <h2>{L('موقعك دلوقتي')}</h2>
        <div className="seg">
          {['كمبيوتر', 'موبايل'].map((n, i) => (
            <button type="button" key={n} aria-pressed={phone === !!i} onClick={() => setPhone(!!i)}>
              {L(n)}
            </button>
          ))}
        </div>
      </div>
      <div ref={box} className="glass" style={{ height: k ? h * k : undefined }}>
        {k > 0 && <iframe key={stamp} src="/" title={L('موقعك دلوقتي')} style={{ width: w, height: h, transform: `scale(${k})`, marginInlineStart: 0, left: `calc(50% - ${(w * k) / 2}px)` }} />}
      </div>
      <p className="none">{L('المعاينة بتتحدّث بعد الحفظ.')}</p>
    </section>
  );
}

function Home({ v, inbox, go, stamp }) {
  const { L, lang } = useDesk();
  const todo = [];
  if (!v.links.cv) todo.push(['الـ CV لسه ما اترفعش', '', 'links']);
  else if (!v.links.showCv) todo.push(['الـ CV مرفوع بس مخفي عن الناس', '', 'links']);
  v.cases.forEach((c, i) => {
    if (c.hidden) todo.push(['مخفي عن الناس', c.title, 'cases', i]);
    else if (c.page && !cover(c)) todo.push(['مفيش صور للشاشات', c.title, 'cases', i]);
    gaps(field.cases.fields, c).forEach((g) => todo.push([gapText[g], c.title, 'cases', i]));
  });
  if (!v.posts.some((p) => p.published)) todo.push(['لسه ما كتبتش أي مقال، فالبلوج مش باين', '', 'posts']);
  if (!v.videos.some((p) => !p.hidden)) todo.push(['لسه مفيش فيديوهات، فالسكشن مش باين', '', 'videos']);
  return (
    <div className="home">
      <Preview stamp={stamp} />
      <div className="side">
        <section>
          <h2>{L('ناقصك')}</h2>
          {!todo.length && <p className="none">{L('مفيش حاجة ناقصة.')}</p>}
          <ul className="todo">
            {todo.map(([text, name, tab, i]) => (
              <li key={text + name}>
                <button type="button" onClick={() => go(tab, i)}>
                  {name && <bdi>{name}</bdi>}
                  <span>{L(text)}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2>{L('آخر الرسايل')}</h2>
          {!inbox.length && <p className="none">{L('لسه مفيش رسايل. اللي يبعتلك من الموقع هتلاقيه هنا.')}</p>}
          <ul className="todo">
            {inbox.slice(0, 3).map((m) => (
              <li key={m.id}>
                <button type="button" onClick={() => go('inbox')}>
                  <bdi>{m.name || L('من غير اسم')}</bdi>
                  <span className="clip" dir="auto">
                    {m.body}
                  </span>
                  <small>{when(m.at, lang)}</small>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

function Projects({ f, v, set, go }) {
  const { L, lang } = useDesk();
  const { name, move, change, remove } = useList(f, v, set);
  const drag = useDrag(move);
  return (
    <section className="list">
      <div className="list-top">
        <button
          type="button"
          className="line add"
          onClick={() => {
            set((p) => [{ ...blankOf(f.fields), page: true }, ...p]);
            go('cases', 0);
          }}
        >
          <Icon n="plus" />
          {L('ضيف مشروع')}
        </button>
      </div>
      {!v.length && <p className="none">{L('لسه مفيش حاجة هنا.')}</p>}
      <ul className="cards">
        {v.map((it, i) => (
          <li key={i} className={it.hidden ? 'card away' : 'card'} style={{ '--c': `var(--c-${it.color})` }} {...drag.target(i)}>
            <button type="button" className="face" onClick={() => go('cases', i)}>
              <span className={`mat a-${it.device}`}>
                {it.device === 'phone' && it.flow.length > 1 ? it.flow.slice(0, 3).map((s) => <img key={s.img} src={s.img} alt="" loading="lazy" />) : cover(it) ? <img src={cover(it)} alt="" loading="lazy" /> : it.logo ? <img className="a-solo" src={it.logo} alt="" /> : <span>{L('مفيش صورة')}</span>}
              </span>
              <span className="who">
                {it.logo && <img src={it.logo} alt="" />}
                <bdi>{name(it)}</bdi>
              </span>
              <span className="a-tag">{it.tagline[lang] || it.tagline.en || it.tagline.ar || it.line[lang]}</span>
            </button>
            <div className="card-do">
              <span className="grip" title={L('اسحب للترتيب')} {...drag.handle(i)}>
                <Icon n="grip" />
              </span>
              <VisSwitch it={it} name={name(it)} onFlip={(x) => change(i, x)} />
              <Tools i={i} n={v.length} name={name(it)} move={move} remove={remove} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Editor({ f, v, set, i, part, go }) {
  const { L } = useDesk();
  const { name, change } = useList(f, v, set);
  const it = v[i];
  const slug = it.id ?? it.slug;
  const parts = f.parts,
    keys = parts?.[part]?.[1];
  const live = f.k === 'cases' ? it.page && !it.hidden : it.published;
  return (
    <section className="edit" style={{ '--c': `var(--c-${it.color ?? 'leaf'})` }}>
      <button type="button" className="quiet a-back" onClick={() => go(f.k)}>
        <Icon n="back" />
        {L(f.k === 'cases' ? 'كل المشاريع' : 'كل المقالات')}
      </button>
      <div className="edit-top">
        {it.logo && <img src={it.logo} alt="" />}
        <h2>
          <bdi>{name(it)}</bdi>
        </h2>
        <VisSwitch it={it} name={name(it)} onFlip={(x) => change(i, x)} />
        {live && slug && (
          <a className="quiet" href={`/${f.k === 'cases' ? 'work' : 'blog'}/${slug}`} target="_blank">
            {L('افتح صفحته')}
            <Icon n="out" />
          </a>
        )}
      </div>
      {parts && (
        <div className="seg tabs-row">
          {parts.map(([n], x) => (
            <button type="button" key={n} aria-pressed={x === part} onClick={() => go(f.k, i, x)}>
              {L(n)}
            </button>
          ))}
        </div>
      )}
      <Fields fs={keys ? keys.map((k) => f.fields.find((x) => x.k === k)) : f.fields} v={it} set={(x) => change(i, x)} />
    </section>
  );
}

function Library({ used, remove }) {
  const { L, media, ask } = useDesk();
  return (
    <section className="list">
      <div className="list-top">
        <Pick many label="ارفع صور" onFile={() => {}} />
      </div>
      {!media.length && <p className="none">{L('لسه ما رفعتش حاجة. اللي ترفعه من هنا أو من جوه أي مشروع هيظهر هنا.')}</p>}
      <div className="gal a-big">
        {media.map((m) => {
          const on = used.includes(m.id);
          return (
            <figure key={m.id}>
              {m.pdf ? <p className="paper">PDF</p> : <img src={'/media/' + m.id} alt="" loading="lazy" />}
              <figcaption>
                {L(on ? 'مستخدمة' : 'مش مستخدمة')}
                {!on && (
                  <button type="button" className="quiet del" onClick={async () => (await ask('تمسح الملف ده نهائي؟ مش هينفع يرجع.', 'امسح')) && remove(m.id)}>
                    {L('امسح')}
                  </button>
                )}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}

function Inbox({ inbox, remove }) {
  const { L, lang, ask } = useDesk();
  if (!inbox.length) return <p className="none">{L('لسه مفيش رسايل. اللي يبعتلك من الموقع هتلاقيه هنا.')}</p>;
  return (
    <ul className="mail">
      {inbox.map((m) => (
        <li className="msg" key={m.id}>
          <div>
            <b>
              <bdi>{m.name || L('من غير اسم')}</bdi>
            </b>
            <bdi dir="ltr">{m.reply}</bdi>
            <small>{when(m.at, lang)}</small>
          </div>
          <p dir="auto">{m.body}</p>
          <div>
            <a className="line" href={`mailto:${m.reply}`}>
              {L('رد عليه')}
            </a>
            <button type="button" className="quiet del" onClick={async () => (await ask('تمسح الرسالة دي نهائي؟ مش هينفع ترجع.', 'امسح')) && remove(m.id)}>
              {L('امسح')}
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Ask({ q, L }) {
  const ref = useRef(null);
  useEffect(() => ref.current.showModal(), []);
  return (
    <dialog ref={ref} className="ask" aria-labelledby="ask-q" onClose={(e) => q.done(e.currentTarget.returnValue === 'yes')}>
      <form method="dialog">
        <p id="ask-q">{L(q.text)}</p>
        <button className="danger" value="yes">
          {L(q.yes)}
        </button>
        <button className="line" value="no" autoFocus>
          {L('لأ')}
        </button>
      </form>
    </dialog>
  );
}

/** Where you are lives in the address, so the browser's back button works: #cases/2/1 */
function usePlace() {
  const [at, setAt] = useState(['home']);
  useEffect(() => {
    const read = () => {
      const [tab, i, part] = location.hash.slice(1).split('/');
      setAt(labels[tab] ? [tab, i ? +i : undefined, +part || 0] : ['home']);
    };
    read();
    addEventListener('hashchange', read);
    return () => removeEventListener('hashchange', read);
  }, []);
  const go = (tab, i, part) => {
    location.hash = [tab, i, part].filter((x) => x !== undefined).join('/');
    setAt([tab, i, part ?? 0]);
    if (part === undefined) scrollTo(0, 0);
  };
  return [at, go];
}

export function Admin({ start, site, messages, files }) {
  const { lang, flip, L, O } = useLang(start);
  const [v, setV] = useState(site),
    [saved, setSaved] = useState(site),
    [stamp, setStamp] = useState(0);
  const [note, setNote] = useState(''),
    [err, setErr] = useState(''),
    [busy, setBusy] = useState(false),
    [open, setOpen] = useState(false),
    [inbox, setInbox] = useState(messages),
    [media, setMedia] = useState(files),
    [q, setQ] = useState(null),
    [snack, setSnack] = useState(null);
  const [[tab, item, part = 0], jump] = usePlace();
  const go = (...a) => {
    setOpen(false);
    jump(...a);
  };
  const dirty = v !== saved,
    f = field[tab],
    inside = paged.includes(tab) && item !== undefined && v[tab][item];

  const ask = (text, yes) => new Promise((ok) => setQ({ text, yes, done: (x) => (setQ(null), ok(x)) }));
  const toast = (text, undo) => setSnack({ text, undo, id: Date.now() });
  useEffect(() => {
    if (!snack) return;
    const id = setTimeout(() => setSnack(null), 8000);
    return () => clearTimeout(id);
  }, [snack]);

  const save = async () => {
    if (busy || v === saved) return;
    setBusy(true);
    setNote('');
    setErr('');
    try {
      await call('/api/admin/site', { method: 'PUT', body: JSON.stringify(v) });
      setSaved(v);
      setNote('اتحفظ وظهر على الموقع');
      setStamp((x) => x + 1);
    } catch (x) {
      setErr(x.message);
    }
    setBusy(false);
  };
  const latest = useRef(save);
  latest.current = save;
  useEffect(() => {
    const key = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.code === 'KeyS') {
        e.preventDefault();
        latest.current();
      } else if (e.key === 'Escape') setOpen(false);
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, []);
  useEffect(() => {
    if (!dirty) return;
    const h = (e) => e.preventDefault();
    addEventListener('beforeunload', h);
    return () => removeEventListener('beforeunload', h);
  }, [dirty]);

  const set = (x) => {
    setNote('');
    setErr('');
    setV((p) => ({ ...p, [tab]: typeof x === 'function' ? x(p[tab]) : x }));
  };
  const drop = (kind, setter) => async (id) => {
    try {
      await call(`/api/admin/${kind}?id=${id}`, { method: 'DELETE' });
      setter((a) => a.filter((x) => x.id !== id));
    } catch (x) {
      setErr(x.message);
    }
  };
  // "Projects 1: link: reason" names the place to fix.
  const [, spot, nth] = err.split(': ')[0].match(/^(.*?)(?: (\d+))?$/) ?? [];
  const place = err.includes(': ') && schema.find((x) => x.label === spot);

  return (
    <Desk.Provider value={{ L, O, lang, media, ask, toast, add: (u, pdf) => setMedia((m) => [{ id: u.split('/').pop(), pdf }, ...m]) }}>
      <div className="adm shell" lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {open && <button type="button" className="veil" aria-label={L('اقفل القايمة')} onClick={() => setOpen(false)} />}
        <aside className={open ? 'a-rail a-open' : 'a-rail'}>
          <p className="me">
            {v.hero.photo && <img src={v.hero.photo} alt="" />}
            <span>
              <b>Ziad Sabry</b>
              {L('لوحة التحكم')}
            </span>
          </p>
          <nav aria-label={L('القايمة')}>
            {menu.map(([title, keys]) => (
              <div key={title}>
                {title && <h2>{L(title)}</h2>}
                {keys.map((k) => (
                  <button type="button" key={k} data-tab={k} aria-current={tab === k ? 'page' : undefined} onClick={() => go(k)}>
                    <Icon n={k} />
                    <span>{L(labels[k])}</span>
                    {field[k] && v[k] !== saved[k] && <i className="dot" title={L('فيه تعديلات لسه ما اتحفظتش')} />}
                    {k === 'inbox' && inbox.length > 0 && <small>{inbox.length}</small>}
                  </button>
                ))}
              </div>
            ))}
          </nav>
          <div className="rail-end">
            <Theme L={L} />
            <LangButton lang={lang} flip={flip} />
            <button
              type="button"
              className="quiet out"
              onClick={async () => {
                await call('/api/admin/session', { method: 'DELETE' }).catch(() => {});
                location.reload();
              }}
            >
              {L('خروج')}
            </button>
          </div>
        </aside>
        <div className="desk">
          <header className="adm-top">
            <button type="button" className="burger" aria-label={L('القايمة')} aria-expanded={open} onClick={() => setOpen(true)}>
              <Icon n="menu" />
            </button>
            <h1>{L(labels[tab])}</h1>
            <p role="status">{L(note || (dirty ? 'فيه تعديلات لسه ما اتحفظتش' : ''))}</p>
            {dirty && !busy && (
              <button
                type="button"
                className="quiet undo"
                onClick={async () => {
                  if (!(await ask('ترجع لآخر نسخة محفوظة؟ كل اللي غيّرته من بعدها هيروح.', 'رجّع آخر نسخة'))) return;
                  setV(saved);
                  setErr('');
                  if (item !== undefined) go(tab);
                }}
              >
                {L('الغي التعديلات')}
              </button>
            )}
            <a className="quiet" href="/" target="_blank">
              <span>{L('افتح الموقع')}</span>
              <Icon n="out" />
            </a>
            <button type="button" className="btn" disabled={!dirty || busy} onClick={save} title="Ctrl + S">
              {L(busy ? 'بيحفظ…' : 'احفظ')}
            </button>
          </header>
          {err && (
            <div className="err oops" role="alert">
              <p>{L(err)}</p>
              {place && (
                <button type="button" className="line" onClick={() => go(place.k, paged.includes(place.k) && nth ? nth - 1 : undefined)}>
                  {L('روح للمكان')}
                </button>
              )}
            </div>
          )}
          <main key={`${tab}/${item ?? ''}`}>
            {tab === 'home' ? (
              <Home v={v} inbox={inbox} go={go} stamp={stamp} />
            ) : tab === 'media' ? (
              <Library used={JSON.stringify([v, saved])} remove={drop('media', setMedia)} />
            ) : tab === 'inbox' ? (
              <Inbox inbox={inbox} remove={drop('messages', setInbox)} />
            ) : inside ? (
              <Editor f={f} v={v[tab]} set={set} i={item} part={part} go={go} />
            ) : tab === 'cases' ? (
              <Projects f={f} v={v.cases} set={set} go={go} />
            ) : f.type === 'list' ? (
              <List top f={f} v={v[tab]} set={set} onOpen={tab === 'posts' ? (i) => go('posts', i) : undefined} />
            ) : (
              <Input f={f} v={v[tab]} set={set} />
            )}
          </main>
        </div>
        {snack && (
          <div className="snack" role="status" key={snack.id}>
            <bdi>{snack.text}</bdi>
            <button
              type="button"
              onClick={() => {
                snack.undo();
                setSnack(null);
              }}
            >
              {L('رجّعه')}
            </button>
          </div>
        )}
        {q && <Ask q={q} L={L} />}
      </div>
    </Desk.Provider>
  );
}
