import { useState } from 'react';
import { pricing as P } from '../content.js';

const tb = { appearance: 'none', border: 0, background: 'transparent', fontFamily: 'inherit', color: '#155c82', cursor: 'pointer', padding: '12px 24px', fontSize: '16px', fontWeight: 600 };
const tog = { display: 'inline-flex', border: '2px solid #155c82', borderRadius: '999px', overflow: 'hidden', background: '#fff' };

function price(plan, bill, cur) {
  if (cur === 'inr') return plan.inr;
  if (typeof plan.usd !== 'number') return plan.usd;
  const v = bill === 'y' ? plan.usd * (1 - P.yearlyDiscount) : plan.usd;
  return '$' + (v % 1 ? v.toFixed(2) : v.toFixed(0));
}

export default function Pricing() {
  const [bill, setBill] = useState('m');
  const [cur, setCur] = useState('usd');
  return (
    <section id="pricing" className="hm" style={{ position: 'relative', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '112px 32px 112px', background: '#e9f3f9', borderRadius: '48px 48px 0 0', marginTop: '-48px' }}>
      <div style={{ textAlign: 'center', maxWidth: '720px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', marginBottom: '44px' }}>
        <span style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#1d6a91' }}>{P.label}</span>
        <h2 className="hs-h2" style={{ margin: 0, fontSize: '44px', lineHeight: 1.12, fontWeight: 700, letterSpacing: '-0.02em', color: '#155c82' }}>{P.title}</h2>
        <p style={{ margin: 0, fontSize: '18px', lineHeight: 1.6, color: '#3d5a70' }}>{P.lead}</p>
      </div>
      <div style={{ width: '100%', maxWidth: '1240px' }}>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '24px' }}>
          <div className="pr-tog" role="group" aria-label="Billing period" style={tog}>
            {[['m', 'Monthly'], ['y', `Yearly, save ${Math.round(P.yearlyDiscount * 100)}%`]].map(([v, l]) => (
              <button key={v} type="button" className={'pr-tb' + (bill === v ? ' pr-on' : '')} aria-pressed={bill === v} style={tb} onClick={() => setBill(v)}>{l}</button>
            ))}
          </div>
          <div className="pr-tog" role="group" aria-label="Currency" style={tog}>
            {[['usd', 'USD'], ['inr', 'INR']].map(([v, l]) => (
              <button key={v} type="button" className={'pr-tb' + (cur === v ? ' pr-on' : '')} aria-pressed={cur === v} style={tb} onClick={() => setCur(v)}>{l}</button>
            ))}
          </div>
        </div>
        <div className="pr-grid">
          {P.plans.map((plan) => (
            <div key={plan.key} className={'pr-card' + (plan.hot ? ' pr-hot' : '')} style={{ boxSizing: 'border-box', padding: '28px 28px 32px', display: 'flex', flexDirection: 'column', background: plan.hot ? '#eef6fb' : '#ffffff' }}>
              {plan.hot ? (
                <div style={{ font: "600 12px 'JetBrains Mono',monospace", color: '#1d6a91', marginBottom: '6px', letterSpacing: '.02em' }}>{plan.hot}</div>
              ) : (
                <div style={{ height: '24px' }} />
              )}
              <h3 style={{ margin: '0 0 18px', fontSize: '22px', fontWeight: 700, color: '#0c3552' }}>{plan.name}</h3>
              <div className="pr-price" style={{ font: '800 46px/1.05 Manrope,sans-serif', color: '#0c3552', letterSpacing: '-0.02em' }}>{price(plan, bill, cur)}</div>
              <div className="pr-sub" style={{ margin: '6px 0 22px', fontSize: '15px', color: '#4d7a96' }}>{plan.sub[bill]}</div>
              <ul style={{ margin: '0 0 26px', padding: '0 0 0 20px', fontSize: '15.5px', lineHeight: 1.5, color: '#27475c', flex: 1 }}>
                {plan.features.map((f) => (
                  <li key={f} style={{ margin: '0 0 10px', paddingLeft: '2px' }}>{f}</li>
                ))}
              </ul>
              <a className="pr-btn" href="#contact" style={{ display: 'block', textAlign: 'center', padding: '14px 20px', borderRadius: '999px', fontSize: '16px', fontWeight: 600, background: plan.hot ? '#155c82' : 'transparent', color: plan.hot ? '#fff' : '#155c82', border: '2px solid #155c82' }}>{plan.cta}</a>
            </div>
          ))}
        </div>
        <p style={{ margin: '18px 4px 0', fontSize: '14px', color: '#4d7a96' }}>{P.footnote}</p>
      </div>
    </section>
  );
}
