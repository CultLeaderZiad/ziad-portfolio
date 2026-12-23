'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePrefs } from './Prefs';
import { ui } from '@/lib/content';

const N = 16;
const lit = (c, s) => (s.kind === 'project' ? c.project === s.id : c.skill === s.id);

/** The opening screen: skills plug in on one side, products come out of the other, and the portrait sits between them. */
export function PatchBay({ children, plain }) {
  const { tr, theme, lang, site } = usePrefs();
  const projects = site.cases.slice(0, 6);
  const skills = site.skills.filter((s, i, all) => all.findIndex((x) => x.id === s.id) === i);
  const [sel, setSel] = useState({ kind: 'project', id: projects[0]?.id ?? '' });
  const root = useRef(null);
  const canvas = useRef(null);
  const selRef = useRef(sel);
  const wake = useRef(() => {});
  selRef.current = sel;
  useEffect(() => {
    wake.current();
  }, [sel]);

  useEffect(() => {
    if (plain) return;
    const el = root.current,
      cv = canvas.current,
      g = cv.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const colors = Object.fromEntries(projects.map((p) => [p.id, getComputedStyle(el).getPropertyValue(`--c-${p.color}`).trim()]));
    const cables = projects.flatMap((p) => p.uses.filter((u) => skills.some((s) => s.id === u)).map((s) => ({ project: p.id, skill: s, pts: [], seg: 0, glow: 0 })));
    const mouse = { x: -999, y: -999, vx: 0, vy: 0 };
    let raf = 0,
      visible = true,
      W = 0,
      H = 0,
      calm = 0;

    const jack = (k) => {
      const a = el.querySelector(`[data-jack="${k}"]`).getBoundingClientRect(),
        b = cv.getBoundingClientRect();
      return { x: a.left + a.width / 2 - b.left, y: a.top + a.height / 2 - b.top };
    };
    const layout = () => {
      const r = cv.getBoundingClientRect(),
        d = Math.min(devicePixelRatio || 1, 2);
      W = r.width;
      H = r.height;
      cv.width = W * d;
      cv.height = H * d;
      g.setTransform(d, 0, 0, d, 0, 0);
      cables.forEach((c, i) => {
        const a = jack('s-' + c.skill),
          b = jack('p-' + c.project);
        const len = Math.hypot(b.x - a.x, b.y - a.y);
        // Slack is capped by the room under the cable, so none hang past the panel.
        const room = Math.max(6, (H - (a.y + b.y) / 2 - 16) * 0.62);
        c.seg = (len * (1 + Math.min(0.06 + (i % 4) * 0.035, ((room / len) ** 2 * 8) / 3))) / (N - 1);
        if (!c.pts.length)
          c.pts = Array.from({ length: N }, (_, k) => {
            const f = k / (N - 1),
              x = a.x + (b.x - a.x) * f,
              y = a.y + (b.y - a.y) * f;
            return { x, y, px: x, py: y };
          });
        const s = c.pts[0],
          e = c.pts[N - 1];
        s.x = s.px = a.x;
        s.y = s.py = a.y;
        e.x = e.px = b.x;
        e.y = e.py = b.y;
      });
      if (still) {
        for (let k = 0; k < 240; k++) step();
        cables.forEach((c) => (c.glow = lit(c, selRef.current) ? 1 : 0));
        draw(0);
      } else start();
    };
    const step = () => {
      let move = 0;
      for (const c of cables) {
        for (let k = 1; k < N - 1; k++) {
          const p = c.pts[k],
            vx = (p.x - p.px) * 0.965,
            vy = (p.y - p.py) * 0.965;
          p.px = p.x;
          p.py = p.y;
          p.x += vx;
          p.y += vy + 0.32;
          const dx = p.x - mouse.x,
            dy = p.y - mouse.y;
          if (dx * dx + dy * dy < 1600) {
            p.x += mouse.vx * 0.22;
            p.y += mouse.vy * 0.22;
          }
          move = Math.max(move, Math.abs(vx) + Math.abs(vy));
        }
        for (let it = 0; it < 10; it++)
          for (let k = 0; k < N - 1; k++) {
            const a = c.pts[k],
              b = c.pts[k + 1],
              dx = b.x - a.x,
              dy = b.y - a.y,
              d = Math.hypot(dx, dy) || 1,
              f = (d - c.seg) / d;
            const wa = k === 0 ? 0 : k + 1 === N - 1 ? 1 : 0.5,
              wb = k + 1 === N - 1 ? 0 : k === 0 ? 1 : 0.5;
            a.x += dx * f * wa;
            a.y += dy * f * wa;
            b.x -= dx * f * wb;
            b.y -= dy * f * wb;
          }
      }
      mouse.vx *= 0.8;
      mouse.vy *= 0.8;
      return move;
    };
    const path = (c) => {
      g.beginPath();
      g.moveTo(c.pts[0].x, c.pts[0].y);
      for (let k = 1; k < N - 1; k++) {
        const p = c.pts[k],
          n = c.pts[k + 1];
        g.quadraticCurveTo(p.x, p.y, (p.x + n.x) / 2, (p.y + n.y) / 2);
      }
      g.lineTo(c.pts[N - 1].x, c.pts[N - 1].y);
    };
    const draw = (now) => {
      g.clearRect(0, 0, W, H);
      g.lineCap = 'round';
      const w = W < 560 ? 3.5 : 6;
      for (const c of [...cables].sort((a, b) => a.glow - b.glow)) {
        if (!c.pts.length) continue; // not laid out yet
        const col = colors[c.project];
        g.globalAlpha = 0.16 + 0.84 * c.glow;
        g.strokeStyle = 'rgba(0,0,0,.35)';
        g.lineWidth = w + 2;
        g.save();
        g.translate(0, 3);
        path(c);
        g.stroke();
        g.restore();
        g.strokeStyle = col;
        g.lineWidth = w;
        path(c);
        g.stroke();
        g.strokeStyle = 'rgba(255,255,255,.28)';
        g.lineWidth = 1.2;
        g.save();
        g.translate(0, -w / 4);
        path(c);
        g.stroke();
        g.restore();
        if (c.glow > 0.6 && !still) {
          const f = ((now / 1700 + c.pts[0].y * 0.004) % 1) * (N - 1),
            k = Math.min(Math.floor(f), N - 2),
            q = f - k,
            a = c.pts[k],
            b = c.pts[k + 1];
          g.fillStyle = '#fff';
          g.beginPath();
          g.arc(a.x + (b.x - a.x) * q, a.y + (b.y - a.y) * q, w * 0.42, 0, 7);
          g.fill();
        }
      }
      g.globalAlpha = 1;
    };
    const loop = (now) => {
      raf = 0;
      if (!visible) return;
      const m = step();
      calm = m < 0.02 ? calm + 1 : 0;
      cables.forEach((c) => (c.glow += ((lit(c, selRef.current) ? 1 : 0) - c.glow) * 0.14));
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!raf && visible) raf = requestAnimationFrame(loop);
    };
    wake.current = () => {
      if (still) {
        cables.forEach((c) => (c.glow = lit(c, selRef.current) ? 1 : 0));
        draw(0);
      }
    };
    const onMove = (e) => {
      const r = cv.getBoundingClientRect(),
        x = e.clientX - r.left,
        y = e.clientY - r.top;
      if (mouse.x > -900) {
        mouse.vx = Math.max(-30, Math.min(30, x - mouse.x));
        mouse.vy = Math.max(-30, Math.min(30, y - mouse.y));
      }
      mouse.x = x;
      mouse.y = y;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -999;
    };
    const ro = new ResizeObserver(layout);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (!still) start();
    });
    io.observe(el);
    if (!still) {
      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', onLeave);
    }
    document.fonts?.ready.then(layout);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [theme, lang, site, plain]);

  const on = (kind, id) =>
    sel.kind === kind ? sel.id === id : kind === 'project' ? !!projects.find((p) => p.id === id)?.uses.includes(sel.id) : !!projects.find((p) => p.id === sel.id)?.uses.includes(id);
  const current = sel.kind === 'project' ? projects.find((p) => p.id === sel.id) : undefined;

  return (
    <section className={`hero ${plain ? 'plain' : ''}`} ref={root}>
      {children}
      {!plain && (
        <>
          <ul className="jacks from" aria-label={tr(ui.skills)}>
            {skills.map((s) => (
              <li key={s.id}>
                <button className={on('skill', s.id) ? 'on' : ''} aria-pressed={sel.kind === 'skill' && sel.id === s.id} onClick={() => setSel({ kind: 'skill', id: s.id })}>
                  <span className="lbl">
                    <b>{tr(s.name)}</b>
                    <small>{tr(s.note)}</small>
                  </span>
                  <span className="jack" data-jack={'s-' + s.id} />
                </button>
              </li>
            ))}
          </ul>
          <ul className="jacks to" aria-label={tr(ui.products)}>
            {projects.map((p) => (
              <li key={p.id} style={{ '--c': `var(--c-${p.color})` }}>
                <button className={on('project', p.id) ? 'on' : ''} aria-pressed={sel.kind === 'project' && sel.id === p.id} onClick={() => setSel({ kind: 'project', id: p.id })}>
                  {p.logo ? <img className="jack plug" data-jack={'p-' + p.id} src={p.logo} alt="" width={44} height={44} /> : <span className="jack" data-jack={'p-' + p.id} />}
                  <span className="lbl">
                    <b dir="ltr">{p.title}</b>
                    <small>{tr(p.line)}</small>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <canvas ref={canvas} aria-hidden="true" />
          <p className="bay-foot" aria-live="polite">
            {current ? (
              current.page ? (
                <>
                  {tr(current.line)} <Link href={`/work/${current.id}`}>{tr(ui.read)}</Link>
                </>
              ) : (
                <>
                  {tr(current.line)}
                  {!current.repo && !current.live && <> {tr(ui.priv)}.</>}
                </>
              )
            ) : (
              tr(ui.bayHint)
            )}
          </p>
        </>
      )}
    </section>
  );
}
