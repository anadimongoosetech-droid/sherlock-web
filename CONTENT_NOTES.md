# Content notes

How the copy is built, and what to check before launch.

## The two readers

Every section is written to work on two levels:

- **The developer** reads the headline and the first sentence and gets it in plain words: "Find the cryptography hiding in your code", "Ask in chat. Get a severity-scored report."
- **The CTO, CISO or cryptographer** reads the detail underneath and sees the vocabulary and precision they expect: cross-layer call graph, dataflow and taint analysis, reachability, source and sink, OSV and transitive dependencies, FIPS 203 / 204 / 205, NIST IR 8547, ML-KEM versus ML-DSA migrations, Harvest Now Decrypt Later, CBOM vs SBOM, crypto-agility, deterministic scoring, AI-lead gating, DORA Delegated Regulation 2024/1774 Art. 6.

Credibility comes from restraint as much as vocabulary. The copy never says "quantum-proof", "100% secure", "zero false positives" or "makes you compliant". A senior security buyer reads those as red flags.

## Page order

1. **Hero:** category + tagline + what it does in one sentence.
2. **Cryptographic discovery:** what it finds (RSA/ECC, weak hashes/modes, JWT/HMAC).
3. **Context is the difference:** the differentiator, reachability through the call graph.
4. **Evidence over assumptions (new):** Confirmed / Likely / Heuristic / AI lead, and "AI leads carry zero scoring weight".
5. **How it works:** chat → report → 119 checks.
6. **Sherlock Intelligence:** research becomes versioned, deterministic checks.
7. **Post-quantum readiness (new):** HNDL, the key-establishment vs signature distinction, NIST standards, "Available today" vs "Roadmap".
8. **For CTOs, CISOs and security leaders (new):** five questions + Trust Centre controls.
9. **Pricing.**
10. **FAQ + glossary (new).**
11. **Closing call to action + contact form (new).**
12. **Regulations page:** map, milestones, deadline matrix and new framework cards that say how binding each framework is.

## Must verify before launch  (search `TODO(verify)` in `src/content.js`)

| Claim | Where | Why |
|---|---|---|
| Read-only GitHub access, never writes | Hero, Trust, FAQ, animations | Confirm the exact GitHub App scopes |
| Sandboxed analysis, code never executed | Trust | Confirm against the production pipeline |
| Secrets masked in findings and reports | Trust | Confirm in the PDF report |
| Access revocable immediately | Trust | Confirm the disconnect flow |
| AI leads carry zero scoring weight | Context stats, Evidence, Trust | Confirm in the scoring code |
| Confidence label definitions | Evidence | Must match the implementation exactly |
| 119 checks, 7 areas, v0.11.1 | Several | Update when the check set changes |
| "One credit" per scan | How it works step 1 | Confirm credit pricing (USD 0.50 per credit was mentioned) |
| Sensitive-service severity rules on Team | Pricing | Confirm plan entitlements |
| Expert review of critical findings, evidence mapped to NIST / RBI SETU / EU CRA | Pricing (Enterprise) | Delivered as an expert engagement; confirm scope |
| SAML single sign-on | Pricing (Enterprise) | Confirm it exists |

## Changes made to the old copy

- Pricing: "PDF case file and CBOM export" became "Severity-scored PDF report" (CBOM export is roadmap). "Scheduled re-scans" now says (Roadmap). "Analyst review" became "Expert review" and moved to Enterprise as an expert engagement. "On-premise or private cloud" and "Six-phase readiness program" were replaced by the read-only scoped pilot and evidence mapping, which are verified offerings. Put them back if they are real.
- Regulations: each jurisdiction now says what kind of instrument it is (standard, guidance, recommendations, binding regulation), so RBI Q-SAFE is not presented as a binding mandate.
- Footer link fixed from "codesfortorrow.com" to "codesfortomorrow.com".
- "Safety guide" nav link pointed to nothing; navigation now links to real sections only.

## Placeholders still to fill

- INR prices for Individual (₹699) and Team (₹2,999) are placeholders based on the USD price.
- Contact form replies "within one business day". Change if that is not your SLA.
- No customer logos, testimonials or certification badges are shown. Add them only when they are real and approved.
- The demo data (acme/payments-api, 29 findings, risk 68/100) is illustrative and labelled so.
