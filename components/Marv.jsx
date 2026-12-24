'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { usePrefs } from './Prefs';
import { t } from '@/lib/content';

/**
 * Marv, the assistant inside Cyreax Intelligence, living on the bottom edge of its parent.
 * Wanders and hops alone, watches the pointer, talks when pressed, and can be picked up and thrown.
 */
export function Marv({ lines, home, range = [0, 1], chatty, onPlay }) {
  const { tr } = usePrefs();
  const root = useRef(null),
    bubble = useRef(null);
  const mask = `marv${useId().replace(/\W/g, '')}`;
  const [n, setN] = useState(0),
    [typed, setTyped] = useState(0),
    [landed, setLanded] = useState(false),
    [open, setOpen] = useState(true);
  const line = lines.length ? lines[n % lines.length] : '';
  const api = useRef({ poke() {}, step() {} });
  const cfg = useRef({ home, range });
  cfg.current = { home, range };
  const play = useRef(onPlay);
  play.current = onPlay;

  useEffect(() => {
    const el = root.current,
      zone = el.parentElement,
      btn = el.querySelector('button');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const b = { x: 0, y: 0, vx: 0, vy: 0, tilt: 0, mode: 'wait', to: null, think: 0, happy: 0 };
    let W = 0,
      H = 0,
      S = 0,
      raf = 0,
      last = 0,
      on = false,
      grab = null;
    const size = () => {
      W = zone.clientWidth;
      H = zone.clientHeight;
      S = el.offsetWidth;
    };
    const clampX = (x) => Math.max(0, Math.min(W - S, x));
    const mode = (m) => {
      if (b.mode !== m) el.dataset.mode = b.mode = m;
    };
    const jump = (k) => {
      b.vy = S * k;
      mode('air');
    };
    const squash = () => {
      const s = btn.firstElementChild;
      s.getAnimations().forEach((a) => a.cancel());
      s.animate([{ transform: 'scale(1.14,.82)' }, { transform: 'scale(.95,1.06)' }, { transform: 'none' }], { duration: 340, easing: 'ease-out' });
    };
    const draw = () => {
      el.style.transform = `translate(${b.x}px,${-b.y}px)`;
      btn.style.transform = `rotate(${b.tilt}deg)`;
      const p = bubble.current;
      if (p) {
        const c = b.x + S / 2,
          h = p.offsetWidth / 2;
        p.style.setProperty('--s', `${Math.max(h, Math.min(W - h, c)) - c}px`);
      }
    };
    const tick = (now) => {
      const dt = Math.min(0.032, (now - last) / 1000 || 0);
      last = now;
      if (b.mode === 'wait') {
        b.x = clampX(cfg.current.home * (W - S));
        b.y = Math.max(S, H - S * 1.2);
        mode('air');
      } else if (b.mode === 'held') b.tilt += (Math.max(-28, Math.min(28, b.vx / 26)) - b.tilt) * Math.min(1, dt * 9);
      else if (b.mode === 'air') {
        b.vy -= S * 20 * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (b.x < 0 || b.x > W - S) {
          b.x = clampX(b.x);
          b.vx *= -0.55;
        }
        if (b.y > H - S * 0.9 && b.vy > 0 && H > S * 2) b.vy *= -0.3;
        b.tilt += (Math.max(-16, Math.min(16, b.vx / 40)) - b.tilt) * Math.min(1, dt * 8);
        if (b.y <= 0) {
          b.y = 0;
          squash();
          setLanded(true);
          if (b.vy < -S * 9) {
            b.vy *= -0.38;
            b.vx *= 0.6;
          } else {
            b.vy = b.vx = 0;
            b.think = now + 1400 + Math.random() * 1600;
            mode('idle');
          }
        }
      } else {
        b.tilt *= 1 - Math.min(1, dt * 10);
        if (b.to !== null) {
          const d = b.to - b.x,
            v = S * 0.85 * dt;
          if (Math.abs(d) <= v) {
            b.x = b.to;
            b.to = null;
            mode('idle');
            el.style.setProperty('--turn', '0px');
            b.think = now + 1200 + Math.random() * 2600;
          } else {
            b.x += Math.sign(d) * v;
            mode('walk');
            el.style.setProperty('--turn', `${Math.sign(d) * 7}px`);
          }
        } else if (now > b.think) {
          const r = Math.random(),
            [lo, hi] = W > 700 ? cfg.current.range : [0, 1];
          const out = b.x < lo * (W - S) - 1 || b.x > hi * (W - S) + 1;
          if (out || r < 0.55) b.to = clampX((lo + Math.random() * (hi - lo)) * (W - S));
          else if (r < 0.85) jump(5 + Math.random() * 2.4);
          else {
            mode('wave');
            b.think = now + 1700;
          }
          if (b.mode === 'idle') b.think = now + 1500;
        }
      }
      if (b.happy && now > b.happy) {
        b.happy = 0;
        delete el.dataset.happy;
      }
      draw();
      raf = on ? requestAnimationFrame(tick) : 0;
    };
    const look = (e) => {
      if (!on) return;
      const r = btn.getBoundingClientRect(),
        c = (v) => Math.max(-1, Math.min(1, v));
      el.style.setProperty('--lx', `${c((e.clientX - r.left - r.width / 2) / 260) * 8}px`);
      el.style.setProperty('--ly', `${c((e.clientY - r.top - r.height / 3) / 260) * 5}px`);
    };
    const place = () => {
      size();
      if (still) {
        b.x = clampX(cfg.current.home * (W - S));
        b.y = 0;
        draw();
      } else if (b.mode !== 'wait' && b.mode !== 'held') b.x = clampX(b.x);
    };
    const down = (e) => {
      e.stopPropagation();
      if (still || e.button) return;
      size();
      grab = { id: e.pointerId, dx: e.clientX - b.x, dy: e.clientY + b.y, x0: e.clientX, y0: e.clientY, moved: false, t: e.timeStamp };
      btn.setPointerCapture(e.pointerId);
    };
    const move = (e) => {
      if (!grab || grab.id !== e.pointerId) return;
      if (!grab.moved && Math.hypot(e.clientX - grab.x0, e.clientY - grab.y0) < 6) return;
      if (!grab.moved) {
        grab.moved = true;
        b.vx = b.vy = 0;
        b.to = null;
        mode('held');
        play.current?.();
      }
      const x = clampX(e.clientX - grab.dx),
        y = Math.max(0, Math.min(H - S * 0.9, grab.dy - e.clientY)),
        dt = Math.max(4, e.timeStamp - grab.t) / 1000;
      b.vx = b.vx * 0.6 + ((x - b.x) / dt) * 0.4;
      b.vy = b.vy * 0.6 + ((y - b.y) / dt) * 0.4;
      b.x = x;
      b.y = y;
      grab.t = e.timeStamp;
    };
    const up = (e) => {
      e.stopPropagation();
      if (!grab) return;
      const g = grab;
      grab = null;
      if (g.moved) {
        const old = e.timeStamp - g.t > 90,
          cap = S * 14,
          c = (v) => (old ? 0 : Math.max(-cap, Math.min(cap, v)));
        b.vx = c(b.vx);
        b.vy = c(b.vy);
        mode('air');
        btn.addEventListener(
          'click',
          (ev) => {
            ev.stopImmediatePropagation();
            ev.preventDefault();
          },
          { capture: true, once: true },
        );
        setTimeout(() => btn.click(), 0); // spends the guard above if the browser sent no click after the drag
      }
    };
    api.current = {
      poke() {
        if (still) return;
        b.to = null;
        b.happy = performance.now() + 1300;
        el.dataset.happy = '';
        if (b.y < 2) jump(7.4);
      },
      step(d) {
        if (still) return;
        size();
        b.to = clampX(b.x + d * S * 1.4);
      },
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(zone);
    const io = new IntersectionObserver(
      ([e]) => {
        on = e.isIntersecting && !still;
        if (still && e.isIntersecting) setLanded(true);
        if (on && !raf) {
          last = performance.now();
          size();
          raf = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 },
    );
    io.observe(zone);
    addEventListener('pointermove', look, { passive: true });
    btn.addEventListener('pointerdown', down);
    btn.addEventListener('pointermove', move);
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointercancel', up);
    return () => {
      on = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      removeEventListener('pointermove', look);
      btn.removeEventListener('pointerdown', down);
      btn.removeEventListener('pointermove', move);
      btn.removeEventListener('pointerup', up);
      btn.removeEventListener('pointercancel', up);
    };
  }, []);

  useEffect(() => {
    if (!landed) return;
    setOpen(true);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTyped(line.length);
      return;
    }
    setTyped(0);
    let i = 0,
      id = 0,
      hide = 0;
    const wait = window.setTimeout(
      () => {
        id = window.setInterval(() => {
          setTyped(++i);
          if (i >= line.length) {
            clearInterval(id);
            if (!chatty) hide = window.setTimeout(() => setOpen(false), 2600);
          }
        }, 36);
      },
      n ? 120 : 500,
    );
    return () => {
      clearTimeout(wait);
      clearTimeout(hide);
      clearInterval(id);
    };
  }, [landed, line, n, chatty]);

  return (
    <div ref={root} className="marv" data-mode="wait">
      {line && (
        <p ref={bubble} className={`say ${landed && open ? 'on' : ''}`}>
          <span className="sr">{line}</span>
          <span aria-hidden="true" dir="auto">
            {line.slice(0, typed)}
            <i>{line.slice(typed)}</i>
          </span>
        </p>
      )}
      <button
        type="button"
        onClick={() => {
          setN((v) => v + 1);
          api.current.poke();
          onPlay?.();
        }}
        onKeyDown={(e) => {
          const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
          if (d) {
            e.preventDefault();
            e.stopPropagation();
            api.current.step(d);
          }
        }}
        aria-label={tr(t('Marv, the Cyreax robot. Press to make it jump and talk, or drag it around.', 'Marv، روبوت Cyreax. اضغط يتنطط ويتكلم، أو امسكه وحرّكه.'))}
      >
        <svg viewBox="0 -8 140 158" aria-hidden="true">
          <ellipse className="p-shadow" cx="70" cy="145" rx="36" ry="4.5" />
          <g className="p-body">
            <rect className="p-leg l" x="40" y="124" width="26" height="19" rx="9" />
            <rect className="p-leg r" x="74" y="124" width="26" height="19" rx="9" />
            <rect className="p-arm l" x="24" y="92" width="17" height="36" rx="8.5" />
            <rect className="p-arm r" x="99" y="92" width="17" height="36" rx="8.5" />
            <rect className="p-torso" x="38" y="84" width="64" height="48" rx="21" />
            <path className="p-gloss" d="M45 106 Q45 92 57 91" />
            <mask id={mask} maskUnits="userSpaceOnUse" x="52" y="90" width="36" height="36">
              <image href="/brand/cyreax-x.webp" x="52" y="90" width="36" height="36" />
            </mask>
            <rect className="p-chest" x="52" y="90" width="36" height="36" mask={`url(#${mask})`} />
            <g className="p-head">
              <line className="p-stem" x1="70" y1="22" x2="70" y2="12" />
              <circle className="p-ant" cx="70" cy="7" r="7.5" />
              <rect className="p-ear" x="11" y="48" width="13" height="24" rx="6.5" />
              <rect className="p-ear" x="116" y="48" width="13" height="24" rx="6.5" />
              <rect className="p-skull" x="22" y="22" width="96" height="70" rx="33" />
              <path className="p-gloss" d="M28 55 Q28 30 52 28" />
              <rect className="p-visor" x="32" y="34" width="76" height="46" rx="22" />
              <path className="p-gloss in" d="M38 53 Q39 41 51 40" />
              <g className="p-face">
                <g className="p-eyes">
                  <rect x="48" y="45" width="12.5" height="19" rx="6.2" />
                  <rect x="79.5" y="45" width="12.5" height="19" rx="6.2" />
                </g>
                <path className="p-joy" d="M46 54 Q54 63 62 54 M78 54 Q86 63 94 54" />
                <path className="p-mouth" d="M62 70 Q70 76 78 70" />
                <circle className="p-o" cx="70" cy="71" r="4.2" />
              </g>
            </g>
          </g>
        </svg>
      </button>
    </div>
  );
}
