import { leaders as L } from '../content.js';

// CTO / CISO messaging and the Trust Centre summary.
export default function Leaders() {
  return (
    <section id="leaders" className="hm nx-sec nx-white">
      <div className="nx-wrap nx-split">
        <div className="nx-col">
          <span className="nx-label">{L.label}</span>
          <h2 className="hs-h2 nx-h2 nx-left">{L.title}</h2>
          <p className="nx-lead nx-left">{L.body}</p>
          <ol className="nx-questions">
            {L.questions.map((q, i) => (
              <li key={q}><span className="nx-num">{i + 1}</span><span>{q}</span></li>
            ))}
          </ol>
          <a className="cta cta-blue nx-cta" href={L.cta.href}>{L.cta.label}</a>
        </div>
        <div className="nx-col">
          <div className="nx-trust">
            <span className="nx-mono">Trust Centre</span>
            <h3>{L.trust.title}</h3>
            <div className="nx-trust-grid">
              {L.trust.controls.map((c) => (
                <div key={c.title} className="nx-control">
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><path d="m8.5 12 2.5 2.5 4.5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  <div><b>{c.title}</b><span>{c.text}</span></div>
                </div>
              ))}
            </div>
            <p className="nx-note">{L.trust.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
