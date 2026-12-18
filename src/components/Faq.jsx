import { faq as F, glossary as G } from '../content.js';

export default function Faq() {
  return (
    <section id="faq" className="hm nx-sec nx-white nx-rounded">
      <div className="nx-wrap nx-split nx-split-even">
        <div className="nx-col">
          <span className="nx-label">{F.label}</span>
          <h2 className="hs-h2 nx-h2 nx-left">{F.title}</h2>
          <div className="nx-faq">
            {F.items.map((it, i) => (
              <details key={it.q} open={i === 0}>
                <summary>{it.q}</summary>
                <p>{it.a}</p>
              </details>
            ))}
          </div>
        </div>
        <div className="nx-col">
          <span className="nx-label">{G.label}</span>
          <h2 className="hs-h2 nx-h2 nx-left">{G.title}</h2>
          <dl className="nx-gloss">
            {G.terms.map((t) => (
              <div key={t.term}>
                <dt>{t.term}</dt>
                <dd>{t.def}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
