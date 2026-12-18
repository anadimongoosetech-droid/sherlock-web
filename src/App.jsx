import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Discovery from './components/Discovery.jsx';
import Context from './components/Context.jsx';
import Evidence from './components/Evidence.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Research from './components/Research.jsx';
import PostQuantum from './components/PostQuantum.jsx';
import Leaders from './components/Leaders.jsx';
import Regulations, { RegHero } from './components/Regulations.jsx';
import Pricing from './components/Pricing.jsx';
import Faq from './components/Faq.jsx';
import Footer from './components/Footer.jsx';
import useSiteEffects from './hooks/useSiteEffects.js';

// The site has two views: the home page and the Regulations page.
// Links to "#regulations" switch views; every other "#id" link scrolls.
export default function App() {
  const [regMode, setRegMode] = useState(() => window.location.hash === '#regulations');
  useSiteEffects();

  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href').slice(1);
      if (id === 'regulations') {
        e.preventDefault();
        setRegMode(true);
        window.history.replaceState(null, '', '#regulations');
        window.scrollTo(0, 0);
        return;
      }
      const target = id && document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      if (id !== 'contact' && document.getElementById('hs-root').classList.contains('reg-mode')) {
        setRegMode(false);
        window.history.replaceState(null, '', '#' + id);
        window.scrollTo(0, 0);
        if (id === 'overview') return;
        requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
        return;
      }
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <div id="hs-root" className={regMode ? 'reg-mode' : undefined} style={{ background: '#1d6a91', fontFamily: 'Inter, system-ui, sans-serif', color: '#ffffff' }}>
      <div id="hs-hero" className="hero" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '28px 32px 96px', background: 'linear-gradient(180deg, #2b7da6 0%, #1d6a91 100%)' }}>
        <Header regMode={regMode} />
        <RegHero />
        <Hero />
      </div>
      <Discovery />
      <Context />
      <Evidence />
      <HowItWorks />
      <Research />
      <PostQuantum />
      <Leaders />
      <Regulations />
      <Pricing />
      <Faq />
      <Footer />
    </div>
  );
}
