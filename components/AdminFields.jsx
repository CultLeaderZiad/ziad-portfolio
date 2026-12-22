'use client';
import { createContext, useContext, useState } from 'react';
import { blankOf } from '@/lib/schema';

/** Wording, uploads, notices and confirmations shared by every dashboard screen. */
export const Desk = createContext(null);
export const useDesk = () => useContext(Desk);

export const call = async (url, init) => {
  const r = await fetch(url, init).catch(() => null),
    j = await r?.json().catch(() => ({}));
  if (!r?.ok) throw new Error(j?.error ?? 'مفيش اتصال بالسيرفر');
  return j;
};

const paths = {
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
  cases: 'M4 5h16v11H4zM9 20h6M12 16v4',
  posts: 'M5 4h14v16H5zM9 9h6M9 13h6M9 17h3',
  videos: 'M4 6h16v12H4zM10.5 9.5v5l4-2.500z',
  bench: 'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8',
  hero: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4.500 20c1-4 4-5.500 7.500-5.500s6.500 1.500 7.500 5.500',
  skills: 'M6 4v5M10 4v5M4 9h8v3a4 4 0 01-8 0zM8 16c0 6 9 5 9-1V9M17 9a2 2 0 100-4 2 2 0 000 4z',
  founder: 'M5 20V5h9v15M14 10h5v10M3 20h18M8 9h3M8 13h3',
  stack: 'M12 4l8 4-8 4-8-4zM4 12l8 4 8-4M4 16l8 4 8-4',
  how: 'M5 6h9M5 12h14M5 18h6M17 4v4M14 16v4',
  education: 'M3 9l9-4 9 4-9 4zM7 11v5c3 2.500 7 2.500 10 0v-5M21 9v6',
  activity: 'M5 20v-6M10 20V9M15 20v-8M20 20V4',
  contact: 'M4 5h16v11h-9l-4 4v-4H4z',
  show: 'M3 12c4-7 14-7 18 0-4 7-14 7-18 0zM12 14.500a2.500 2.500 0 100-5 2.500 2.500 0 000 5z',
  links: 'M10 14a4 4 0 005.700 0l3-3a4 4 0 00-5.700-5.700l-1 1M14 10a4 4 0 00-5.700 0l-3 3a4 4 0 005.700 5.700l1-1',
  media: 'M4 5h16v14H4zM4 16l5-5 5 5 2-2 4 4M15.500 10a1 1 0 100-2 1 1 0 000 2z',
  inbox: 'M4 13l3-8h10l3 8v6H4zM4 13h5l1.500 3h3L15 13h5',
  up: 'M12 19V5M6 11l6-6 6 6',
  down: 'M12 5v14M6 13l6 6 6-6',
  bin: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',
  grip: 'M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  plus: 'M12 5v14M5 12h14',
  back: 'M15 5l-7 7 7 7',
  out: 'M14 5h5v5M19 5l-8 8M10 6H5v13h13v-5',
};
export const Icon = ({ n }) => (
  <svg className={`ic ic-${n}`} viewBox="0 0 24 24" aria-hidden="true">
    <path d={paths[n]} />
  </svg>
);

const isTwo = (x) => x.type === 'tt' || x.type === 'tta';
/** Languages with nothing written while the other one has text. */
export function gaps(fs, v) {
  const out = new Set();
  for (const f of fs) {
    const x = v?.[f.k];
    if (isTwo(f)) {
      if (x?.en && !x.ar) out.add('ar');
      if (x?.ar && !x.en) out.add('en');
    } else if (f.type === 'group') gaps(f.fields, x).forEach((g) => out.add(g));
    else if (f.type === 'list') x?.forEach((it) => gaps(f.fields, it).forEach((g) => out.add(g)));
  }
  return [...out];
}
export const gapText = { ar: 'ناقص عربي', en: 'ناقص إنجليزي' };
const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Phone photos are often over the 4 MB limit, so shrink them here first. */
async function lighten(file) {
  if (file.size < 3_800_000 || !file.type.startsWith('image/')) return file;
  const bmp = await createImageBitmap(file).catch(() => null);
  if (!bmp) return file;
  const k = Math.min(1, 2400 / Math.max(bmp.width, bmp.height)),
    c = document.createElement('canvas');
  c.width = bmp.width * k;
  c.height = bmp.height * k;
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  return (await new Promise((ok) => c.toBlob(ok, 'image/webp', 0.9))) ?? file;
}
export async function upload(file) {
  const b = new FormData();
  b.set('file', await lighten(file), file.name);
  return (await call('/api/admin/upload', { method: 'POST', body: b })).url;
}

