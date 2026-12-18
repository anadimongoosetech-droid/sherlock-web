import { useState } from 'react';
import { regulationsPage as R } from '../content.js';
import RegulationsMap from './RegulationsMap.jsx';

const Y0 = 2025, YN = 2035;
const years = Array.from({ length: YN - Y0 + 1 }, (_, i) => Y0 + i);
const isNum = (v) => typeof v === 'number';
const status = (v) => {
  if (v === 'Now') return ['In progress', 'a'];
  if (v < R.now) return ['In force', 'a'];
  if (v === R.now) return ['This year', 'a'];
  return ['Upcoming', 'b'];
};
const nextMilestone = (r) => r.m.find((x) => isNum(x[0]) && x[0] > R.now);
const lastMilestone = (r) => {
  const d = r.m.filter((x) => isNum(x[0]));
  return d.length ? d[d.length - 1] : null;
};

export function RegHero() {
  return (
    <div id="rg-hero" className="rg-only" style={{ flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '14px', maxWidth: '760px', marginTop: '64px', paddingBottom: '36px' }}>
      <span style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: '#bfe3f6' }}>{R.eyebrow}</span>
      <h1 style={{ margin: 0, fontSize: '52px', lineHeight: 1.1, fontWeight: 700, letterSpacing: '-.02em', color: '#fff' }}>{R.title}</h1>
      <p style={{ margin: 0, fontSize: '18px', lineHeight: 1.6, color: '#dcedf7' }}>{R.lead}</p>
    </div>
  );
}

