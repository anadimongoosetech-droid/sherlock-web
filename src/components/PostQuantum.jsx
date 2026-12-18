import { pqc as Q } from '../content.js';

export default function PostQuantum() {
  return (
    <section id="post-quantum" className="hm nx-sec nx-dark">
      <div className="nx-head">
        <span className="nx-label">{Q.label}</span>
        <h2 className="hs-h2 nx-h2">{Q.title}</h2>
      </div>

      <div className="nx-wrap nx-split">
        <div className="nx-col">
          {Q.body.map((p) => (
            <p key={p.slice(0, 24)} className="nx-lead nx-left">{p}</p>
          ))}
          <div className="nx-insight">
            <h3>{Q.insight.title}</h3>
            <p>{Q.insight.text}</p>
          </div>
          <div className="nx-std-grid">
            {Q.standards.map((s) => (
              <div key={s.code} className="nx-std">
                <div className="nx-mono">{s.code}</div>
                <b>{s.name}</b>
                <span>{s.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="nx-col">
          <div className="nx-panel">
            <h3>{Q.inventory.title}</h3>
            <table className="nx-inv">
              <tbody>
                {Q.inventory.rows.map(([k, v]) => (
                  <tr key={k}><th>{k}</th><td>{v}</td></tr>
                ))}
              </tbody>
            </table>
            <div className="nx-note">{Q.inventory.note}</div>
          </div>
          <div className="nx-status">
            <div>
              <div className="nx-chip nx-chip-live">Available today</div>
              <ul>{Q.status.available.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div>
              <div className="nx-chip nx-chip-road">Roadmap</div>
              <ul>{Q.status.roadmap.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
          <a className="cta nx-cta-light" href={Q.cta.href}>{Q.cta.label}</a>
        </div>
      </div>
    </section>
  );
}
