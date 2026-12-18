import { brand, nav } from '../content.js';

export default function Header({ regMode }) {
  const active = (href) => (regMode ? href === '#regulations' : false);
  return (
    <header id="hs-head" className="top">
      <a className="logo" href="#overview" aria-label={`${brand.name} home`} style={{ justifySelf: 'start', display: 'flex', alignItems: 'center', gap: '10px', color: '#ffffff', fontSize: '20px', fontWeight: 700, letterSpacing: '-0.01em' }}>
        <img src="/assets/logo-white.png" alt="" style={{ width: '30px', height: 'auto' }} />
        <span style={{ whiteSpace: 'nowrap' }}>{brand.name}</span>
      </a>
      <nav aria-label="Main" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '4px', padding: '7px', background: '#0c3552', borderRadius: '40px', boxShadow: '0 6px 24px rgba(5, 30, 50, 0.28)' }}>
        {nav.links.map((l) => {
          const on = active(l.href);
          return (
            <a key={l.href} className="nav-link" href={l.href} aria-current={on ? 'page' : undefined} style={{ padding: '12px 20px', borderRadius: '999px', fontSize: '15px', fontWeight: on ? 600 : 500, color: on ? '#ffffff' : '#e3f1fa', background: on ? 'rgba(255,255,255,0.16)' : undefined }}>
              {l.label}
            </a>
          );
        })}
      </nav>
      <a className="cta cta-top" href={nav.cta.href} style={{ justifySelf: 'end', padding: '13px 24px', borderRadius: '999px', background: '#e9f5fc', color: '#0c3552', fontSize: '15px', fontWeight: 600 }}>
        {nav.cta.label}
      </a>
    </header>
  );
}
