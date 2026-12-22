'use client';
import { useState } from 'react';
import { usePrefs } from './Prefs';
import { Reach } from './Reach';
import { Envelope } from './rare/Envelope';
import { t } from '@/lib/content';

export function Contact() {
  const {
    tr,
    site: { links, contact },
  } = usePrefs();
  const wa = links.whatsapp.replace(/\D/g, '');
  const [way, setWay] = useState(wa ? 'wa' : 'mail');
  const [name, setName] = useState(''),
    [reply, setReply] = useState(''),
    [body, setBody] = useState('');
  const [state, setState] = useState('idle');
  const send = async (e) => {
    e.preventDefault();
    if (way === 'wa') {
      const text = [name && tr(t(`Hi Ziad, this is ${name}.`, `أهلًا زياد، معاك ${name}.`)), body].filter(Boolean).join('\n');
      window.open(`https://wa.me/${wa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      return;
    }
    const website = new FormData(e.currentTarget).get('website');
    setState('busy');
    const ok = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name, reply, body, website }) }).then(
      (r) => r.ok,
      () => false,
    );
    setState(ok ? 'sent' : 'bad');
    if (ok) setBody('');
  };
  const ready = body.trim().length > 2 && (way === 'wa' || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(reply.trim()));
  const sent = way === 'mail' && state === 'sent';
  return (
    <div className="contact-grid">
      <h2>{tr(contact.heading)}</h2>
      <div>
        <p>{tr(contact.text)}</p>
        <Reach />
      </div>
      <div className={`talk ${sent ? 'sent' : ''}`}>
        <Envelope state={way === 'mail' && state !== 'idle' ? state : ready ? 'ready' : 'idle'} to={reply.trim()} title={tr(t('Your message arrived.', 'رسالتك وصلت.'))} />
        <form onSubmit={send} inert={sent}>
          {wa && (
            <div className="tabs" role="group" aria-label={tr(t('How to send', 'تبعت إزاي'))}>
              <button type="button" aria-pressed={way === 'wa'} onClick={() => setWay('wa')}>
                <i className="wa" />
                {tr(t('WhatsApp', 'واتساب'))}
              </button>
              <button type="button" aria-pressed={way === 'mail'} onClick={() => setWay('mail')}>
                {tr(t('Message', 'رسالة'))}
              </button>
            </div>
          )}
          <label>
            {tr(t('Your name', 'اسمك'))}
            <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={120} dir="auto" />
          </label>
          {way === 'mail' && (
            <label>
              {tr(t('Email to reply to', 'إيميل أرد عليك فيه'))}
              <input type="email" required value={reply} onChange={(e) => setReply(e.target.value)} autoComplete="email" maxLength={200} dir="ltr" />
            </label>
          )}
          <label>
            {tr(t('What do you want to build?', 'عايز تبني إيه؟'))}
            <textarea
              required
              value={body}
              onChange={(e) => {
                setBody(e.target.value);
                if (state === 'bad') setState('idle');
              }}
              maxLength={way === 'wa' ? 1500 : 4000}
              dir="auto"
            />
          </label>
          <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button className="btn" disabled={state === 'busy'}>
            {way === 'wa' ? tr(t('Continue on WhatsApp', 'كمّل على واتساب')) : tr(t('Send message', 'ابعت الرسالة'))}
          </button>
        </form>
        <p role="status" hidden={way === 'wa' || state === 'idle'}>
          {state === 'sent'
            ? tr(t('Message sent. I will reply by email.', 'الرسالة وصلت. هرد عليك بالإيميل.'))
            : state === 'bad'
              ? tr(t('The message did not go through. Use the Gmail button instead.', 'الرسالة ما وصلتش. جرّب زرار Gmail.'))
              : ''}
        </p>
        {sent && (
          <button type="button" className="again" onClick={() => setState('idle')}>
            {tr(t('Write another', 'اكتب رسالة تانية'))}
          </button>
        )}
      </div>
    </div>
  );
}
