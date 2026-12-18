import * as C from '../content.js';

export default function HowItWorks() {
  return (
    <>
    <section id="section-4" className="hm" style={{position: "relative", marginTop: "-48px", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", padding: "112px 32px 112px", background: "#ffffff", borderRadius: "48px 48px 0 0"}}>
      <div style={{textAlign: "center", maxWidth: "720px", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", marginBottom: "72px"}}>
        <span style={{fontSize: "13px", fontWeight: "700", letterSpacing: "0.08em", textTransform: "uppercase", color: "#1d6a91"}}>
          {C.how.label}
        </span>
        <h2 className="hs-h2" style={{margin: "0", fontSize: "44px", lineHeight: "1.12", fontWeight: "700", letterSpacing: "-0.02em", color: "#155c82"}}>
          {C.how.title}
        </h2>
        <p style={{margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#3d5a70"}}>
          {C.how.body}
        </p>
      </div>
      <div id="s4-track" style={{position: "relative", width: "100%", display: "flex", justifyContent: "center"}}>
        <div id="s4-pin" style={{position: "sticky", top: "16px", width: "100%", alignSelf: "flex-start", paddingTop: "96px", boxSizing: "border-box"}}>
          <div id="s4-wrap" style={{width: "100%", maxWidth: "1100px", margin: "0 auto"}}>
            <div style={{position: "relative", width: "100%"}}>
              <div className="s4-mascot" aria-hidden="true" style={{position: "absolute", left: "18px", bottom: "calc(100% - 10px)", width: "112px", height: "114px", zIndex: "3", pointerEvents: "none"}}>
                <div style={{position: "absolute", left: "12px", bottom: "-4px", width: "88px", height: "10px", borderRadius: "50%", background: "rgba(12,53,82,0.22)", filter: "blur(3px)"}} />
                <img className="s4-bob" src="/assets/sherlock-base.webp" alt="" style={{position: "absolute", left: "0", top: "0", width: "112px", height: "114px"}} />
              </div>
              <div id="s4-stage" className="s4-slot">
                <div className="s4-item on" role="img" aria-label="In a chat, you type scan and the repository name, Sherlock runs 119 checks and hands back a PDF report">
                  <div className="s4-card" style={{position: "absolute", left: "0", top: "0", width: "960px", height: "600px", borderRadius: "18px", transformOrigin: "0 0", transform: "scale(var(--s4s, 0.6))", boxShadow: "0 30px 70px rgba(12,53,82,0.18), 0 4px 14px rgba(12,53,82,0.1)", overflow: "hidden", backgroundColor: "#ffffff", backgroundImage: "linear-gradient(rgba(1,18,63,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(1,18,63,.05) 1px, transparent 1px)", backgroundSize: "48px 48px", fontFamily: "Inter, system-ui, sans-serif", color: "#1c1b19"}}>
                    <div style={{position: "absolute", left: "24px", top: "24px", width: "912px", height: "552px", border: "1px solid #e6e3dc", borderRadius: "18px", overflow: "hidden", background: "#f7f6f3", boxShadow: "0 30px 60px -30px rgba(1,18,63,.35)"}}>
                      <div style={{position: "absolute", left: "0", top: "0", width: "220px", height: "552px", borderRight: "1px solid #e6e3dc", background: "#f7f6f3"}}>
                        <div style={{position: "absolute", left: "22px", top: "20px", display: "flex", alignItems: "center", gap: "9px", font: "700 18px Inter, sans-serif"}}>
                          <svg width="22" height="26" viewBox="0 0 22 26" aria-hidden="true">
                            <path d="M4 3h14c0 5-7 7-7 10s7 5 7 10H4c0-5 7-7 7-10S4 8 4 3z" fill="none" stroke="#1c1b19" strokeWidth="3.2" strokeLinejoin="round" />
                          </svg>
                          <span>
                            Sherlock
                          </span>
                        </div>
                        <div style={{position: "absolute", left: "12px", top: "66px", width: "196px", height: "36px", borderRadius: "10px", display: "flex", alignItems: "center", gap: "10px", padding: "0 12px", boxSizing: "border-box", fontSize: "14px", fontWeight: "400"}}>
                          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#6b6860" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 20h9" />
                            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
                          </svg>
                          <span>
                            New
                          </span>
                        </div>
                        <div style={{position: "absolute", left: "12px", top: "106px", width: "196px", height: "36px", borderRadius: "10px", display: "flex", alignItems: "center", gap: "10px", padding: "0 12px", boxSizing: "border-box", fontSize: "14px", fontWeight: "400"}}>
                          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#6b6860" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <rect x="2" y="5" width="20" height="14" rx="2" />
                            <path d="M2 10h20" />
                          </svg>
                          <span>
                            Buy credit
                          </span>
                        </div>
                        <div style={{position: "absolute", left: "12px", top: "146px", width: "196px", height: "36px", borderRadius: "10px", display: "flex", alignItems: "center", gap: "10px", padding: "0 12px", boxSizing: "border-box", fontSize: "14px", fontWeight: "400"}}>
                          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#6b6860" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M3 7V4h3M21 7V4h-3M3 17v3h3M21 17v3h-3" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                          <span>
                            What we check
                          </span>
                        </div>
                        <div style={{position: "absolute", left: "24px", top: "204px", font: "600 11px Inter, sans-serif", letterSpacing: ".06em", color: "#8a877f"}}>
                          RECENT
                        </div>
                        <div style={{position: "absolute", left: "12px", top: "226px", width: "196px", height: "36px", borderRadius: "10px", background: "#ecebe6", display: "flex", alignItems: "center", gap: "10px", padding: "0 12px", boxSizing: "border-box", fontSize: "14px", fontWeight: "600"}}>
                          <span>
                            Payments API
                          </span>
                        </div>
                        <div style={{position: "absolute", left: "12px", top: "264px", width: "196px", height: "36px", borderRadius: "10px", display: "flex", alignItems: "center", gap: "10px", padding: "0 12px", boxSizing: "border-box", fontSize: "14px", fontWeight: "400"}}>
                          <span>
                            Auth Service
                          </span>
                        </div>
                        <div style={{position: "absolute", left: "12px", top: "302px", width: "196px", height: "36px", borderRadius: "10px", display: "flex", alignItems: "center", gap: "10px", padding: "0 12px", boxSizing: "border-box", fontSize: "14px", fontWeight: "400"}}>
                          <span>
                            Mobile Backend
                          </span>
                        </div>
                        <div style={{position: "absolute", left: "12px", right: "12px", top: "478px", borderTop: "1px solid #e6e3dc"}} />
                        <div style={{position: "absolute", left: "18px", top: "494px", width: "38px", height: "38px", borderRadius: "50%", background: "#1c1b19", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", font: "700 13px Inter, sans-serif"}}>
                          DA
                        </div>
                        <div style={{position: "absolute", left: "66px", top: "494px", fontSize: "14px", fontWeight: "600"}}>
                          demo@acme.dev
                        </div>
                        <div className="E_cr0" style={{position: "absolute", left: "66px", top: "514px", fontSize: "13px", color: "#8a877f"}}>
                          20 credits
                        </div>
                        <div className="E_cr1" style={{opacity: "0", position: "absolute", left: "66px", top: "514px", fontSize: "13px", color: "#8a877f"}}>
                          {"19 credits "}
                          <span style={{color: "#b4232a"}}>
                            · 1 used
                          </span>
                        </div>
                      </div>
                      <div style={{position: "absolute", left: "220px", top: "0", width: "692px", height: "552px", background: "#f7f6f3"}}>
                        <div style={{position: "absolute", left: "0", top: "0", right: "0", height: "64px", borderBottom: "1px solid #ebe9e4", background: "#ffffff", display: "flex", alignItems: "center", gap: "12px", padding: "0 24px"}}>
                          <div style={{width: "36px", height: "36px", borderRadius: "9px", background: "#1c1b19", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", font: "700 15px Inter, sans-serif"}}>
                            P
                          </div>
                          <div>
                            <div style={{font: "600 16px Inter, sans-serif"}}>
                              Payments API
                            </div>
                            <div style={{position: "relative", height: "18px", fontSize: "12.5px", color: "#8a877f"}}>
                              <span className="E_rdy" style={{position: "absolute", left: "0", top: "0", whiteSpace: "nowrap"}}>
                                <span style={{color: "#2f9e5a"}}>
                                  ●
                                </span>
                                {" Ready"}
                              </span>
                              <span className="E_st1" style={{opacity: "0", position: "absolute", left: "0", top: "0", whiteSpace: "nowrap"}}>
                                <span style={{color: "#e8a33a"}}>
                                  ●
                                </span>
                                {" Scanning"}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div style={{position: "absolute", left: "24px", top: "82px", width: "520px", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "14px", background: "#ffffff", padding: "14px 18px", fontSize: "14px", lineHeight: "1.5"}}>
                          {"Done — project "}
                          <b>
                            Payments API
                          </b>
                          {" is ready with "}
                          <span style={{font: "500 12.5px 'JetBrains Mono', monospace", background: "#f1efea", padding: "1px 6px", borderRadius: "5px"}}>
                            acme/payments-api
                          </span>
                          {" connected."}
                        </div>
                        <div className="E_ub" style={{opacity: "0", position: "absolute", right: "24px", top: "166px", padding: "10px 18px", borderRadius: "14px", background: "#1c1b19", color: "#ffffff", font: "500 15px Inter, sans-serif"}}>
                          scan acme/payments-api
                        </div>
                        <div className="E_scn" style={{opacity: "0", position: "absolute", left: "24px", top: "224px", width: "440px", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "14px", background: "#ffffff", padding: "14px 18px", fontSize: "14px", lineHeight: "1.5"}}>
                          <div style={{fontSize: "12px", fontWeight: "600", color: "#8a877f"}}>
                            Sherlock
                          </div>
                          <div>
                            {"Scanning "}
                            <b>
                              acme/payments-api
                            </b>
                            {" · 119 checks"}
                          </div>
                          <div style={{height: "6px", borderRadius: "3px", background: "#ecebe6", margin: "10px 0 8px", overflow: "hidden"}}>
                            <div className="E_bar" style={{height: "6px", background: "#1c1b19"}} />
                          </div>
                          <div style={{position: "relative", height: "20px", fontSize: "13px", color: "#6b6860"}}>
                            <span className="E_ar0" style={{opacity: "0", position: "absolute", left: "0", top: "0"}}>
                              Checking Secrets…
                            </span>
                            <span className="E_ar1" style={{opacity: "0", position: "absolute", left: "0", top: "0"}}>
                              Checking Injection…
                            </span>
                            <span className="E_ar2" style={{opacity: "0", position: "absolute", left: "0", top: "0"}}>
                              Checking AI / LLM…
                            </span>
                            <span className="E_ar3" style={{opacity: "0", position: "absolute", left: "0", top: "0"}}>
                              Checking Auth…
                            </span>
                            <span className="E_ar4" style={{opacity: "0", position: "absolute", left: "0", top: "0"}}>
                              Checking Crypto…
                            </span>
                            <span className="E_ar5" style={{opacity: "0", position: "absolute", left: "0", top: "0"}}>
                              Checking Config…
                            </span>
                            <span className="E_ar6" style={{opacity: "0", position: "absolute", left: "0", top: "0"}}>
                              Checking Deps…
                            </span>
                          </div>
                        </div>
                        <div className="E_res" style={{position: "absolute", left: "24px", top: "224px", width: "470px", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "14px", background: "#ffffff", padding: "14px 18px", fontSize: "14px", lineHeight: "1.5"}}>
                          <div style={{fontSize: "12px", fontWeight: "600", color: "#8a877f"}}>
                            Sherlock
                          </div>
                          <div>
                            {"Scan complete for "}
                            <b>
                              acme/payments-api
                            </b>
                            .
                          </div>
                          <div className="E_b0" style={{marginTop: "4px"}}>
                            {"• "}
                            <b style={{color: "#b4232a"}}>
                              2 critical
                            </b>
                            {", "}
                            <b style={{color: "#a5521a"}}>
                              7 high
                            </b>
                            , 12 medium, 5 low
                          </div>
                          <div className="E_b1">
                            {"• Top issue: "}
                            <span style={{font: "500 12.5px 'JetBrains Mono', monospace", background: "#f1efea", padding: "1px 6px", borderRadius: "5px"}}>
                              hardcoded secret
                            </span>
                            {" in config/prod.js"}
                          </div>
                          <div className="E_b2">
                            • Full PDF report is ready to download.
                          </div>
                        </div>
                        <div className="E_pdf" style={{position: "absolute", left: "24px", top: "400px", display: "flex", alignItems: "center", gap: "16px"}}>
                          <div className="E_clk" style={{position: "relative", display: "flex", alignItems: "center", gap: "9px", height: "42px", padding: "0 16px", borderRadius: "10px", background: "#1c1b19", color: "#ffffff", font: "600 14px Inter, sans-serif"}}>
                            <div className="E_pg" style={{opacity: "0", position: "absolute", inset: "-5px", borderRadius: "14px", border: "2px solid #1c1b19"}} />
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" aria-hidden="true">
                              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                              <path d="M14 2v6h6M8 13h8M8 17h5" />
                            </svg>
                            payments-api-security-report.pdf
                          </div>
                          <span style={{fontSize: "13px", fontWeight: "600", color: "#8a877f"}}>
                            Repositories (1) — start another scan
                          </span>
                        </div>
                        <div className="E_dl" style={{opacity: "0", position: "absolute", left: "24px", top: "450px", fontSize: "13px", color: "#2f9e5a", fontWeight: "600"}}>
                          ✓ Downloaded · 29 findings, risk score 68 / 100
                        </div>
                        <div style={{position: "absolute", left: "24px", right: "24px", top: "478px", height: "52px", boxSizing: "border-box", border: "1px solid #e6e3dc", borderRadius: "14px", background: "#ffffff", display: "flex", alignItems: "center", padding: "0 8px 0 18px", fontSize: "15px"}}>
                          <div style={{position: "relative", flex: "1", height: "22px"}}>
                            <span className="E_ph" style={{position: "absolute", left: "0", top: "0", color: "#9d9a92"}}>
                              Message Sherlock…
                            </span>
                            <span style={{position: "absolute", left: "0", top: "0", display: "flex", alignItems: "center"}}>
                              <span className="E_ty" style={{display: "inline-block", width: "0", overflow: "hidden", whiteSpace: "nowrap"}}>
                                scan acme/payments-api
                              </span>
                              <span className="E_caret" style={{width: "1.5px", height: "18px", background: "#1c1b19", marginLeft: "1px"}} />
                            </span>
                          </div>
                          <div className="E_snd" style={{width: "36px", height: "36px", borderRadius: "10px", background: "#1c1b19", display: "flex", alignItems: "center", justifyContent: "center"}}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                              <path d="M12 19V5M5 12l7-7 7 7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                    <svg className="E_cur" width="22" height="26" viewBox="0 0 22 26" aria-hidden="true" style={{position: "absolute", left: "0", top: "0"}}>
                      <path d="M2 2l16 11-7 1.5 4 8-3 1.5-4-8L2 21z" fill="#1c1b19" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
                <div className="s4-item" role="img" aria-label="A security report builds itself: severity chart, area bars, risk score and trend">
                  <div className="s4-card" style={{position: "absolute", left: "0", top: "0", width: "960px", height: "600px", borderRadius: "18px", transformOrigin: "0 0", transform: "scale(var(--s4s, 0.6))", boxShadow: "0 30px 70px rgba(12,53,82,0.18), 0 4px 14px rgba(12,53,82,0.1)", overflow: "hidden", backgroundColor: "#ffffff", backgroundImage: "linear-gradient(rgba(1,18,63,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(1,18,63,.05) 1px, transparent 1px)", backgroundSize: "48px 48px", fontFamily: "Inter, system-ui, sans-serif", color: "#1c1b19"}}>
                    <div style={{position: "absolute", left: "24px", top: "24px", width: "912px", height: "552px", border: "1px solid #e6e3dc", borderRadius: "18px", overflow: "hidden", background: "#f7f6f3", boxShadow: "0 30px 60px -30px rgba(1,18,63,.35)"}}>
                      <div style={{position: "absolute", left: "32px", top: "24px", font: "700 22px Inter, sans-serif"}}>
                        Security report · acme/payments-api
                      </div>
                      <div style={{position: "absolute", left: "32px", top: "58px", fontSize: "14px", color: "#8a877f"}}>
                        Scan s1 · 119 checks run · sample data
                      </div>
                      <div className="F_rk" style={{position: "absolute", right: "32px", top: "24px", padding: "10px 16px", borderRadius: "12px", background: "#1c1b19", color: "#ffffff", font: "700 15px Inter, sans-serif"}}>
                        Risk score 68 / 100
                      </div>
                      <div style={{position: "absolute", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "16px", background: "#ffffff", left: "32px", top: "96px", width: "272px", height: "236px", padding: "18px"}}>
                        <div style={{font: "600 15px Inter, sans-serif"}}>
                          Findings by severity
                        </div>
                        <svg width="150" height="150" viewBox="0 0 150 150" aria-hidden="true" style={{position: "absolute", left: "12px", top: "62px"}}>
                          <circle className="F_d0" cx="75" cy="75" r="56" fill="none" stroke="#d9433b" strokeWidth="22" strokeDasharray="24.3 351.9" transform="rotate(-90.0 75 75)" />
                          <circle className="F_d1" cx="75" cy="75" r="56" fill="none" stroke="#e8823a" strokeWidth="22" strokeDasharray="84.9 351.9" transform="rotate(-65.2 75 75)" />
                          <circle className="F_d2" cx="75" cy="75" r="56" fill="none" stroke="#e7b53c" strokeWidth="22" strokeDasharray="145.6 351.9" transform="rotate(21.7 75 75)" />
                          <circle className="F_d3" cx="75" cy="75" r="56" fill="none" stroke="#4a7fd4" strokeWidth="22" strokeDasharray="60.7 351.9" transform="rotate(170.7 75 75)" />
                          <circle className="F_d4" cx="75" cy="75" r="56" fill="none" stroke="#a3a09a" strokeWidth="22" strokeDasharray="36.4 351.9" transform="rotate(232.8 75 75)" />
                        </svg>
                        <div className="F_tot" style={{position: "absolute", left: "12px", top: "62px", width: "150px", height: "150px", display: "flex", alignItems: "center", justifyContent: "center", font: "800 30px Inter, sans-serif"}}>
                          29
                        </div>
                        <div style={{position: "absolute", left: "172px", top: "72px", display: "flex", flexDirection: "column", gap: "9px"}}>
                          <div style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "14px"}}>
                            <span style={{width: "11px", height: "11px", borderRadius: "50%", background: "#d9433b"}} />
                            {"Critical "}
                            <b>
                              2
                            </b>
                          </div>
                          <div style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "14px"}}>
                            <span style={{width: "11px", height: "11px", borderRadius: "50%", background: "#e8823a"}} />
                            {"High "}
                            <b>
                              7
                            </b>
                          </div>
                          <div style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "14px"}}>
                            <span style={{width: "11px", height: "11px", borderRadius: "50%", background: "#e7b53c"}} />
                            {"Medium "}
                            <b>
                              12
                            </b>
                          </div>
                          <div style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "14px"}}>
                            <span style={{width: "11px", height: "11px", borderRadius: "50%", background: "#4a7fd4"}} />
                            {"Low "}
                            <b>
                              5
                            </b>
                          </div>
                          <div style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "14px"}}>
                            <span style={{width: "11px", height: "11px", borderRadius: "50%", background: "#a3a09a"}} />
                            {"Info "}
                            <b>
                              3
                            </b>
                          </div>
                        </div>
                      </div>
                      <div style={{position: "absolute", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "16px", background: "#ffffff", left: "320px", top: "96px", width: "272px", height: "236px", padding: "18px"}}>
                        <div style={{font: "600 15px Inter, sans-serif", marginBottom: "14px"}}>
                          Findings by area
                        </div>
                        <div style={{display: "flex", flexDirection: "column", gap: "6px"}}>
                          <div style={{display: "flex", alignItems: "center", gap: "10px", height: "18px", fontSize: "13.5px"}}>
                            <span style={{width: "66px", color: "#6b6860"}}>
                              Secrets
                            </span>
                            <span className="F_br0" style={{height: "12px", width: "130px", borderRadius: "3px", background: "#d9433b"}} />
                            <b style={{fontSize: "13px"}}>
                              6
                            </b>
                          </div>
                          <div style={{display: "flex", alignItems: "center", gap: "10px", height: "18px", fontSize: "13.5px"}}>
                            <span style={{width: "66px", color: "#6b6860"}}>
                              Injection
                            </span>
                            <span className="F_br1" style={{height: "12px", width: "108px", borderRadius: "3px", background: "#1c1b19"}} />
                            <b style={{fontSize: "13px"}}>
                              5
                            </b>
                          </div>
                          <div style={{display: "flex", alignItems: "center", gap: "10px", height: "18px", fontSize: "13.5px"}}>
                            <span style={{width: "66px", color: "#6b6860"}}>
                              AI / LLM
                            </span>
                            <span className="F_br2" style={{height: "12px", width: "87px", borderRadius: "3px", background: "#1c1b19"}} />
                            <b style={{fontSize: "13px"}}>
                              4
                            </b>
                          </div>
                          <div style={{display: "flex", alignItems: "center", gap: "10px", height: "18px", fontSize: "13.5px"}}>
                            <span style={{width: "66px", color: "#6b6860"}}>
                              Auth
                            </span>
                            <span className="F_br3" style={{height: "12px", width: "87px", borderRadius: "3px", background: "#1c1b19"}} />
                            <b style={{fontSize: "13px"}}>
                              4
                            </b>
                          </div>
                          <div style={{display: "flex", alignItems: "center", gap: "10px", height: "18px", fontSize: "13.5px"}}>
                            <span style={{width: "66px", color: "#6b6860"}}>
                              Crypto
                            </span>
                            <span className="F_br4" style={{height: "12px", width: "65px", borderRadius: "3px", background: "#1c1b19"}} />
                            <b style={{fontSize: "13px"}}>
                              3
                            </b>
                          </div>
                          <div style={{display: "flex", alignItems: "center", gap: "10px", height: "18px", fontSize: "13.5px"}}>
                            <span style={{width: "66px", color: "#6b6860"}}>
                              Config
                            </span>
                            <span className="F_br5" style={{height: "12px", width: "65px", borderRadius: "3px", background: "#1c1b19"}} />
                            <b style={{fontSize: "13px"}}>
                              3
                            </b>
                          </div>
                          <div style={{display: "flex", alignItems: "center", gap: "10px", height: "18px", fontSize: "13.5px"}}>
                            <span style={{width: "66px", color: "#6b6860"}}>
                              Deps
                            </span>
                            <span className="F_br6" style={{height: "12px", width: "87px", borderRadius: "3px", background: "#1c1b19"}} />
                            <b style={{fontSize: "13px"}}>
                              4
                            </b>
                          </div>
                        </div>
                      </div>
                      <div style={{position: "absolute", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "16px", background: "#ffffff", left: "608px", top: "96px", width: "272px", height: "236px", padding: "18px"}}>
                        <div style={{font: "600 15px Inter, sans-serif"}}>
                          Total findings, last 6 scans
                        </div>
                        <svg width="236" height="112" viewBox="0 0 236 112" aria-hidden="true" style={{position: "absolute", left: "18px", top: "52px"}}>
                          <polyline className="F_ln" points="14,32 56,44 98,52 140,67 182,75 224,90" fill="none" stroke="#1c1b19" strokeWidth="2.2" strokeDasharray="219" />
                          <g className="F_pt0">
                            <circle cx="14" cy="32" r="4.5" fill="#1c1b19" />
                            <text x="14" y="21" textAnchor="middle" fontSize="11" fill="#6b6860" fontFamily="Inter, sans-serif">
                              52
                            </text>
                          </g>
                          <g className="F_pt1">
                            <circle cx="56" cy="44" r="4.5" fill="#1c1b19" />
                            <text x="56" y="33" textAnchor="middle" fontSize="11" fill="#6b6860" fontFamily="Inter, sans-serif">
                              47
                            </text>
                          </g>
                          <g className="F_pt2">
                            <circle cx="98" cy="52" r="4.5" fill="#1c1b19" />
                            <text x="98" y="41" textAnchor="middle" fontSize="11" fill="#6b6860" fontFamily="Inter, sans-serif">
                              44
                            </text>
                          </g>
                          <g className="F_pt3">
                            <circle cx="140" cy="67" r="4.5" fill="#1c1b19" />
                            <text x="140" y="56" textAnchor="middle" fontSize="11" fill="#6b6860" fontFamily="Inter, sans-serif">
                              38
                            </text>
                          </g>
                          <g className="F_pt4">
                            <circle cx="182" cy="75" r="4.5" fill="#1c1b19" />
                            <text x="182" y="64" textAnchor="middle" fontSize="11" fill="#6b6860" fontFamily="Inter, sans-serif">
                              35
                            </text>
                          </g>
                          <g className="F_pt5">
                            <circle cx="224" cy="90" r="4.5" fill="#1c1b19" />
                            <text x="224" y="79" textAnchor="middle" fontSize="11" fill="#6b6860" fontFamily="Inter, sans-serif">
                              29
                            </text>
                          </g>
                        </svg>
                        <div className="F_dn" style={{position: "absolute", left: "18px", top: "176px", display: "flex", alignItems: "center", gap: "8px", fontSize: "14px"}}>
                          <span style={{padding: "3px 9px", borderRadius: "999px", background: "#e7f6ec", color: "#1f6e3e", fontWeight: "700"}}>
                            ↓ 44%
                          </span>
                          <span style={{color: "#6b6860"}}>
                            since first scan
                          </span>
                        </div>
                      </div>
                      <div style={{position: "absolute", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "16px", background: "#ffffff", left: "32px", top: "348px", width: "848px", height: "188px", padding: "14px 20px"}}>
                        <div style={{font: "600 15px Inter, sans-serif", marginBottom: "8px"}}>
                          Top findings
                        </div>
                        <div className="F_tf0" style={{display: "flex", alignItems: "center", gap: "16px", height: "34px", borderTop: "1px solid #f0eee9", fontSize: "14px"}}>
                          <span style={{width: "74px", textAlign: "center", padding: "3px 0", borderRadius: "999px", background: "#fde4e1", color: "#b4232a"}}>
                            critical
                          </span>
                          <span style={{width: "24px", color: "#8a877f"}}>
                            S1
                          </span>
                          <span>
                            Hardcoded secret in config/prod.js
                          </span>
                        </div>
                        <div className="F_tf1" style={{display: "flex", alignItems: "center", gap: "16px", height: "34px", borderTop: "1px solid #f0eee9", fontSize: "14px"}}>
                          <span style={{width: "74px", textAlign: "center", padding: "3px 0", borderRadius: "999px", background: "#fde4e1", color: "#b4232a"}}>
                            critical
                          </span>
                          <span style={{width: "24px", color: "#8a877f"}}>
                            I2
                          </span>
                          <span>
                            Hardcoded LLM provider API key
                          </span>
                        </div>
                        <div className="F_tf2" style={{display: "flex", alignItems: "center", gap: "16px", height: "34px", borderTop: "1px solid #f0eee9", fontSize: "14px"}}>
                          <span style={{width: "74px", textAlign: "center", padding: "3px 0", borderRadius: "999px", background: "#fdebdc", color: "#a5521a"}}>
                            high
                          </span>
                          <span style={{width: "24px", color: "#8a877f"}}>
                            A4
                          </span>
                          <span>
                            SQL built from unsanitised request input
                          </span>
                        </div>
                        <div className="F_tf3" style={{display: "flex", alignItems: "center", gap: "16px", height: "34px", borderTop: "1px solid #f0eee9", fontSize: "14px"}}>
                          <span style={{width: "74px", textAlign: "center", padding: "3px 0", borderRadius: "999px", background: "#fdebdc", color: "#a5521a"}}>
                            high
                          </span>
                          <span style={{width: "24px", color: "#8a877f"}}>
                            C3
                          </span>
                          <span>
                            Weak password hashing (MD5) in auth/hash.js
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="s4-item" role="img" aria-label="Scrolling list of all 119 checks, with severity raised on sensitive services">
                  <div className="s4-card" style={{position: "absolute", left: "0", top: "0", width: "960px", height: "600px", borderRadius: "18px", transformOrigin: "0 0", transform: "scale(var(--s4s, 0.6))", boxShadow: "0 30px 70px rgba(12,53,82,0.18), 0 4px 14px rgba(12,53,82,0.1)", overflow: "hidden", backgroundColor: "#ffffff", backgroundImage: "linear-gradient(rgba(1,18,63,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(1,18,63,.05) 1px, transparent 1px)", backgroundSize: "48px 48px", fontFamily: "Inter, system-ui, sans-serif", color: "#1c1b19"}}>
                    <div style={{position: "absolute", left: "24px", top: "24px", width: "912px", height: "552px", border: "1px solid #e6e3dc", borderRadius: "18px", overflow: "hidden", background: "#f7f6f3", boxShadow: "0 30px 60px -30px rgba(1,18,63,.35)"}}>
                      <div style={{position: "absolute", left: "0", right: "0", top: "0", height: "60px", background: "#ffffff", borderBottom: "1px solid #ebe9e4", display: "flex", alignItems: "center", gap: "10px", padding: "0 28px", font: "700 17px Inter, sans-serif"}}>
                        <svg width="22" height="26" viewBox="0 0 22 26" aria-hidden="true">
                          <path d="M4 3h14c0 5-7 7-7 10s7 5 7 10H4c0-5 7-7 7-10S4 8 4 3z" fill="none" stroke="#1c1b19" strokeWidth="3.2" strokeLinejoin="round" />
                        </svg>
                        <span>
                          What Sherlock checks
                        </span>
                        <span style={{marginLeft: "auto", font: "500 14px Inter, sans-serif", color: "#8a877f"}}>
                          119 checks · v0.11.1
                        </span>
                      </div>
                      <div style={{position: "absolute", left: "32px", top: "78px", width: "560px", fontSize: "14px", lineHeight: "1.45", color: "#6b6860"}}>
                        Every check Sherlock runs against your code. Severity is raised automatically on the services you mark sensitive.
                      </div>
                      <div style={{position: "absolute", left: "32px", top: "130px", display: "flex", gap: "8px"}}>
                        <span style={{padding: "5px 12px", borderRadius: "999px", background: "#fde4e1", color: "#b4232a", fontSize: "13px"}}>
                          13 critical
                        </span>
                        <span style={{padding: "5px 12px", borderRadius: "999px", background: "#fdebdc", color: "#a5521a", fontSize: "13px"}}>
                          76 high
                        </span>
                        <span style={{padding: "5px 12px", borderRadius: "999px", background: "#fdf3d6", color: "#8a6a10", fontSize: "13px"}}>
                          27 medium
                        </span>
                        <span style={{padding: "5px 12px", borderRadius: "999px", background: "#e6efff", color: "#2f5fb8", fontSize: "13px"}}>
                          1 low
                        </span>
                        <span style={{padding: "5px 12px", borderRadius: "999px", background: "#eeede9", color: "#6b6860", fontSize: "13px"}}>
                          2 info
                        </span>
                      </div>
                      <div style={{position: "absolute", left: "32px", top: "176px", width: "560px", height: "360px", overflow: "hidden", WebkitMaskImage: "linear-gradient(transparent, #000 14%, #000 86%, transparent)", maskImage: "linear-gradient(transparent, #000 14%, #000 86%, transparent)"}}>
                        <div className="G_scr" style={{position: "absolute", left: "0", right: "0", top: "0", height: "1040px"}}>
                          <div style={{position: "absolute", left: "0", right: "0", top: "0px", height: "44px", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "12px", background: "#ffffff", display: "flex", alignItems: "center", gap: "12px", padding: "0 14px", fontSize: "13.5px"}}>
                            <span style={{width: "74px", height: "22px", flex: "none", borderRadius: "999px", background: "#fdebdc", color: "#a5521a", display: "flex", alignItems: "center", justifyContent: "center"}}>
                              high
                            </span>
                            <span style={{width: "30px", flex: "none", color: "#8a877f"}}>
                              I1
                            </span>
                            <span style={{flex: "1", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                              AI: untrusted input concatenated into an LLM prompt
                            </span>
                            <span style={{position: "relative", width: "96px", height: "20px", flex: "none", textAlign: "right"}}>
                              <span style={{opacity: "0", position: "absolute", right: "0", top: "0", color: "#8f8b82"}}>
                                queued
                              </span>
                              <span style={{position: "absolute", right: "0", top: "0", whiteSpace: "nowrap"}}>
                                <span style={{color: "#2f9e5a", fontWeight: "600"}}>
                                  ✓ pass
                                </span>
                              </span>
                            </span>
                          </div>
                          <div style={{position: "absolute", left: "0", right: "0", top: "52px", height: "44px", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "12px", background: "#ffffff", display: "flex", alignItems: "center", gap: "12px", padding: "0 14px", fontSize: "13.5px"}}>
                            <span style={{width: "74px", height: "22px", flex: "none", borderRadius: "999px", background: "#fdebdc", color: "#a5521a", display: "flex", alignItems: "center", justifyContent: "center"}}>
                              high
                            </span>
                            <span style={{width: "30px", flex: "none", color: "#8a877f"}}>
                              I10
                            </span>
                            <span style={{flex: "1", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                              AI: system prompt built from user input
                            </span>
                            <span style={{position: "relative", width: "96px", height: "20px", flex: "none", textAlign: "right"}}>
                              <span style={{opacity: "0", position: "absolute", right: "0", top: "0", color: "#8f8b82"}}>
                                queued
                              </span>
                              <span style={{position: "absolute", right: "0", top: "0", whiteSpace: "nowrap"}}>
                                <span style={{color: "#2f9e5a", fontWeight: "600"}}>
                                  ✓ pass
                                </span>
                              </span>
                            </span>
                          </div>
                          <div style={{position: "absolute", left: "0", right: "0", top: "104px", height: "44px", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "12px", background: "#ffffff", display: "flex", alignItems: "center", gap: "12px", padding: "0 14px", fontSize: "13.5px"}}>
                            <span style={{position: "relative", width: "74px", height: "22px", flex: "none"}}>
                              <span style={{opacity: "0", position: "absolute", inset: "0", borderRadius: "999px", background: "#fdebdc", color: "#a5521a", display: "flex", alignItems: "center", justifyContent: "center"}}>
                                high
                              </span>
                              <span style={{position: "absolute", inset: "0", borderRadius: "999px", background: "#fde4e1", color: "#b4232a", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700"}}>
                                critical ↑
                              </span>
                            </span>
                            <span style={{width: "30px", flex: "none", color: "#8a877f"}}>
                              I2
                            </span>
                            <span style={{flex: "1", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                              AI: hardcoded LLM provider API key
                            </span>
                            <span style={{position: "relative", width: "96px", height: "20px", flex: "none", textAlign: "right"}}>
                              <span style={{opacity: "0", position: "absolute", right: "0", top: "0", color: "#8f8b82"}}>
                                queued
                              </span>
                              <span style={{position: "absolute", right: "0", top: "0", whiteSpace: "nowrap"}}>
                                <span style={{color: "#b4232a", fontWeight: "700"}}>
                                  ● 1 finding
                                </span>
                              </span>
                            </span>
                          </div>
                          <div style={{position: "absolute", left: "0", right: "0", top: "156px", height: "44px", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "12px", background: "#ffffff", display: "flex", alignItems: "center", gap: "12px", padding: "0 14px", fontSize: "13.5px"}}>
                            <span style={{width: "74px", height: "22px", flex: "none", borderRadius: "999px", background: "#fdebdc", color: "#a5521a", display: "flex", alignItems: "center", justifyContent: "center"}}>
                              high
                            </span>
                            <span style={{width: "30px", flex: "none", color: "#8a877f"}}>
                              I3
                            </span>
                            <span style={{flex: "1", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                              AI: LLM output passed to a dangerous sink
                            </span>
                            <span style={{position: "relative", width: "96px", height: "20px", flex: "none", textAlign: "right"}}>
                              <span style={{opacity: "0", position: "absolute", right: "0", top: "0", color: "#8f8b82"}}>
                                queued
                              </span>
                              <span style={{position: "absolute", right: "0", top: "0", whiteSpace: "nowrap"}}>
                                <span style={{color: "#2f9e5a", fontWeight: "600"}}>
                                  ✓ pass
                                </span>
                              </span>
                            </span>
                          </div>
                          <div style={{position: "absolute", left: "0", right: "0", top: "208px", height: "44px", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "12px", background: "#ffffff", display: "flex", alignItems: "center", gap: "12px", padding: "0 14px", fontSize: "13.5px"}}>
                            <span style={{width: "74px", height: "22px", flex: "none", borderRadius: "999px", background: "#fdebdc", color: "#a5521a", display: "flex", alignItems: "center", justifyContent: "center"}}>
                              high
                            </span>
                            <span style={{width: "30px", flex: "none", color: "#8a877f"}}>
                              I4
                            </span>
                            <span style={{flex: "1", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                              AI: insecure model load / remote code execution
                            </span>
                            <span style={{position: "relative", width: "96px", height: "20px", flex: "none", textAlign: "right"}}>
                              <span className="G_r04p" style={{position: "absolute", right: "0", top: "0", color: "#8f8b82"}}>
                                queued
                              </span>
                              <span className="G_r04r" style={{opacity: "0", position: "absolute", right: "0", top: "0", whiteSpace: "nowrap"}}>
                                <span style={{color: "#2f9e5a", fontWeight: "600"}}>
                                  ✓ pass
                                </span>
                              </span>
                            </span>
                          </div>
                          <div style={{position: "absolute", left: "0", right: "0", top: "260px", height: "44px", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "12px", background: "#ffffff", display: "flex", alignItems: "center", gap: "12px", padding: "0 14px", fontSize: "13.5px"}}>
                            <span style={{width: "74px", height: "22px", flex: "none", borderRadius: "999px", background: "#fdebdc", color: "#a5521a", display: "flex", alignItems: "center", justifyContent: "center"}}>
                              high
                            </span>
                            <span style={{width: "30px", flex: "none", color: "#8a877f"}}>
                              I6
                            </span>
                            <span style={{flex: "1", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                              AI: LLM output used to build a database query
                            </span>
                            <span style={{position: "relative", width: "96px", height: "20px", flex: "none", textAlign: "right"}}>
                              <span className="G_r05p" style={{position: "absolute", right: "0", top: "0", color: "#8f8b82"}}>
                                queued
                              </span>
                              <span className="G_r05r" style={{opacity: "0", position: "absolute", right: "0", top: "0", whiteSpace: "nowrap"}}>
                                <span style={{color: "#2f9e5a", fontWeight: "600"}}>
                                  ✓ pass
                                </span>
                              </span>
                            </span>
                          </div>
                          <div style={{position: "absolute", left: "0", right: "0", top: "312px", height: "44px", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "12px", background: "#ffffff", display: "flex", alignItems: "center", gap: "12px", padding: "0 14px", fontSize: "13.5px"}}>
                            <span style={{width: "74px", height: "22px", flex: "none", borderRadius: "999px", background: "#fde4e1", color: "#b4232a", display: "flex", alignItems: "center", justifyContent: "center"}}>
                              critical
                            </span>
                            <span style={{width: "30px", flex: "none", color: "#8a877f"}}>
                              S1
                            </span>
                            <span style={{flex: "1", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                              Secrets: hardcoded secret
                            </span>
                            <span style={{position: "relative", width: "96px", height: "20px", flex: "none", textAlign: "right"}}>
                              <span className="G_r06p" style={{position: "absolute", right: "0", top: "0", color: "#8f8b82"}}>
                                queued
                              </span>
                              <span className="G_r06r" style={{opacity: "0", position: "absolute", right: "0", top: "0", whiteSpace: "nowrap"}}>
                                <span style={{color: "#b4232a", fontWeight: "700"}}>
                                  ● 1 finding
                                </span>
                              </span>
                            </span>
                          </div>
                          <div style={{position: "absolute", left: "0", right: "0", top: "364px", height: "44px", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "12px", background: "#ffffff", display: "flex", alignItems: "center", gap: "12px", padding: "0 14px", fontSize: "13.5px"}}>
                            <span style={{width: "74px", height: "22px", flex: "none", borderRadius: "999px", background: "#fdebdc", color: "#a5521a", display: "flex", alignItems: "center", justifyContent: "center"}}>
                              high
                            </span>
                            <span style={{width: "30px", flex: "none", color: "#8a877f"}}>
                              A4
                            </span>
                            <span style={{flex: "1", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                              Injection: SQL built from unsanitised request input
                            </span>
                            <span style={{position: "relative", width: "96px", height: "20px", flex: "none", textAlign: "right"}}>
                              <span className="G_r07p" style={{position: "absolute", right: "0", top: "0", color: "#8f8b82"}}>
                                queued
                              </span>
                              <span className="G_r07r" style={{opacity: "0", position: "absolute", right: "0", top: "0", whiteSpace: "nowrap"}}>
                                <span style={{color: "#b4232a", fontWeight: "700"}}>
                                  ● 1 finding
                                </span>
                              </span>
                            </span>
                          </div>
                          <div style={{position: "absolute", left: "0", right: "0", top: "416px", height: "44px", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "12px", background: "#ffffff", display: "flex", alignItems: "center", gap: "12px", padding: "0 14px", fontSize: "13.5px"}}>
                            <span style={{width: "74px", height: "22px", flex: "none", borderRadius: "999px", background: "#fdebdc", color: "#a5521a", display: "flex", alignItems: "center", justifyContent: "center"}}>
                              high
                            </span>
                            <span style={{width: "30px", flex: "none", color: "#8a877f"}}>
                              C3
                            </span>
                            <span style={{flex: "1", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                              Crypto: weak password hashing (MD5)
                            </span>
                            <span style={{position: "relative", width: "96px", height: "20px", flex: "none", textAlign: "right"}}>
                              <span className="G_r08p" style={{position: "absolute", right: "0", top: "0", color: "#8f8b82"}}>
                                queued
                              </span>
                              <span className="G_r08r" style={{opacity: "0", position: "absolute", right: "0", top: "0", whiteSpace: "nowrap"}}>
                                <span style={{color: "#b4232a", fontWeight: "700"}}>
                                  ● 1 finding
                                </span>
                              </span>
                            </span>
                          </div>
                          <div style={{position: "absolute", left: "0", right: "0", top: "468px", height: "44px", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "12px", background: "#ffffff", display: "flex", alignItems: "center", gap: "12px", padding: "0 14px", fontSize: "13.5px"}}>
                            <span style={{width: "74px", height: "22px", flex: "none", borderRadius: "999px", background: "#fdebdc", color: "#a5521a", display: "flex", alignItems: "center", justifyContent: "center"}}>
                              high
                            </span>
                            <span style={{width: "30px", flex: "none", color: "#8a877f"}}>
                              D1
                            </span>
                            <span style={{flex: "1", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                              Deps: dependency with a known CVE
                            </span>
                            <span style={{position: "relative", width: "96px", height: "20px", flex: "none", textAlign: "right"}}>
                              <span className="G_r09p" style={{position: "absolute", right: "0", top: "0", color: "#8f8b82"}}>
                                queued
                              </span>
                              <span className="G_r09r" style={{opacity: "0", position: "absolute", right: "0", top: "0", whiteSpace: "nowrap"}}>
                                <span style={{color: "#b4232a", fontWeight: "700"}}>
                                  ● 1 finding
                                </span>
                              </span>
                            </span>
                          </div>
                          <div style={{position: "absolute", left: "0", right: "0", top: "520px", height: "44px", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "12px", background: "#ffffff", display: "flex", alignItems: "center", gap: "12px", padding: "0 14px", fontSize: "13.5px"}}>
                            <span style={{width: "74px", height: "22px", flex: "none", borderRadius: "999px", background: "#fdebdc", color: "#a5521a", display: "flex", alignItems: "center", justifyContent: "center"}}>
                              high
                            </span>
                            <span style={{width: "30px", flex: "none", color: "#8a877f"}}>
                              I1
                            </span>
                            <span style={{flex: "1", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                              AI: untrusted input concatenated into an LLM prompt
                            </span>
                            <span style={{position: "relative", width: "96px", height: "20px", flex: "none", textAlign: "right"}}>
                              <span className="G_r10p" style={{position: "absolute", right: "0", top: "0", color: "#8f8b82"}}>
                                queued
                              </span>
                              <span className="G_r10r" style={{opacity: "0", position: "absolute", right: "0", top: "0", whiteSpace: "nowrap"}}>
                                <span style={{color: "#2f9e5a", fontWeight: "600"}}>
                                  ✓ pass
                                </span>
                              </span>
                            </span>
                          </div>
                          <div style={{position: "absolute", left: "0", right: "0", top: "572px", height: "44px", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "12px", background: "#ffffff", display: "flex", alignItems: "center", gap: "12px", padding: "0 14px", fontSize: "13.5px"}}>
                            <span style={{width: "74px", height: "22px", flex: "none", borderRadius: "999px", background: "#fdebdc", color: "#a5521a", display: "flex", alignItems: "center", justifyContent: "center"}}>
                              high
                            </span>
                            <span style={{width: "30px", flex: "none", color: "#8a877f"}}>
                              I10
                            </span>
                            <span style={{flex: "1", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                              AI: system prompt built from user input
                            </span>
                            <span style={{position: "relative", width: "96px", height: "20px", flex: "none", textAlign: "right"}}>
                              <span className="G_r11p" style={{position: "absolute", right: "0", top: "0", color: "#8f8b82"}}>
                                queued
                              </span>
                              <span className="G_r11r" style={{opacity: "0", position: "absolute", right: "0", top: "0", whiteSpace: "nowrap"}}>
                                <span style={{color: "#2f9e5a", fontWeight: "600"}}>
                                  ✓ pass
                                </span>
                              </span>
                            </span>
                          </div>
                          <div style={{position: "absolute", left: "0", right: "0", top: "624px", height: "44px", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "12px", background: "#ffffff", display: "flex", alignItems: "center", gap: "12px", padding: "0 14px", fontSize: "13.5px"}}>
                            <span style={{position: "relative", width: "74px", height: "22px", flex: "none"}}>
                              <span className="G_r12p" style={{position: "absolute", inset: "0", borderRadius: "999px", background: "#fdebdc", color: "#a5521a", display: "flex", alignItems: "center", justifyContent: "center"}}>
                                high
                              </span>
                              <span className="G_r12r" style={{opacity: "0", position: "absolute", inset: "0", borderRadius: "999px", background: "#fde4e1", color: "#b4232a", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700"}}>
                                critical ↑
                              </span>
                            </span>
                            <span style={{width: "30px", flex: "none", color: "#8a877f"}}>
                              I2
                            </span>
                            <span style={{flex: "1", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                              AI: hardcoded LLM provider API key
                            </span>
                            <span style={{position: "relative", width: "96px", height: "20px", flex: "none", textAlign: "right"}}>
                              <span className="G_r12p" style={{position: "absolute", right: "0", top: "0", color: "#8f8b82"}}>
                                queued
                              </span>
                              <span className="G_r12r" style={{opacity: "0", position: "absolute", right: "0", top: "0", whiteSpace: "nowrap"}}>
                                <span style={{color: "#b4232a", fontWeight: "700"}}>
                                  ● 1 finding
                                </span>
                              </span>
                            </span>
                          </div>
                          <div style={{position: "absolute", left: "0", right: "0", top: "676px", height: "44px", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "12px", background: "#ffffff", display: "flex", alignItems: "center", gap: "12px", padding: "0 14px", fontSize: "13.5px"}}>
                            <span style={{width: "74px", height: "22px", flex: "none", borderRadius: "999px", background: "#fdebdc", color: "#a5521a", display: "flex", alignItems: "center", justifyContent: "center"}}>
                              high
                            </span>
                            <span style={{width: "30px", flex: "none", color: "#8a877f"}}>
                              I3
                            </span>
                            <span style={{flex: "1", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                              AI: LLM output passed to a dangerous sink
                            </span>
                            <span style={{position: "relative", width: "96px", height: "20px", flex: "none", textAlign: "right"}}>
                              <span className="G_r13p" style={{position: "absolute", right: "0", top: "0", color: "#8f8b82"}}>
                                queued
                              </span>
                              <span className="G_r13r" style={{opacity: "0", position: "absolute", right: "0", top: "0", whiteSpace: "nowrap"}}>
                                <span style={{color: "#2f9e5a", fontWeight: "600"}}>
                                  ✓ pass
                                </span>
                              </span>
                            </span>
                          </div>
                          <div style={{position: "absolute", left: "0", right: "0", top: "728px", height: "44px", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "12px", background: "#ffffff", display: "flex", alignItems: "center", gap: "12px", padding: "0 14px", fontSize: "13.5px"}}>
                            <span style={{width: "74px", height: "22px", flex: "none", borderRadius: "999px", background: "#fdebdc", color: "#a5521a", display: "flex", alignItems: "center", justifyContent: "center"}}>
                              high
                            </span>
                            <span style={{width: "30px", flex: "none", color: "#8a877f"}}>
                              I4
                            </span>
                            <span style={{flex: "1", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                              AI: insecure model load / remote code execution
                            </span>
                            <span style={{position: "relative", width: "96px", height: "20px", flex: "none", textAlign: "right"}}>
                              <span style={{position: "absolute", right: "0", top: "0", color: "#8f8b82"}}>
                                queued
                              </span>
                              <span style={{opacity: "0", position: "absolute", right: "0", top: "0", whiteSpace: "nowrap"}}>
                                <span style={{color: "#2f9e5a", fontWeight: "600"}}>
                                  ✓ pass
                                </span>
                              </span>
                            </span>
                          </div>
                          <div style={{position: "absolute", left: "0", right: "0", top: "780px", height: "44px", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "12px", background: "#ffffff", display: "flex", alignItems: "center", gap: "12px", padding: "0 14px", fontSize: "13.5px"}}>
                            <span style={{width: "74px", height: "22px", flex: "none", borderRadius: "999px", background: "#fdebdc", color: "#a5521a", display: "flex", alignItems: "center", justifyContent: "center"}}>
                              high
                            </span>
                            <span style={{width: "30px", flex: "none", color: "#8a877f"}}>
                              I6
                            </span>
                            <span style={{flex: "1", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                              AI: LLM output used to build a database query
                            </span>
                            <span style={{position: "relative", width: "96px", height: "20px", flex: "none", textAlign: "right"}}>
                              <span style={{position: "absolute", right: "0", top: "0", color: "#8f8b82"}}>
                                queued
                              </span>
                              <span style={{opacity: "0", position: "absolute", right: "0", top: "0", whiteSpace: "nowrap"}}>
                                <span style={{color: "#2f9e5a", fontWeight: "600"}}>
                                  ✓ pass
                                </span>
                              </span>
                            </span>
                          </div>
                          <div style={{position: "absolute", left: "0", right: "0", top: "832px", height: "44px", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "12px", background: "#ffffff", display: "flex", alignItems: "center", gap: "12px", padding: "0 14px", fontSize: "13.5px"}}>
                            <span style={{width: "74px", height: "22px", flex: "none", borderRadius: "999px", background: "#fde4e1", color: "#b4232a", display: "flex", alignItems: "center", justifyContent: "center"}}>
                              critical
                            </span>
                            <span style={{width: "30px", flex: "none", color: "#8a877f"}}>
                              S1
                            </span>
                            <span style={{flex: "1", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                              Secrets: hardcoded secret
                            </span>
                            <span style={{position: "relative", width: "96px", height: "20px", flex: "none", textAlign: "right"}}>
                              <span style={{position: "absolute", right: "0", top: "0", color: "#8f8b82"}}>
                                queued
                              </span>
                              <span style={{opacity: "0", position: "absolute", right: "0", top: "0", whiteSpace: "nowrap"}}>
                                <span style={{color: "#b4232a", fontWeight: "700"}}>
                                  ● 1 finding
                                </span>
                              </span>
                            </span>
                          </div>
                          <div style={{position: "absolute", left: "0", right: "0", top: "884px", height: "44px", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "12px", background: "#ffffff", display: "flex", alignItems: "center", gap: "12px", padding: "0 14px", fontSize: "13.5px"}}>
                            <span style={{width: "74px", height: "22px", flex: "none", borderRadius: "999px", background: "#fdebdc", color: "#a5521a", display: "flex", alignItems: "center", justifyContent: "center"}}>
                              high
                            </span>
                            <span style={{width: "30px", flex: "none", color: "#8a877f"}}>
                              A4
                            </span>
                            <span style={{flex: "1", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                              Injection: SQL built from unsanitised request input
                            </span>
                            <span style={{position: "relative", width: "96px", height: "20px", flex: "none", textAlign: "right"}}>
                              <span style={{position: "absolute", right: "0", top: "0", color: "#8f8b82"}}>
                                queued
                              </span>
                              <span style={{opacity: "0", position: "absolute", right: "0", top: "0", whiteSpace: "nowrap"}}>
                                <span style={{color: "#b4232a", fontWeight: "700"}}>
                                  ● 1 finding
                                </span>
                              </span>
                            </span>
                          </div>
                          <div style={{position: "absolute", left: "0", right: "0", top: "936px", height: "44px", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "12px", background: "#ffffff", display: "flex", alignItems: "center", gap: "12px", padding: "0 14px", fontSize: "13.5px"}}>
                            <span style={{width: "74px", height: "22px", flex: "none", borderRadius: "999px", background: "#fdebdc", color: "#a5521a", display: "flex", alignItems: "center", justifyContent: "center"}}>
                              high
                            </span>
                            <span style={{width: "30px", flex: "none", color: "#8a877f"}}>
                              C3
                            </span>
                            <span style={{flex: "1", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                              Crypto: weak password hashing (MD5)
                            </span>
                            <span style={{position: "relative", width: "96px", height: "20px", flex: "none", textAlign: "right"}}>
                              <span style={{position: "absolute", right: "0", top: "0", color: "#8f8b82"}}>
                                queued
                              </span>
                              <span style={{opacity: "0", position: "absolute", right: "0", top: "0", whiteSpace: "nowrap"}}>
                                <span style={{color: "#b4232a", fontWeight: "700"}}>
                                  ● 1 finding
                                </span>
                              </span>
                            </span>
                          </div>
                          <div style={{position: "absolute", left: "0", right: "0", top: "988px", height: "44px", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "12px", background: "#ffffff", display: "flex", alignItems: "center", gap: "12px", padding: "0 14px", fontSize: "13.5px"}}>
                            <span style={{width: "74px", height: "22px", flex: "none", borderRadius: "999px", background: "#fdebdc", color: "#a5521a", display: "flex", alignItems: "center", justifyContent: "center"}}>
                              high
                            </span>
                            <span style={{width: "30px", flex: "none", color: "#8a877f"}}>
                              D1
                            </span>
                            <span style={{flex: "1", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                              Deps: dependency with a known CVE
                            </span>
                            <span style={{position: "relative", width: "96px", height: "20px", flex: "none", textAlign: "right"}}>
                              <span style={{position: "absolute", right: "0", top: "0", color: "#8f8b82"}}>
                                queued
                              </span>
                              <span style={{opacity: "0", position: "absolute", right: "0", top: "0", whiteSpace: "nowrap"}}>
                                <span style={{color: "#b4232a", fontWeight: "700"}}>
                                  ● 1 finding
                                </span>
                              </span>
                            </span>
                          </div>
                        </div>
                        <div className="G_band" style={{position: "absolute", left: "-4px", right: "-4px", top: "156px", height: "48px", borderRadius: "13px", border: "2px solid #0254ec", boxShadow: "0 0 18px rgba(2,84,236,.3)", pointerEvents: "none"}} />
                      </div>
                      <div style={{position: "absolute", left: "616px", top: "176px", width: "264px", boxSizing: "border-box", border: "1px solid #ebe9e4", borderRadius: "16px", background: "#ffffff", padding: "18px"}}>
                        <div style={{font: "600 15px Inter, sans-serif", marginBottom: "12px"}}>
                          119 checks by baseline severity
                        </div>
                        <div style={{display: "flex", flexDirection: "column", gap: "8px"}}>
                          <div style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "13px"}}>
                            <span style={{width: "58px", color: "#6b6860"}}>
                              Critical
                            </span>
                            <span style={{height: "10px", width: "26px", minWidth: "3px", borderRadius: "3px", background: "#d9433b"}} />
                            <b>
                              13
                            </b>
                          </div>
                          <div style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "13px"}}>
                            <span style={{width: "58px", color: "#6b6860"}}>
                              High
                            </span>
                            <span style={{height: "10px", width: "150px", minWidth: "3px", borderRadius: "3px", background: "#e8823a"}} />
                            <b>
                              76
                            </b>
                          </div>
                          <div style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "13px"}}>
                            <span style={{width: "58px", color: "#6b6860"}}>
                              Medium
                            </span>
                            <span style={{height: "10px", width: "53px", minWidth: "3px", borderRadius: "3px", background: "#e7b53c"}} />
                            <b>
                              27
                            </b>
                          </div>
                          <div style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "13px"}}>
                            <span style={{width: "58px", color: "#6b6860"}}>
                              Low
                            </span>
                            <span style={{height: "10px", width: "2px", minWidth: "3px", borderRadius: "3px", background: "#4a7fd4"}} />
                            <b>
                              1
                            </b>
                          </div>
                          <div style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "13px"}}>
                            <span style={{width: "58px", color: "#6b6860"}}>
                              Info
                            </span>
                            <span style={{height: "10px", width: "4px", minWidth: "3px", borderRadius: "3px", background: "#a3a09a"}} />
                            <b>
                              2
                            </b>
                          </div>
                        </div>
                      </div>
                      <div className="G_rz" style={{position: "absolute", left: "616px", top: "404px", width: "264px", boxSizing: "border-box", border: "1.5px solid #e5484d", borderRadius: "16px", background: "#fff7f6", padding: "16px 18px"}}>
                        <div style={{font: "700 14px Inter, sans-serif", color: "#b4232a"}}>
                          Sensitive service
                        </div>
                        <div style={{fontSize: "13px", lineHeight: "1.45", color: "#6b6860", marginTop: "4px"}}>
                          {"payments-api is marked sensitive, so I2 is raised from "}
                          <b style={{color: "#a5521a"}}>
                            high
                          </b>
                          {" to "}
                          <b style={{color: "#b4232a"}}>
                            critical
                          </b>
                          .
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="s4-tabs" style={{display: "flex", gap: "28px", marginTop: "28px"}}>
              <button className="s4-tab s4-act" data-i="0" type="button" style={{all: "unset", boxSizing: "border-box", cursor: "pointer", display: "block", padding: "16px 4px 0", position: "relative", flex: "1 1 0", minWidth: "0"}}>
                <span className="s4-track" style={{position: "absolute", left: "0", right: "0", top: "0", height: "3px", borderRadius: "2px", background: "#d3e6f2", overflow: "hidden"}}>
                  <span className="s4-fill" style={{display: "block", height: "3px", width: "0", background: "#155c82"}} />
                </span>
                <span style={{display: "flex", gap: "12px", alignItems: "flex-start"}}>
                  <span className="s4-num" style={{flex: "none", width: "32px", height: "32px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", font: "700 14px Manrope,sans-serif"}}>
                    1
                  </span>
                  <span style={{display: "block"}}>
                    <span className="s4-tt" style={{display: "block", fontSize: "17px", fontWeight: "700", marginBottom: "3px"}}>
                      {C.how.steps[0].title}
                    </span>
                    <span className="s4-td" style={{display: "block", fontSize: "14px", lineHeight: "1.5"}}>
                      {C.how.steps[0].text}
                    </span>
                  </span>
                </span>
              </button>
              <button className="s4-tab" data-i="1" type="button" style={{all: "unset", boxSizing: "border-box", cursor: "pointer", display: "block", padding: "16px 4px 0", position: "relative", flex: "1 1 0", minWidth: "0"}}>
                <span className="s4-track" style={{position: "absolute", left: "0", right: "0", top: "0", height: "3px", borderRadius: "2px", background: "#d3e6f2", overflow: "hidden"}}>
                  <span className="s4-fill" style={{display: "block", height: "3px", width: "0", background: "#155c82"}} />
                </span>
                <span style={{display: "flex", gap: "12px", alignItems: "flex-start"}}>
                  <span className="s4-num" style={{flex: "none", width: "32px", height: "32px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", font: "700 14px Manrope,sans-serif"}}>
                    2
                  </span>
                  <span style={{display: "block"}}>
                    <span className="s4-tt" style={{display: "block", fontSize: "17px", fontWeight: "700", marginBottom: "3px"}}>
                      {C.how.steps[1].title}
                    </span>
                    <span className="s4-td" style={{display: "block", fontSize: "14px", lineHeight: "1.5"}}>
                      {C.how.steps[1].text}
                    </span>
                  </span>
                </span>
              </button>
              <button className="s4-tab" data-i="2" type="button" style={{all: "unset", boxSizing: "border-box", cursor: "pointer", display: "block", padding: "16px 4px 0", position: "relative", flex: "1 1 0", minWidth: "0"}}>
                <span className="s4-track" style={{position: "absolute", left: "0", right: "0", top: "0", height: "3px", borderRadius: "2px", background: "#d3e6f2", overflow: "hidden"}}>
                  <span className="s4-fill" style={{display: "block", height: "3px", width: "0", background: "#155c82"}} />
                </span>
                <span style={{display: "flex", gap: "12px", alignItems: "flex-start"}}>
                  <span className="s4-num" style={{flex: "none", width: "32px", height: "32px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", font: "700 14px Manrope,sans-serif"}}>
                    3
                  </span>
                  <span style={{display: "block"}}>
                    <span className="s4-tt" style={{display: "block", fontSize: "17px", fontWeight: "700", marginBottom: "3px"}}>
                      {C.how.steps[2].title}
                    </span>
                    <span className="s4-td" style={{display: "block", fontSize: "14px", lineHeight: "1.5"}}>
                      {C.how.steps[2].text}
                    </span>
                  </span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
