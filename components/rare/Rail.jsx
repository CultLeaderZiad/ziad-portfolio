'use client';
/* Adapted from "Rail TOC" by Rare UI, https://rareui.com. Copyright (c) 2026 Swami Malode. See ./LICENSE */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const X = 9,
  STEP = 16,
  LINE = 120;

/** Contents list with a paper plane that flies along the rail to the part being read. */
export function Rail({ items, title }) {
  const list = useRef(null),
    path = useRef(null),
    fill = useRef(null),
    plane = useRef(null);
  const [geo, setGeo] = useState(null);
  const [now, setNow] = useState(0);
  const key = items.map((i) => i.id + i.label).join('|');
  useLayoutEffect(() => {
    const ul = list.current;
    const measure = () => {
      const pts = [...ul.children].map((li, i) => ({ x: X + (items[i]?.depth ?? 0) * STEP, y: li.offsetTop + li.offsetHeight / 2 }));
      const p = [`M${pts[0].x} 0`, `L${pts[0].x} ${pts[0].y}`];
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1],
          b = pts[i],
          k = (b.y - a.y) * 0.3;
        if (a.x !== b.x) p.push(`L${a.x} ${a.y + k}`, `L${b.x} ${b.y - k}`);
        p.push(`L${b.x} ${b.y}`);
      }
      setGeo({ d: p.join(''), pts, h: ul.offsetHeight });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(ul);
    return () => ro.disconnect();
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!geo || !path.current) return;
    const el = path.current,
      total = el.getTotalLength(),
      still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // The rail only runs downward, so length can be found from height by halving.
    const stops = geo.pts.map(({ y }) => {
      let lo = 0,
        hi = total;
      for (let i = 0; i < 22; i++) {
        const m = (lo + hi) / 2;
        if (el.getPointAtLength(m).y < y) lo = m;
        else hi = m;
      }
      return hi;
    });
    let goal = stops[0],
      at = -1,
      v = 0,
      dir = 1,
      turn = 180,
      raf = 0,
      last = 0;
    const draw = () => {
      const p = el.getPointAtLength(at),
        a = el.getPointAtLength(Math.max(0, at - 1)),
        b = el.getPointAtLength(Math.min(total, at + 1));
      const want = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + 90 + (dir < 0 ? 180 : 0),
        d = ((want - turn + 540) % 360) - 180;
      turn += still ? d : d * 0.2;
      plane.current?.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${turn})`);
      fill.current?.setAttribute('stroke-dasharray', `${at} ${total + 9}`);
      setNow(Math.max(0, stops.filter((s) => s <= at + 1).length - 1));
      return Math.abs(d) > 1;
    };
    const tick = (t) => {
      const dt = Math.min(0.03, (t - last) / 1000 || 0.016);
      last = t;
      v += ((goal - at) * 120 - v * 21) * dt;
      at = Math.max(0, Math.min(total, at + v * dt));
      if (Math.abs(goal - at) > 2) dir = goal > at ? 1 : -1;
      const turning = draw();
      raf = turning || Math.abs(goal - at) > 0.3 || Math.abs(v) > 1 ? requestAnimationFrame(tick) : 0;
    };
    const sync = () => {
      const left = Math.max(0, document.documentElement.scrollHeight - innerHeight - scrollY),
        line = LINE + Math.max(0, innerHeight - LINE - left);
      const tops = items.map((i) => document.getElementById(i.id)?.getBoundingClientRect().top ?? Infinity),
        i = tops.findLastIndex((y) => y <= line);
      goal = i < 0 ? stops[0] : i === stops.length - 1 ? stops[i] : stops[i] + Math.min(1, Math.max(0, (line - tops[i]) / (tops[i + 1] - tops[i] || 1))) * (stops[i + 1] - stops[i]);
      if (at < 0 || still) {
        at = goal;
        draw();
      } else if (!raf) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };
    sync();
    addEventListener('scroll', sync, { passive: true });
    addEventListener('resize', sync);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('scroll', sync);
      removeEventListener('resize', sync);
    };
  }, [geo]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <nav className="rail" aria-label={title}>
      <p>{title}</p>
      <div>
        {geo && (
          <svg width={X + STEP + 12} height={geo.h} aria-hidden="true">
            <path ref={path} d={geo.d} className="dash" />
            <path ref={fill} d={geo.d} className="done" />
            {geo.pts.map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r={3.4} className={i <= now ? 'hit' : ''} />
            ))}
            <g ref={plane}>
              <circle r="8" className="hole" />
              <path d="M0-9.5 7.5 7.5 0 4.4-7.5 7.5Z" className="plane" />
            </g>
          </svg>
        )}
        <ul ref={list}>
          {items.map((i, n) => (
            <li key={i.id}>
              <a href={`#${i.id}`} aria-current={n === now ? 'location' : undefined} style={{ paddingInlineStart: X + (i.depth ?? 0) * STEP + 18 }}>
                {i.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
