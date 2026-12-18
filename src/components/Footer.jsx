import { useState } from 'react';
import { brand, closing, footer } from '../content.js';

function ContactForm() {
  const F = closing.form;
  const [state, setState] = useState('idle'); // idle | sending | ok | error
  const [interest, setInterest] = useState(F.interests[0]);

  async function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    data.interest = interest;
    setState('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState('ok');
      e.target.reset();
    } catch {
      setState('error');
    }
  }

  if (state === 'ok') return <div className="nx-form nx-form-done" role="status">{F.success}</div>;

  return (
    <form className="nx-form" onSubmit={submit}>
      <h3>{F.title}</h3>
      <p className="nx-form-note">{F.note}</p>
      <div className="nx-pills" role="group" aria-label="Topic">
        {F.interests.map((x) => (
          <button key={x} type="button" className={'nx-pill' + (interest === x ? ' on' : '')} aria-pressed={interest === x} onClick={() => setInterest(x)}>{x}</button>
        ))}
      </div>
      <div className="nx-row2">
        <label><span>{F.fields.name}</span><input name="name" required autoComplete="name" /></label>
        <label><span>{F.fields.email}</span><input name="email" type="email" required autoComplete="email" /></label>
      </div>
      <label><span>{F.fields.company}</span><input name="company" autoComplete="organization" /></label>
      <label><span>{F.fields.message}</span><textarea name="message" rows={3} /></label>
      {/* Honeypot field: hidden from people, filled by bots. */}
      <input name="website" tabIndex={-1} autoComplete="off" className="nx-hp" aria-hidden="true" />
      <button type="submit" className="nx-submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : F.submit}</button>
      {state === 'error' && <p className="nx-form-err" role="alert">{F.error}</p>}
    </form>
  );
}

export default function Footer() {
  return (
    <footer id="contact" style={{ boxSizing: 'border-box', padding: '96px 32px 36px', background: '#0a2f48', color: '#e3f1fa' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
        <div className="nx-closing">
          <div>
            <h2 className="hs-h2">{closing.title}</h2>
            <p>{closing.body}</p>
            <a className="cta" href={closing.primary.href} style={{ display: 'inline-block', marginTop: '8px', padding: '15px 28px', borderRadius: '999px', background: '#e9f5fc', color: '#0c3552', fontSize: '16px', fontWeight: 600 }}>{closing.primary.label}</a>
          </div>
          <ContactForm />
        </div>

        <div className="ft-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '32px', flexWrap: 'wrap', marginTop: '80px' }}>
          <div style={{ maxWidth: '420px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '20px', fontWeight: 700, color: '#fff' }}>
              <img src="/assets/logo-white.png" alt="" style={{ width: '26px', height: 'auto' }} />
              <span>{brand.name}</span>
            </div>
            <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.6, color: '#b9d8ea' }}>{footer.line}</p>
          </div>
          <nav aria-label="Footer" style={{ display: 'flex', gap: '28px', flexWrap: 'wrap', fontSize: '15px', fontWeight: 500 }}>
            {footer.links.map((l) => (
              <a key={l.href} className="ft-a" href={l.href}>{l.label}</a>
            ))}
          </nav>
        </div>
        <div style={{ marginTop: '44px', paddingTop: '22px', borderTop: '1px solid rgba(190,225,245,0.18)', display: 'flex', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap', fontSize: '14px', color: '#8cb4cc' }}>
          <span>Built by <a className="ft-a" href={brand.builder.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>{brand.builder.label}</a></span>
          <span>© {brand.year} {brand.name} · {brand.version}</span>
        </div>
      </div>
    </footer>
  );
}
