import { evidence as E } from '../content.js';

// Confidence model: Confirmed, Likely, Heuristic, AI lead.
export default function Evidence() {
  return (
    <section id="evidence" className="hm nx-sec nx-light">
      <div className="nx-head">
        <span className="nx-label">{E.label}</span>
        <h2 className="hs-h2 nx-h2">{E.title}</h2>
        <p className="nx-lead">{E.body}</p>
      </div>
      <div className="nx-wrap nx-grid4">
        {E.levels.map((l) => (
          <article key={l.name} className={'nx-card nx-level nx-tone-' + l.tone}>
            <div className="nx-level-top">
              <span className="nx-dot" aria-hidden="true" />
              <span className="nx-mono">{l.tag}</span>
            </div>
            <h3>{l.name}</h3>
            <p>{l.text}</p>
            <div className={'nx-weight' + (l.tone === 'grey' ? ' nx-weight-zero' : '')}>{l.weight}</div>
          </article>
        ))}
      </div>
      <p className="nx-wrap nx-quote">{E.footnote}</p>
    </section>
  );
}
