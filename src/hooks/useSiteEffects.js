import { useEffect } from 'react';

// Layout scaling and the scroll / visibility driven animations.
// Ported from the original static site; it works on element ids, so the
// markup in the section components must keep those ids.
export default function useSiteEffects() {
  useEffect(() => {
    const cleanups = [];
    const on = (target, ev, fn, opts) => {
      target.addEventListener(ev, fn, opts);
      cleanups.push(() => target.removeEventListener(ev, fn, opts));
    };
    const zoomOf = () => parseFloat(document.getElementById('hs-root')?.style.zoom) || 1;

    // Scale the whole page with the window width so proportions hold at any zoom.
    const zroot = document.getElementById('hs-root');
    const zf = () => {
      const w = window.innerWidth;
      const z = w < 900 ? 1 : Math.max(0.7, Math.min(1.15, w / 1650));
      zroot.style.zoom = z.toFixed(4);
      zroot.style.setProperty('--z', z.toFixed(4));
    };
    zf();
    on(window, 'resize', zf);

    // Size each animation stage to the space it has.
    const fit = () => {
      const hero = document.getElementById('hs-hero');
      const head = document.getElementById('hs-head');
      const right = document.getElementById('hs-right');
      if (hero && head && right) {
        const h = hero.clientHeight - head.offsetHeight - 28 - 96 - 20;
        const s = Math.max(0.3, Math.min(right.clientWidth / 720, h / 690, 1));
        document.documentElement.style.setProperty('--hs-s', s.toFixed(4));
      }
      document.querySelectorAll('.s4-slot').forEach((el) => {
        el.style.setProperty(
          '--s4s',
          Math.max(0.45, Math.min(el.clientWidth / 960, (window.innerHeight / zoomOf() - 330) / 600, 1.2)).toFixed(4),
        );
      });
      const st5 = document.getElementById('s5-stage');
      if (st5) st5.style.setProperty('--s5s', Math.max(0.3, Math.min(st5.clientWidth / 720, 1)).toFixed(4));
      const st3 = document.getElementById('hs-stage3');
      if (st3) document.documentElement.style.setProperty('--hs-s3', Math.max(0.3, Math.min(st3.clientWidth / 720, 1)).toFixed(4));
      const left2 = document.getElementById('hs-left2');
      if (left2) document.documentElement.style.setProperty('--hs-s2', Math.max(0.3, Math.min(left2.clientWidth / 920, 1)).toFixed(4));
    };
    on(window, 'resize', fit);
    let ro = null;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(fit);
      ['hs-right', 'hs-left2', 'hs-stage3', 's4-stage', 's5-stage'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) ro.observe(el);
      });
      cleanups.push(() => ro.disconnect());
    }

    // Section 4: product demos advance with scroll (or on a timer when not scrollable).
    (() => {
      const st = document.getElementById('s4-stage');
      if (!st) return;
      const items = Array.from(st.querySelectorAll('.s4-item'));
      const tabs = Array.from(document.querySelectorAll('.s4-tab'));
      const DWELL = 10000, STEP = 520;
      const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let cur = 0, vis = false, hold = false, el = 0;
      const track = document.getElementById('s4-track'), pin = document.getElementById('s4-pin');
      const scrolly = () => window.innerHeight < 2200 && document.documentElement.scrollHeight > window.innerHeight + 60;
      const paint = (frac) => {
        items.forEach((it, k) => it.classList.toggle('on', k === cur && vis));
        if (!vis) items[cur].classList.add('on');
        tabs.forEach((t, k) => {
          t.classList.toggle('s4-act', k === cur);
          const f = t.querySelector('.s4-fill');
          if (!f) return;
          let w = 0;
          if (frac != null) w = k < cur ? 100 : k === cur ? Math.max(0, Math.min(100, (frac * items.length - cur) * 100)) : 0;
          else if (k === cur) w = (el / DWELL) * 100;
          f.style.width = w.toFixed(1) + '%';
        });
      };
      const go = (i, frac) => {
        const n = (i + items.length) % items.length;
        if (n !== cur) {
          cur = n;
          el = 0;
          items.forEach((it) => it.classList.remove('on'));
          void st.offsetWidth;
        }
        paint(frac);
      };
      const size = () => {
        if (!track || !pin || !scrolly()) {
          if (track) track.style.height = '';
          return;
        }
        track.style.height = pin.offsetHeight + STEP * (items.length - 1) + 'px';
      };
      const onScroll = () => {
        if (!track || !track.offsetParent || !scrolly()) return;
        const r = track.getBoundingClientRect();
        const range = r.height - pin.getBoundingClientRect().height;
        if (range <= 0) return;
        const frac = Math.max(0, Math.min(0.9999, (16 * zoomOf() - r.top) / range));
        go(Math.floor(frac * items.length), frac);
      };
      tabs.forEach((t, k) =>
        on(t, 'click', () => {
          if (track && track.offsetParent && scrolly() && track.offsetHeight > pin.offsetHeight) {
            const tr = track.getBoundingClientRect();
            const range = tr.height - pin.getBoundingClientRect().height;
            const top = tr.top + window.pageYOffset - 16 * zoomOf() + (range * (k + 0.5)) / items.length;
            window.scrollTo({ top, behavior: 'smooth' });
          } else go(k);
        }),
      );
      const wrap = document.getElementById('s4-wrap');
      if (wrap) {
        on(wrap, 'mouseenter', () => { hold = true; wrap.classList.add('s4-hold'); });
        on(wrap, 'mouseleave', () => { hold = false; wrap.classList.remove('s4-hold'); });
      }
      if (window.IntersectionObserver) {
        const io4 = new IntersectionObserver((es) => {
          es.forEach((e) => {
            const was = vis;
            vis = e.isIntersecting;
            if (vis && !was) {
              el = 0;
              items.forEach((it) => it.classList.remove('on'));
              void st.offsetWidth;
            }
            if (track && track.offsetParent && scrolly()) onScroll();
            else paint();
          });
        }, { threshold: 0.3 });
        io4.observe(st);
        cleanups.push(() => io4.disconnect());
      } else {
        vis = true;
        paint();
      }
      on(window, 'scroll', onScroll, { passive: true });
      on(window, 'resize', () => { size(); onScroll(); });
      const t0 = setTimeout(() => { size(); onScroll(); }, 300);
      const t4 = setInterval(() => {
        size();
        if (!vis || hold || still || scrolly()) return;
        el += 100;
        if (el >= DWELL) go(cur + 1);
        else paint();
      }, 100);
      cleanups.push(() => { clearTimeout(t0); clearInterval(t4); });
    })();

    // Start animations only while they are on screen.
    const watch = (id, cls) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (!window.IntersectionObserver) { el.classList.add(cls); return; }
      const io = new IntersectionObserver((es) => es.forEach((e) => el.classList.toggle(cls, e.isIntersecting)), { threshold: 0.3 });
      io.observe(el);
      cleanups.push(() => io.disconnect());
    };
    watch('s5-stage', 'on');
    watch('hs-frame3', 'runA');
    watch('hs-frame2', 'run');

    fit();
    // Start every animation together so the mascot, lens and beam stay in step.
    const sync = () => { try { document.getAnimations().forEach((a) => { a.startTime = 0; }); } catch (e) { /* older browsers */ } };
    sync();
    const t1 = setTimeout(sync, 400), t2 = setTimeout(sync, 1500);
    cleanups.push(() => { clearTimeout(t1); clearTimeout(t2); });

    return () => cleanups.forEach((fn) => fn());
  }, []);
}
