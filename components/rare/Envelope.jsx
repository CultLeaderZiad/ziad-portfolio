/* Adapted from "Waitlist envelope" by Rare UI, https://rareui.com. Copyright (c) 2026 Swami Malode. See ./LICENSE */
const FLAP = 'M0 0H240Q189.6 45 128 81Q120 87 112 81Q50.4 45 0 0Z';
const LINING = 'M9 87H231Q231 76.5 226 73Q189.6 42 128 6Q120 0 112 6Q50.4 42 14 73Q9 76.5 9 87Z';

/** Paper envelope that waits behind the form, then opens on a letter addressed to the sender. Decorative: the form announces the result. */
export function Envelope({ state, to, title }) {
  return (
    <div className="env" data-state={state} aria-hidden="true">
      <div className="env-in">
        <div className="env-back" />
        <div className="env-flap">
          <svg viewBox="0 0 240 87">
            <path d={FLAP} fill="url(#env-f)" />
            <defs>
              <linearGradient id="env-f" x2=".35" y2="1">
                <stop stopColor="#f0eeea" />
                <stop offset="1" stopColor="#dedcd6" />
              </linearGradient>
            </defs>
          </svg>
          <svg viewBox="0 0 240 87" className="lining">
            <path d={LINING} fill="#d0ccc4" />
          </svg>
        </div>
        <div className="env-card">
          <small dir="ltr">{to}</small>
          <b>{title}</b>
        </div>
        <svg className="env-front" viewBox="0 0 240 150">
          <defs>
            <linearGradient id="env-l" x2="1" y2=".4">
              <stop stopColor="#e6e4df" />
              <stop offset="1" stopColor="#d6d4ce" />
            </linearGradient>
            <linearGradient id="env-b" y1="1" y2="0" x2="0">
              <stop stopColor="#d9d7d1" />
              <stop offset="1" stopColor="#ebe9e4" />
            </linearGradient>
            <clipPath id="env-c">
              <rect width="240" height="150" rx="7" />
            </clipPath>
          </defs>
          <g clipPath="url(#env-c)">
            <path d="M0 0 120 82 0 150Z" fill="url(#env-l)" />
            <path d="M240 0 120 82 240 150Z" fill="#dddbd5" />
            <path className="fold" d="M-2 150 115 66Q120 63 125 66L242 150Z" fill="url(#env-b)" />
          </g>
        </svg>
      </div>
    </div>
  );
}