function Detail({ r }) {
  return (
    <div className="rg-card" id="rg-detail" aria-live="polite" style={{ padding: '26px 26px 18px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
        <span className="rg-code">{r.k}</span>
        <h3 style={{ margin: 0, fontSize: '24px', fontWeight: 700, letterSpacing: '-.01em', color: '#0f4262' }}>{r.n}</h3>
      </div>
      <div style={{ font: '500 13px "JetBrains Mono",monospace', color: '#4a7088', marginBottom: '6px' }}>{r.f}</div>
      <div className="nx-kind" style={{ marginBottom: '16px' }}>{r.type}</div>
      {r.m.map((x) => {
        const s = status(x[0]);
        return (
          <div className="rg-ms" key={String(x[0]) + x[1]}>
            <b>{String(x[0])}</b>
            <span className="t">{x[1]}</span>
            <span className={'rg-st ' + s[1]}>{s[0]}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function Regulations() {
  const [sel, setSel] = useState(R.regions[0].k);
  const cur = R.regions.find((r) => r.k === sel);
  return (
    <section id="regulations" className="rg-only" style={{ position: 'relative', marginTop: '-48px', boxSizing: 'border-box', padding: '72px 32px 112px', background: '#fff', borderRadius: '48px 48px 0 0', color: '#0f2a3d' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '40px' }}>
        <div className="rg-card rg-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', overflow: 'hidden' }}>
          {R.stats.map((s) => (
            <div className="rg-stat" key={s.label}><b>{s.value}</b><span>{s.label}</span></div>
          ))}
        </div>

        <div className="rg-grid">
          <div className="rg-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', padding: '18px 22px', borderBottom: '1px solid #d3e3ee' }}>
              <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 700, color: '#0f4262' }}>Jurisdictions on the map</h2>
              <span style={{ fontSize: '13.5px', color: '#3d6479' }}>Select a highlighted country or bloc</span>
            </div>
            <div id="rg-map" style={{ flex: 1, display: 'flex', alignItems: 'center', background: '#eaf3f9' }}>
              <RegulationsMap selected={sel} onSelect={setSel} />
            </div>
          </div>
          <Detail r={cur} />
        </div>

        <div className="rg-card" style={{ overflow: 'hidden' }}>
          <div style={{ padding: '18px 22px', borderBottom: '1px solid #d3e3ee' }}>
            <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 700, color: '#0f4262' }}>Frameworks and next milestones</h2>
          </div>
          <div className="rg-mxs">
            <table className="rg-tbl" id="rg-tbl" style={{ minWidth: '760px' }}>
              <thead>
                <tr><th>Jurisdiction</th><th>Framework</th><th>Next milestone</th><th>Final deadline</th></tr>
              </thead>
              <tbody>
                {R.regions.map((r) => {
                  const n = nextMilestone(r), l = lastMilestone(r);
                  return (
                    <tr key={r.k} data-k={r.k} className={r.k === sel ? 'rg-on' : undefined} onClick={() => setSel(r.k)}>
                      <td><button type="button"><span className="rg-code">{r.k}</span><span>{r.n}</span></button></td>
                      <td>{r.f}</td>
                      <td>{n ? <><span className="rg-yr">{n[0]}</span>{'  ' + n[1]}</> : 'No further dated milestone'}</td>
                      <td>{l ? <><span className="rg-yr">{l[0]}</span>{'  ' + l[1]}</> : '—'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rg-card" style={{ overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', padding: '18px 22px', borderBottom: '1px solid #d3e3ee' }}>
            <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 700, color: '#0f4262' }}>Deadline matrix, {Y0} to {YN}</h2>
            <span style={{ fontSize: '13.5px', color: '#3d6479' }}>
              <span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: '#17a258', marginRight: '6px' }} />
              Current year highlighted: {R.now}
            </span>
          </div>
          <div className="rg-mxs">
            <div id="rg-matrix" className="rg-mx" style={{ minWidth: '880px' }}>
              <div className="rg-h" />
              {years.map((y) => (
                <div key={y} className={'rg-h' + (y === R.now ? ' rg-now' : '')}>{y}</div>
              ))}
              {R.regions.map((r) => (
                <MatrixRow key={r.k} r={r} sel={sel} onSelect={setSel} />
              ))}
            </div>
          </div>
        </div>

        <div className="nx-fw">
          <div className="nx-fw-head">
            <h2>{R.frameworksTitle}</h2>
            <p>{R.frameworksLead}</p>
          </div>
          <div className="nx-fw-grid">
            {R.frameworks.map((f) => (
              <article className="rg-card nx-fw-card" key={f.name}>
                <div className="nx-kind">{f.kind}</div>
                <h3>{f.name}</h3>
                <p className="nx-fw-focus">{f.focus}</p>
                <dl>
                  <dt>Why it matters</dt><dd>{f.why}</dd>
                  <dt>Where Sherlock fits</dt><dd>{f.fit}</dd>
                </dl>
                {f.url && <a className="nx-link" href={f.url} target="_blank" rel="noopener noreferrer">Official reference ↗</a>}
              </article>
            ))}
          </div>
          <p className="nx-disclaimer">{R.disclaimer}</p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px', flexWrap: 'wrap', padding: '30px 34px', borderRadius: '20px', background: '#0f4262', color: '#fff' }}>
          <div style={{ maxWidth: '620px' }}>
            <div style={{ fontSize: '22px', fontWeight: 700, letterSpacing: '-.01em' }}>{R.cta.title}</div>
            <p style={{ margin: '8px 0 0', fontSize: '16px', lineHeight: 1.55, color: '#cfe6f3' }}>{R.cta.text}</p>
          </div>
          <a href={R.cta.href} style={{ padding: '14px 26px', borderRadius: '999px', background: '#e9f5fc', color: '#0c3552', fontSize: '15px', fontWeight: 600 }}>{R.cta.label}</a>
        </div>
      </div>
    </section>
  );
}

function MatrixRow({ r, sel, onSelect }) {
  const hon = r.k === sel ? ' rg-hon' : '';
  return (
    <>
      <div className={'rg-r' + hon} data-k={r.k} onClick={() => onSelect(r.k)}>{r.k + '  ' + r.n}</div>
      {years.map((y) => {
        const hit = r.m.filter((x) => x[0] === y || (x[0] === 'Now' && y === R.now));
        const label = hit.map((x) => x[1]).join('; ');
        return (
          <div key={y} data-k={r.k} className={((y === R.now ? 'rg-now' : '') + hon).trim() || undefined}>
            {hit.length > 0 && (
              <button
                type="button"
                className={'rg-dot' + (hit.some((x) => x[0] === 'Now') ? ' g' : '')}
                title={label}
                aria-label={`${r.n} ${y}: ${label}`}
                onClick={() => onSelect(r.k)}
              />
            )}
          </div>
        );
      })}
    </>
  );
}
