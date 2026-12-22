'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { blankOf, schema } from '@/lib/schema';

const call = async (url, init) => {
  const r = await fetch(url, init).catch(() => null),
    j = await r?.json().catch(() => ({}));
  if (!r?.ok) throw new Error(j?.error ?? 'مفيش اتصال بالسيرفر');
  return j;
};
export function Login() {
  const [m, setM] = useState(''),
    [p, setP] = useState(''),
    [err, setErr] = useState(''),
    [busy, setBusy] = useState(false);
  return (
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
      <h1>لوحة التحكم</h1>
      <label>
        الإيميل
        <input type="email" value={m} onChange={(e) => setM(e.target.value)} autoComplete="username" dir="ltr" autoFocus required />
      </label>
      <label>
        الباسورد
        <input type="password" value={p} onChange={(e) => setP(e.target.value)} autoComplete="current-password" dir="ltr" required />
      </label>
      <button className="btn" disabled={busy}>
        ادخل
      </button>
      {err && (
        <p className="err" role="alert">
          {err}
        </p>
      )}
    </form>
  );
}

const Files = createContext({ media: [], add: () => {} });
function Input({ f, v, set }) {
  const [busy, setBusy] = useState(false),
    [err, setErr] = useState('');
  const { media, add } = useContext(Files);
  if (f.type === 'group') return <Fields fs={f.fields} v={v} set={set} />;
  if (f.type === 'list') return <List f={f} v={v} set={set} />;
  if (f.type === 'bool')
    return (
      <label className="check">
        <input type="checkbox" checked={v} onChange={(e) => set(e.target.checked)} />
        {f.label}
      </label>
    );
  if (f.type === 'multi')
    return (
      <fieldset>
        <legend>{f.label}</legend>
        <div className="opts">
          {f.options.map((o) => (
            <label className="check" key={o}>
              <input type="checkbox" checked={v.includes(o)} onChange={(e) => set(e.target.checked ? [...v, o] : v.filter((x) => x !== o))} />
              <span dir="ltr">{o}</span>
            </label>
          ))}
        </div>
      </fieldset>
    );
  if (f.type === 'tt' || f.type === 'tta') {
    const T = f.type === 'tta' ? 'textarea' : 'input';
    return (
      <fieldset>
        <legend>{f.label}</legend>
        {f.hint && <small>{f.hint}</small>}
        <div className="pair">
          <label>
            English
            <T dir="ltr" value={v.en} onChange={(e) => set({ ...v, en: e.target.value })} />
          </label>
          <label>
            عربي
            <T dir="rtl" value={v.ar} onChange={(e) => set({ ...v, ar: e.target.value })} />
          </label>
        </div>
      </fieldset>
    );
  }
  if (f.type === 'select')
    return (
      <label>
        {f.label}
        <select dir="ltr" value={v} onChange={(e) => set(e.target.value)}>
          {f.options.map((o) => (
            <option key={o} value={o}>
              {o || 'none'}
            </option>
          ))}
        </select>
      </label>
    );
  if (f.type === 'image' || f.type === 'pdf') {
    const pdf = f.type === 'pdf';
    return (
      <fieldset className="file">
        <legend>{f.label}</legend>
        {v ? (
          pdf ? (
            <a href="/cv" target="_blank">
              افتح الملف المحفوظ
            </a>
          ) : (
            <img className="thumb" src={v} alt="" />
          )
        ) : (
          <p className="none">{pdf ? 'مفيش ملف.' : 'مفيش صورة.'}</p>
        )}
        <div className="row">
          <label className="pick">
            {busy ? 'بيترفع…' : v ? 'ارفع غيرها' : 'ارفع من جهازك'}
            <input
              type="file"
              accept={pdf ? 'application/pdf' : 'image/jpeg,image/png,image/webp'}
              disabled={busy}
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                setBusy(true);
                setErr('');
                const b = new FormData();
                b.set('file', file);
                try {
                  const { url } = await call('/api/admin/upload', { method: 'POST', body: b });
                  add(url, pdf);
                  set(url);
                } catch (x) {
                  setErr(x.message);
                }
                setBusy(false);
                e.target.value = '';
              }}
            />
          </label>
          {v && (
            <button type="button" className="del" onClick={() => set('')}>
              شيلها
            </button>
          )}
        </div>
        {!pdf && media.some((m) => !m.pdf) && (
          <details>
            <summary>اختار من صورك المرفوعة</summary>
            <div className="gal">
              {media
                .filter((m) => !m.pdf)
                .map((m) => (
                  <button type="button" key={m.id} aria-pressed={v.endsWith(m.id)} aria-label="استخدم الصورة دي" onClick={() => set('/media/' + m.id)}>
                    <img src={'/media/' + m.id} alt="" loading="lazy" />
                  </button>
                ))}
            </div>
          </details>
        )}
        {err && (
          <p className="err" role="alert">
            {err}
          </p>
        )}
      </fieldset>
    );
  }
  return (
    <label>
      {f.label}
      {f.hint && <small>{f.hint}</small>}
      <input dir={['url', 'slug'].includes(f.type) ? 'ltr' : 'auto'} value={v} onChange={(e) => set(e.target.value)} />
    </label>
  );
}
const Fields = ({ fs, v, set }) => (
  <div className="fields">
    {fs.map((f) => (
      <Input key={f.k} f={f} v={v[f.k]} set={(x) => set((p) => ({ ...p, [f.k]: typeof x === 'function' ? x(p[f.k]) : x }))} />
    ))}
  </div>
);
function List({ f, v, set }) {
  const [open, setOpen] = useState(-1);
  const name = (it) => {
    const x = it[f.title];
    return (typeof x === 'string' ? x : x?.ar || x?.en) || 'من غير عنوان';
  };
  const move = (i, d) => {
    set((p) => {
      const a = [...p];
      [a[i], a[i + d]] = [a[i + d], a[i]];
      return a;
    });
    setOpen(-1);
  };
  return (
    <section className="list">
      <div className="list-top">
        <h3>{f.label}</h3>
        <button
          type="button"
          onClick={() => {
            set((p) => [blankOf(f.fields), ...p]);
            setOpen(0);
          }}
        >
          ضيف جديد
        </button>
      </div>
      {!v.length && <p className="none">لسه مفيش حاجة هنا.</p>}
      <ul>
        {v.map((it, i) => (
          <li key={i}>
            <div className="bar">
              <button type="button" className="name" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                <bdi>{name(it)}</bdi>
              </button>
              {'hidden' in it && (
                <button type="button" className={it.hidden ? 'off' : ''} aria-pressed={!it.hidden} onClick={() => set((p) => p.map((o, n) => (n === i ? { ...o, hidden: !o.hidden } : o)))}>
                  {it.hidden ? 'مخفي' : 'ظاهر'}
                </button>
              )}
              <button type="button" disabled={!i} onClick={() => move(i, -1)} aria-label={`طلّع ${name(it)} لفوق`}>
                ↑
              </button>
              <button type="button" disabled={i === v.length - 1} onClick={() => move(i, 1)} aria-label={`نزّل ${name(it)} لتحت`}>
                ↓
              </button>
              <button
                type="button"
                className="del"
                onClick={() => {
                  if (confirm(`تمسح "${name(it)}"؟`)) {
                    set((p) => p.filter((_, n) => n !== i));
                    setOpen(-1);
                  }
                }}
              >
                امسح
              </button>
            </div>
            {open === i && <Fields fs={f.fields} v={it} set={(x) => set((p) => p.map((o, n) => (n === i ? (typeof x === 'function' ? x(o) : x) : o)))} />}
          </li>
        ))}
      </ul>
    </section>
  );
}
export function Admin({ site, messages, files }) {
  const [v, setV] = useState(site),
    [saved, setSaved] = useState(site),
    [tab, setTab] = useState(schema[0].k);
  const [note, setNote] = useState(''),
    [bad, setBad] = useState(false),
    [busy, setBusy] = useState(false),
    [inbox, setInbox] = useState(messages),
    [media, setMedia] = useState(files);
  const used = JSON.stringify(v);
  const dirty = v !== saved,
    f = schema.find((x) => x.k === tab);
  useEffect(() => {
    if (!dirty) return;
    const h = (e) => e.preventDefault();
    addEventListener('beforeunload', h);
    return () => removeEventListener('beforeunload', h);
  }, [dirty]);
  const save = async () => {
    setBusy(true);
    setNote('');
    try {
      await call('/api/admin/site', { method: 'PUT', body: JSON.stringify(v) });
      setSaved(v);
      setBad(false);
      setNote('اتحفظ وظهر على السايت');
    } catch (x) {
      setBad(true);
      setNote(x.message);
    }
    setBusy(false);
  };
  return (
    <Files.Provider value={{ media, add: (u, pdf) => setMedia((m) => [{ id: u.split('/').pop(), pdf }, ...m]) }}>
      <header className="adm-top">
        <h1>لوحة التحكم</h1>
        <p role="status" className={bad ? 'err' : ''}>
          {note || (dirty ? 'فيه تعديلات لسه ما اتحفظتش' : '')}
        </p>
        <a href="/" target="_blank">
          افتح السايت
        </a>
        <button
          type="button"
          onClick={async () => {
            await call('/api/admin/session', { method: 'DELETE' }).catch(() => {});
            location.reload();
          }}
        >
          خروج
        </button>
        <button type="button" className="btn" disabled={!dirty || busy} onClick={save}>
          {busy ? 'بيحفظ…' : 'احفظ'}
        </button>
      </header>
      <div className="adm-body">
        <nav>
          {schema.map((x) => (
            <button type="button" key={x.k} aria-current={tab === x.k} onClick={() => setTab(x.k)}>
              {x.label}
            </button>
          ))}
          <button type="button" aria-current={tab === 'media'} onClick={() => setTab('media')}>
            الصور والملفات ({media.length})
          </button>
          <button type="button" aria-current={tab === 'inbox'} onClick={() => setTab('inbox')}>
            الرسايل ({inbox.length})
          </button>
        </nav>
        <main key={tab}>
          {f ? (
            <>
              <Input
                f={f}
                v={v[f.k]}
                set={(x) => {
                  setNote('');
                  setBad(false);
                  setV((p) => ({ ...p, [f.k]: typeof x === 'function' ? x(p[f.k]) : x }));
                }}
              />
            </>
          ) : tab === 'media' ? (
            <section className="list">
              <h3>الصور والملفات</h3>
              {!media.length && <p className="none">لسه ما رفعتش حاجة. ارفع من جوه أي مشروع وهتظهر هنا.</p>}
              <div className="gal big">
                {media.map((m) => {
                  const on = used.includes(m.id);
                  return (
                    <figure key={m.id}>
                      {m.pdf ? <p className="none">PDF</p> : <img src={'/media/' + m.id} alt="" loading="lazy" />}
                      <figcaption>
                        {on ? 'مستخدمة' : 'مش مستخدمة'}
                        {!on && (
                          <button
                            type="button"
                            className="del"
                            onClick={async () => {
                              if (!confirm('تمسح الملف ده نهائي؟')) return;
                              try {
                                await call('/api/admin/media?id=' + m.id, { method: 'DELETE' });
                                setMedia((a) => a.filter((x) => x.id !== m.id));
                              } catch (x) {
                                setBad(true);
                                setNote(x.message);
                              }
                            }}
                          >
                            امسح
                          </button>
                        )}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </section>
          ) : (
            <section className="list">
              <h3>الرسايل</h3>
              {!inbox.length && <p className="none">لسه مفيش رسايل.</p>}
              <ul>
                {inbox.map((m) => (
                  <li className="msg" key={m.id}>
                    <b>
                      <bdi>{m.name || 'من غير اسم'}</bdi>
                    </b>{' '}
                    <a dir="ltr" href={`mailto:${m.reply}`}>
                      {m.reply}
                    </a>{' '}
                    <small>{new Date(m.at).toLocaleString('ar-EG')}</small>
                    <p dir="auto">{m.body}</p>
                    <button
                      type="button"
                      className="del"
                      onClick={async () => {
                        if (!confirm('تمسح الرسالة دي؟')) return;
                        try {
                          await call('/api/admin/messages?id=' + m.id, { method: 'DELETE' });
                          setInbox(inbox.filter((x) => x.id !== m.id));
                        } catch (x) {
                          setBad(true);
                          setNote(x.message);
                        }
                      }}
                    >
                      امسح
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </main>
      </div>
    </Files.Provider>
  );
}