const images = 'image/jpeg,image/png,image/webp';
/** Uploads one or more files in order and hands back each address as it lands. */
export function Pick({ pdf, many, label, onFile, className = 'line' }) {
  const { L, add } = useDesk();
  const [busy, setBusy] = useState(false),
    [err, setErr] = useState(''),
    [over, setOver] = useState(false);
  const send = async (files) => {
    if (!files.length || busy) return;
    setBusy(true);
    setErr('');
    try {
      for (const file of many ? files : files.slice(0, 1)) {
        const url = await upload(file);
        add(url, pdf);
        onFile(url);
      }
    } catch (x) {
      setErr(x.message);
    }
    setBusy(false);
  };
  return (
    <>
      <label
        className={`pick ${className} ${over ? 'over' : ''}`}
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          send([...e.dataTransfer.files]);
        }}
      >
        {busy ? L('بيترفع…') : L(label)}
        <input
          type="file"
          multiple={many}
          accept={pdf ? 'application/pdf' : images}
          disabled={busy}
          onChange={(e) => {
            const files = [...e.target.files];
            e.target.value = '';
            send(files);
          }}
        />
      </label>
      {err && (
        <p className="err" role="alert">
          {L(err)}
        </p>
      )}
    </>
  );
}

function FileField({ f, v, set }) {
  const { L, media } = useDesk();
  const pdf = f.type === 'pdf',
    shots = media.filter((m) => !m.pdf);
  return (
    <fieldset className="file">
      <legend>{L(f.label)}</legend>
      {f.hint && <small>{L(f.hint)}</small>}
      <div className="file-in">
        {v ? (
          pdf ? (
            <a className="paper" href="/cv" target="_blank">
              PDF<span>{L('افتح الملف المحفوظ')}</span>
            </a>
          ) : (
            <img className="thumb" src={v} alt="" />
          )
        ) : (
          <p className="thumb hollow">{L(pdf ? 'مفيش ملف' : 'مفيش صورة')}</p>
        )}
        <div className="file-do">
          <Pick pdf={pdf} label={v ? 'ارفع غيرها' : 'ارفع من جهازك'} onFile={set} />
          <small className="drop-hint">{L('أو اسحب الملف هنا')}</small>
          {v && (
            <button type="button" className="quiet del" onClick={() => set('')}>
              {L('شيلها')}
            </button>
          )}
        </div>
      </div>
      {!pdf && shots.length > 0 && (
        <details>
          <summary>{L('اختار من صورك المرفوعة')}</summary>
          <div className="gal">
            {shots.map((m) => (
              <button type="button" key={m.id} aria-pressed={v.endsWith(m.id)} aria-label={L('استخدم الصورة دي')} onClick={() => set('/media/' + m.id)}>
                <img src={'/media/' + m.id} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </details>
      )}
    </fieldset>
  );
}

export function Input({ f, v, set }) {
  const { L, O, lang } = useDesk();
  if (f.type === 'group') return <Fields fs={f.fields} v={v} set={set} />;
  if (f.type === 'list') return <List f={f} v={v} set={set} />;
  if (f.type === 'image' || f.type === 'pdf') return <FileField f={f} v={v} set={set} />;
  if (f.type === 'bool')
    return (
      <label className="check">
        <span>{L(f.label)}</span>
        <input type="checkbox" role="switch" checked={v} onChange={(e) => set(e.target.checked)} />
      </label>
    );
  if (f.type === 'multi') {
    const logos = f.k === 'tools';
    return (
      <fieldset>
        <legend>{L(f.label)}</legend>
        <div className="chips">
          {f.options.map((o) => (
            <label className="chip" key={o}>
              <input type="checkbox" checked={v.includes(o)} onChange={(e) => set(e.target.checked ? [...v, o] : v.filter((x) => x !== o))} />
              {logos && <img src={`/logos/${o}.svg`} alt="" loading="lazy" />}
              <span>{O(o)}</span>
            </label>
          ))}
        </div>
      </fieldset>
    );
  }
  if (isTwo(f)) {
    const T = f.type === 'tta' ? 'textarea' : 'input';
    const box = (l, name) => (
      <label key={l}>
        <span className="lang">
          {name}
          {!v[l] && v[l === 'en' ? 'ar' : 'en'] && <em>{L(gapText[l])}</em>}
        </span>
        <T dir={l === 'ar' ? 'rtl' : 'ltr'} lang={l} value={v[l]} onChange={(e) => set({ ...v, [l]: e.target.value })} />
      </label>
    );
    const pair = [box('en', 'English'), box('ar', 'عربي')];
    return (
      <fieldset>
        <legend>{L(f.label)}</legend>
        {f.hint && <small>{L(f.hint)}</small>}
        <div className="pair">{lang === 'ar' ? pair.reverse() : pair}</div>
      </fieldset>
    );
  }
  if (f.type === 'select' && f.k === 'color')
    return (
      <fieldset>
        <legend>{L(f.label)}</legend>
        <div className="swatches">
          {f.options.map((o) => (
            <button type="button" key={o} aria-pressed={v === o} aria-label={O(o)} title={O(o)} style={{ '--c': `var(--c-${o})` }} onClick={() => set(o)} />
          ))}
        </div>
      </fieldset>
    );
  if (f.type === 'select')
    return (
      <label className="short">
        {L(f.label)}
        <span className="sel">
          {f.k === 'icon' && v && <img src={`/logos/${v}.svg`} alt="" />}
          <select value={v} onChange={(e) => set(e.target.value)}>
            {f.options.map((o) => (
              <option key={o} value={o}>
                {O(o)}
              </option>
            ))}
          </select>
        </span>
      </label>
    );
  return (
    <label className={f.type === 'date' ? 'short' : ''}>
      {L(f.label)}
      {f.hint && <small>{L(f.hint)}</small>}
      <input type={f.type === 'date' ? 'date' : 'text'} dir={['url', 'slug'].includes(f.type) ? 'ltr' : 'auto'} value={v} onChange={(e) => set(e.target.value)} />
    </label>
  );
}

const visKey = (it) => ('hidden' in it ? 'hidden' : 'published' in it ? 'published' : '');
/** Hiding has its own switch beside the name, so it is not repeated in the form. */
export const Fields = ({ fs, v, set }) => (
  <div className="fields">
    {fs
      .filter((f) => f.k !== 'hidden' && f.k !== 'published')
      .map((f) => (
        <Input
          key={f.k}
          f={f}
          v={v[f.k]}
          set={(x) =>
            set((p) => {
              const next = { ...p, [f.k]: typeof x === 'function' ? x(p[f.k]) : x };
              // The link follows the title until someone writes their own.
              const s = f.k === 'title' && fs.find((y) => y.type === 'slug');
              const word = (t) => slugify(typeof t === 'string' ? t : (t?.en ?? ''));
              if (s && p[s.k] === word(p.title)) next[s.k] = word(next.title);
              return next;
            })
          }
        />
      ))}
  </div>
);

export function VisSwitch({ it, onFlip, name }) {
  const { L } = useDesk();
  const k = visKey(it);
  if (!k) return null;
  const on = k === 'hidden' ? !it.hidden : it.published;
  return (
    <button type="button" className="vis" role="switch" aria-checked={on} aria-label={`${L('ظاهر')}: ${name}`} onClick={() => onFlip({ ...it, [k]: !it[k] })}>
      <i />
      {L(on ? 'ظاهر' : k === 'hidden' ? 'مخفي' : 'مسودة')}
    </button>
  );
}

/** Everything a list does: name, add, change, move and delete with undo. */
export function useList(f, v, set) {
  const { L, lang, toast } = useDesk();
  const name = (it) => {
    const x = it[f.title];
    return (typeof x === 'string' ? x : x?.[lang] || x?.ar || x?.en) || L('من غير عنوان');
  };
  const move = (from, to) =>
    set((p) => {
      const a = [...p];
      a.splice(to, 0, ...a.splice(from, 1));
      return a;
    });
  const change = (i, x) => set((p) => p.map((o, n) => (n === i ? (typeof x === 'function' ? x(o) : x) : o)));
  const remove = (i) => {
    const it = v[i];
    set((p) => p.filter((_, n) => n !== i));
    toast(`${L('اتمسح')}: ${name(it)}`, () => set((p) => [...p.slice(0, i), it, ...p.slice(i)]));
  };
  return { name, move, change, remove, pic: (it) => it.logo || it.img || it.cover || (it.icon && `/logos/${it.icon}.svg`) || '' };
}
/** Drag by the handle on a computer. The arrows do the same job for keyboards and phones. */
export function useDrag(move) {
  const [from, setFrom] = useState(-1),
    [at, setAt] = useState(-1);
  const end = () => {
    setFrom(-1);
    setAt(-1);
  };
  return {
    handle: (i) => ({
      draggable: true,
      onDragStart: (e) => {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', '');
        e.dataTransfer.setDragImage(e.currentTarget.closest('li'), 20, 20);
        setFrom(i);
      },
      onDragEnd: end,
    }),
    target: (i) => ({
      'data-drop': from >= 0 && at === i && from !== i ? (from < i ? 'after' : 'before') : undefined,
      'data-drag': from === i || undefined,
      onDragOver: (e) => {
        if (from < 0) return;
        e.preventDefault();
        setAt(i);
      },
      onDrop: (e) => {
        if (from < 0) return;
        e.preventDefault();
        if (from !== i) move(from, i);
        end();
      },
    }),
  };
}
export function Tools({ i, n, name, move, remove }) {
  const { L } = useDesk();
  return (
    <span className="tools">
      <button type="button" disabled={!i} onClick={() => move(i, i - 1)} aria-label={`${L('طلّع لفوق')}: ${name}`}>
        <Icon n="up" />
      </button>
      <button type="button" disabled={i === n - 1} onClick={() => move(i, i + 1)} aria-label={`${L('نزّل لتحت')}: ${name}`}>
        <Icon n="down" />
      </button>
      <button type="button" className="del" onClick={() => remove(i)} aria-label={`${L('امسح')}: ${name}`}>
        <Icon n="bin" />
      </button>
    </span>
  );
}

export function List({ f, v, set, top, onOpen }) {
  const { L } = useDesk();
  const [open, setOpen] = useState(-1);
  const { name, move, change, remove, pic } = useList(f, v, set);
  const shift = (a, b) => {
    move(a, b);
    setOpen(-1);
  };
  const drag = useDrag(shift);
  const bulk = f.k === 'flow';
  return (
    <section className={top ? 'list' : 'list inner'}>
      <div className="list-top">
        {!top && (
          <h3>
            {L(f.label)} <small>{v.length || ''}</small>
          </h3>
        )}
        {bulk && <Pick many label="ارفع كذا شاشة مرة واحدة" onFile={(url) => set((p) => [...p, { ...blankOf(f.fields), img: url }])} />}
        <button
          type="button"
          className="line add"
          onClick={() => {
            const at = top ? 0 : v.length;
            set((p) => (top ? [blankOf(f.fields), ...p] : [...p, blankOf(f.fields)]));
            onOpen ? onOpen(at) : setOpen(at);
          }}
        >
          <Icon n="plus" />
          {L(f.k === 'posts' ? 'اكتب مقال' : 'ضيف جديد')}
        </button>
      </div>
      {!v.length && <p className="none">{L('لسه مفيش حاجة هنا.')}</p>}
      <ul>
        {v.map((it, i) => {
          const src = pic(it),
            miss = gaps(f.fields, it);
          return (
            <li key={i} {...drag.target(i)}>
              <div className="bar">
                <span className="grip" title={L('اسحب للترتيب')} {...drag.handle(i)}>
                  <Icon n="grip" />
                </span>
                <button type="button" className="name" aria-expanded={onOpen ? undefined : open === i} onClick={() => (onOpen ? onOpen(i) : setOpen(open === i ? -1 : i))}>
                  {src && <img className={it.img || it.cover ? 'wide' : ''} src={src} alt="" loading="lazy" />}
                  <bdi>{name(it)}</bdi>
                  {miss.map((g) => (
                    <em key={g}>{L(gapText[g])}</em>
                  ))}
                </button>
                <VisSwitch it={it} name={name(it)} onFlip={(x) => change(i, x)} />
                <Tools i={i} n={v.length} name={name(it)} move={shift} remove={(n) => (setOpen(-1), remove(n))} />
              </div>
              {open === i && !onOpen && <Fields fs={f.fields} v={it} set={(x) => change(i, x)} />}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
