'use client';
import { useState } from 'react';
import { usePrefs } from './Prefs';
import { t } from '@/lib/content';

const rules = [
  {
    keys: ['price', 'how much', 'cost', 'بكام', 'سعر', 'السعر', 'كام'],
    kw: t('price', 'السعر'),
    dm: t('Thanks for asking. Here is the price list, and I can hold one for you today.', 'شكرًا لسؤالك. دي قايمة الأسعار، وأقدر أحجزلك واحدة النهارده.'),
  },
  { keys: ['link', 'guide', 'send', 'لينك', 'رابط', 'ابعت'], kw: t('link', 'لينك'), dm: t('Here is your link. Want me to remind you tomorrow?', 'اتفضل اللينك. تحب أفكّرك بكرة؟') },
  { keys: ['size', 'available', 'مقاس', 'متاح'], kw: t('size', 'مقاس'), dm: t('Which size do you wear? I will check the stock for you.', 'مقاسك كام؟ هشوفلك المتاح.') },
];

export function DmDemo() {
  const { tr, lang } = usePrefs();
  const [text, setText] = useState(null);
  const tries = [t('How much is this?', 'بكام ده؟'), t('Send me the link', 'ابعتلي اللينك'), t('Love this photo', 'الصورة تحفة')];
  const v = text ?? tr(tries[0]);
  const hit = rules.find((r) => r.keys.some((k) => v.toLowerCase().includes(k)));
  return (
    <div className="dm">
      <label htmlFor="dm-in">{tr(t('Write a comment on the post', 'اكتب كومنت على البوست'))}</label>
      <input id="dm-in" key={lang} dir="auto" value={v} onChange={(e) => setText(e.target.value)} maxLength={80} />
      <div className="tries">
        {tries.map((x) => (
          <button key={x.en} onClick={() => setText(tr(x))}>
            {tr(x)}
          </button>
        ))}
      </div>
      <div className="dm-out" aria-live="polite">
        {hit ? (
          <>
            <p className="rule">
              {tr(t('Keyword matched:', 'الكلمة المفتاحية:'))} <b>{tr(hit.kw)}</b>
            </p>
            <p className="bubble" key={hit.kw.en}>
              {tr(hit.dm)}
            </p>
          </>
        ) : (
          <p className="rule">{tr(t('No keyword matched. The comment waits in the inbox for a person.', 'مفيش كلمة مفتاحية. الكومنت بيستنى حد في الـ inbox.'))}</p>
        )}
      </div>
      <small>{tr(t('A small model of the rule engine. Nothing is sent.', 'نموذج صغير من محرك القواعد. مفيش حاجة بتتبعت.'))}</small>
    </div>
  );
}

const ads = [
  { n: t('Free delivery, plain photo', 'توصيل مجاني، صورة عادية'), d: 143 },
  { n: t('Customer review clip', 'فيديو رأي عميل'), d: 97 },
  { n: t('Before and after', 'قبل وبعد'), d: 61 },
  { n: t('Founder speaks to camera', 'المؤسس بيتكلم للكاميرا'), d: 34 },
  { n: t('Holiday sale banner', 'بانر عروض العيد'), d: 9 },
  { n: t('Meme post', 'بوست ميم'), d: 4 },
];
export function AdsDemo() {
  const { tr } = usePrefs();
  const [min, setMin] = useState(30);
  const left = ads.filter((a) => a.d >= min).length;
  return (
    <div className="ads">
      <label htmlFor="days">
        {tr(t('Running for at least', 'شغال من على الأقل'))} <output>{min}</output> {tr(t('days', 'يوم'))}
      </label>
      <input id="days" type="range" min={0} max={140} value={min} onChange={(e) => setMin(+e.target.value)} />
      <ol>
        {ads.map((a) => (
          <li key={a.d} className={a.d >= min ? '' : 'cut'}>
            <span>{tr(a.n)}</span>
            <i style={{ '--w': a.d / 143 }} />
            <b>{a.d}</b>
          </li>
        ))}
      </ol>
      <small>{tr(t(`${left} of ${ads.length} ads left. Sample data.`, `فاضل ${left} من ${ads.length} إعلانات. بيانات تجريبية.`))}</small>
    </div>
  );
}
