import * as C from '../content.js';

export default function Hero() {
  return (
    <>
    <main id="overview" className="hero-main hm" style={{marginTop: "20px"}}>
      <section style={{minWidth: "0", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "22px"}}>
        <span className="hs-eyebrow">
          {C.hero.eyebrow}
        </span>
        <h1 className="hs-h1" style={{margin: "0", fontSize: "52px", lineHeight: "1.08", fontWeight: "700", letterSpacing: "-0.02em"}}>
          {C.hero.title.map((line, i) => (
            <span key={line} className={i === C.hero.title.length - 1 ? 'hs-h1-soft' : undefined}>
              {(i ? ' ' : '') + line}
            </span>
          ))}
        </h1>
        <p className="hs-lead" style={{margin: "0", fontSize: "19px", lineHeight: "1.6", color: "#e3f1fa", maxWidth: "520px"}}>
          {C.hero.lead}
        </p>
        <div style={{display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "8px"}}>
          <a className="cta" href={C.hero.primary.href} style={{padding: "15px 28px", borderRadius: "999px", background: "#e9f5fc", color: "#0c3552", fontSize: "16px", fontWeight: "600"}}>
            {C.hero.primary.label}
          </a>
          <a className="ghost" href={C.hero.secondary.href} style={{padding: "13px 26px", borderRadius: "999px", border: "2px solid rgba(255,255,255,0.6)", color: "#ffffff", fontSize: "16px", fontWeight: "600"}}>
            {C.hero.secondary.label}
          </a>
        </div>
      </section>
      <div id="hs-right" className="hero-right">
        <div className="hero-frame" role="img" aria-label="A Sherlock agent sweeps a lens over code and flags three weak spots: RSA-1024, MD5 and a static IV">
          <div style={{position: "absolute", left: "0", top: "0", width: "720px", height: "690px", background: "#ffffff", borderRadius: "20px", overflow: "hidden", transformOrigin: "0 0", transform: "scale(var(--hs-s, 0.8))", boxShadow: "0 28px 70px rgba(5, 30, 50, 0.38), 0 4px 14px rgba(5, 30, 50, 0.2)"}}>
            <div style={{position: "absolute", left: "0", top: "150px", width: "720px", height: "540px", overflow: "hidden", borderRadius: "20px", backgroundColor: "#ffffff", backgroundImage: "linear-gradient(rgba(1,18,63,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(1,18,63,.06) 1px, transparent 1px)", backgroundSize: "48px 48px", fontFamily: "Inter, system-ui, sans-serif", color: "#01123f"}}>
              <div style={{position: "absolute", left: "28px", top: "50px", width: "470px", height: "440px", boxSizing: "border-box", borderRadius: "18px", background: "#01123f", padding: "16px 0", overflow: "hidden"}}>
                <div style={{display: "flex", gap: "6px", padding: "0 18px 10px"}}>
                  <span style={{width: "10px", height: "10px", borderRadius: "50%", background: "#2b3660"}} />
                  <span style={{width: "10px", height: "10px", borderRadius: "50%", background: "#2b3660"}} />
                  <span style={{width: "10px", height: "10px", borderRadius: "50%", background: "#2b3660"}} />
                  <span style={{marginLeft: "10px", font: "500 12px 'JetBrains Mono', monospace", color: "#a9b3d1"}}>
                    auth/token.service.ts
                  </span>
                </div>
                <div className="h1" style={{position: "absolute", left: "0", right: "0", top: "119px", height: "26px", background: "rgba(229,72,77,.28)"}} />
                <div className="h2" style={{position: "absolute", left: "0", right: "0", top: "249px", height: "26px", background: "rgba(232,163,58,.25)"}} />
                <div className="h3" style={{position: "absolute", left: "0", right: "0", top: "353px", height: "26px", background: "rgba(229,72,77,.28)"}} />
                <div style={{position: "relative", font: "400 13px/26px 'JetBrains Mono', monospace", color: "#c9d3ea", whiteSpace: "pre", paddingLeft: "18px"}}>
                  {"\n"}
                  <div>
                    <span style={{color: "#6b9bff"}}>
                      {"import"}
                    </span>
                    {" crypto "}
                    <span style={{color: "#6b9bff"}}>
                      {"from"}
                    </span>
                    {" \"node:crypto\";"}
                  </div>
                  {"\n"}
                  <div>
                    <span style={{color: "#6b9bff"}}>
                      {"export function"}
                    </span>
                    {" signToken(user) {"}
                  </div>
                  {"\n"}
                  <div>
                    {"  "}
                    <span style={{color: "#6b9bff"}}>
                      {"const"}
                    </span>
                    {" key = generateKeyPair(\"rsa\","}
                  </div>
                  {"\n"}
                  <div>
                    {"    { modulusLength: "}
                    <span style={{color: "#ff8f93"}}>
                      {"1024"}
                    </span>
                    {" });"}
                  </div>
                  {"\n"}
                  <div>
                    {"  "}
                    <span style={{color: "#6b9bff"}}>
                      {"return"}
                    </span>
                    {" jwt.sign(user, key.privateKey);"}
                  </div>
                  {"\n"}
                  <div>
                    {"}"}
                  </div>
                  {"\n"}
                  <div>
                    {" "}
                  </div>
                  {"\n"}
                  <div>
                    <span style={{color: "#6b9bff"}}>
                      {"export function"}
                    </span>
                    {" cacheKey(id) {"}
                  </div>
                  {"\n"}
                  <div>
                    {"  "}
                    <span style={{color: "#6b9bff"}}>
                      {"return"}
                    </span>
                    {" crypto.createHash("}
                    <span style={{color: "#f5c47a"}}>
                      {"\"md5\""}
                    </span>
                    {")"}
                  </div>
                  {"\n"}
                  <div>
                    {"    .update(id).digest(\"hex\");"}
                  </div>
                  {"\n"}
                  <div>
                    {"}"}
                  </div>
                  {"\n"}
                  <div>
                    {" "}
                  </div>
                  {"\n"}
                  <div>
                    <span style={{color: "#6b9bff"}}>
                      {"const"}
                    </span>
                    {" iv = Buffer.alloc("}
                    <span style={{color: "#ff8f93"}}>
                      {"16, 0"}
                    </span>
                    {");"}
                  </div>
                  {"\n"}
                  <div>
                    {"createCipheriv(\"aes-128-cbc\", k, iv);"}
                  </div>
                  {"\n"}
                </div>
              </div>
              <div className="ln" style={{position: "absolute", left: "0", top: "0", width: "120px", height: "120px"}}>
                <div style={{position: "absolute", inset: "0", borderRadius: "50%", border: "3px solid #6b9bff", boxShadow: "0 0 34px rgba(107,155,255,.55), inset 0 0 24px rgba(107,155,255,.35)", background: "rgba(107,155,255,.14)"}} />
                <div className="m2" style={{position: "absolute", inset: "0", borderRadius: "50%", border: "3px solid #ff6b70", boxShadow: "0 0 38px rgba(229,72,77,.7), inset 0 0 26px rgba(229,72,77,.45)", background: "rgba(229,72,77,.16)"}} />
              </div>
              <div className="g1" style={{position: "absolute", left: "520px", top: "150px", width: "180px", height: "74px", boxSizing: "border-box", border: "3px solid #e5484d", borderRadius: "14px", opacity: "0"}} />
              <div className="t1" style={{position: "absolute", left: "520px", top: "150px", width: "180px", boxSizing: "border-box", border: "2px solid #e5484d", borderRadius: "12px", background: "#ffffff", padding: "10px 12px"}}>
                <div style={{font: "800 15px Manrope, sans-serif", color: "#b4232a"}}>
                  RSA-1024
                </div>
                <div style={{fontSize: "12px", lineHeight: "1.4", color: "#4a5578"}}>
                  Reachable from POST /login. Critical.
                </div>
              </div>
              <div className="g2" style={{position: "absolute", left: "520px", top: "282px", width: "180px", height: "74px", boxSizing: "border-box", border: "3px solid #e8a33a", borderRadius: "14px", opacity: "0"}} />
              <div className="t2" style={{position: "absolute", left: "520px", top: "282px", width: "180px", boxSizing: "border-box", border: "2px solid #e8a33a", borderRadius: "12px", background: "#ffffff", padding: "10px 12px"}}>
                <div style={{font: "800 15px Manrope, sans-serif", color: "#8a5a10"}}>
                  MD5
                </div>
                <div style={{fontSize: "12px", lineHeight: "1.4", color: "#4a5578"}}>
                  Cache key only, not security. Low.
                </div>
              </div>
              <div className="g3" style={{position: "absolute", left: "520px", top: "386px", width: "180px", height: "74px", boxSizing: "border-box", border: "3px solid #e5484d", borderRadius: "14px", opacity: "0"}} />
              <div className="t3" style={{position: "absolute", left: "520px", top: "386px", width: "180px", boxSizing: "border-box", border: "2px solid #e5484d", borderRadius: "12px", background: "#ffffff", padding: "10px 12px"}}>
                <div style={{font: "800 15px Manrope, sans-serif", color: "#b4232a"}}>
                  Static IV
                </div>
                <div style={{fontSize: "12px", lineHeight: "1.4", color: "#4a5578"}}>
                  AES-CBC with a zero IV on session data. High.
                </div>
              </div>
            </div>
            <div style={{position: "absolute", left: "0", top: "150px", width: "720px", height: "540px", boxSizing: "border-box", border: "1.5px solid #01123f", borderRadius: "20px", pointerEvents: "none"}} />
            <div className="mx" style={{position: "absolute", left: "0", top: "0", width: "136px", height: "150px"}}>
              <div className="bh" style={{position: "absolute", left: "66px", top: "95px", width: "100px", height: "177px", clipPath: "polygon(46% 0, 54% 0, 100% 100%, 0 100%)", background: "linear-gradient(rgba(107,155,255,.55), rgba(107,155,255,.12))"}}>
                <div className="m2" style={{position: "absolute", inset: "0", background: "linear-gradient(rgba(255,107,112,.7), rgba(229,72,77,.18))"}} />
              </div>
              <div style={{position: "absolute", left: "18px", top: "144px", width: "100px", height: "12px", borderRadius: "50%", background: "rgba(1,18,63,.18)", filter: "blur(3px)"}} />
              <img src="/assets/sherlock-base.webp" alt="" style={{position: "absolute", left: "0px", top: "21px", width: "136px", height: "138px"}} />
              <img className="m2" src="/assets/sherlock-red.webp" alt="" style={{position: "absolute", left: "0px", top: "21px", width: "136px", height: "138px"}} />
            </div>
            <div style={{position: "absolute", left: "420px", top: "40px", width: "290px", height: "80px", boxSizing: "border-box", border: "1.5px solid #01123f", borderRadius: "14px", background: "#ffffff", fontFamily: "Inter, system-ui, sans-serif", color: "#01123f"}}>
              <div style={{position: "absolute", left: "-6px", top: "26px", width: "10px", height: "10px", background: "#ffffff", borderRight: "1.5px solid #01123f", borderTop: "1.5px solid #01123f", transform: "rotate(225deg)"}} />
              <div className="q0" style={{opacity: "0", position: "absolute", left: "14px", right: "14px", top: "12px", font: "700 14px/1.35 Manrope, sans-serif", color: "#01123f"}}>
                Scanning auth/token.service.ts
              </div>
              <div className="q1" style={{opacity: "0", position: "absolute", left: "14px", right: "14px", top: "12px", font: "700 14px/1.35 Manrope, sans-serif", color: "#b4232a"}}>
                RSA-1024, reachable from /login
              </div>
              <div className="q2" style={{opacity: "0", position: "absolute", left: "14px", right: "14px", top: "12px", font: "700 14px/1.35 Manrope, sans-serif", color: "#01123f"}}>
                MD5 here is only a cache key
              </div>
              <div className="q3" style={{position: "absolute", left: "14px", right: "14px", top: "12px", font: "700 14px/1.35 Manrope, sans-serif", color: "#b4232a"}}>
                Static IV on session data
              </div>
              <div style={{position: "absolute", left: "12px", bottom: "10px", display: "flex", alignItems: "center", gap: "7px", height: "26px", padding: "0 11px", borderRadius: "999px", background: "#01123f", color: "#ffffff", font: "600 12px Inter, system-ui, sans-serif", whiteSpace: "nowrap"}}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#6b9bff" strokeWidth="2.8" strokeLinecap="round" aria-hidden="true">
                  <rect x="5" y="11" width="14" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
                <span>
                  <b style={{fontWeight: "800"}}>
                    Read-only
                  </b>
                  {" · never edits your code"}
                </span>
                <span className="rod" style={{width: "7px", height: "7px", borderRadius: "50%", background: "#3ddc84"}} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
    </>
  );
}
