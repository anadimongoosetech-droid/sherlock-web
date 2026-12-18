// ---------------------------------------------------------------------------
// SITE CONTENT
// ---------------------------------------------------------------------------
// Every word on the website lives in this file. Change the text here and the
// page updates; you never need to touch the layout or animation code to edit
// copy.
//
// Accuracy rules this copy follows (keep them when you edit):
//  1. Only claim what is live in the product today. Anything planned is
//     labelled "Roadmap". Human work is labelled "Expert engagement".
//  2. A detected pattern is not a confirmed vulnerability. Say "finding",
//     "potentially weak" or "reachable" unless the evidence proves more.
//  3. Sherlock supports compliance programmes. It never "makes you compliant".
//  4. Sample numbers in the product demos are illustrative (acme/payments-api).
//
// Items marked  TODO(verify)  must be confirmed against the production build
// before launch.
// ---------------------------------------------------------------------------

export const brand = {
  name: 'Sherlock Investigator',
  masterbrand: 'OPSEC Sherlock',
  category: 'Cryptographic Security Intelligence',
  tagline: 'Know your cryptography. Understand your exposure. Prepare for what comes next.',
  description:
    'AI-powered cryptographic discovery, contextual risk analysis and security investigation for modern codebases.',
  version: 'v0.11.1',
  builder: { label: 'www.codesfortomorrow.com', url: 'https://www.codesfortomorrow.com' },
  year: 2026,
};

// Header navigation. `href` must point at a section id on the page.
export const nav = {
  links: [
    { label: 'Platform', href: '#section-2' },
    { label: 'How it works', href: '#section-4' },
    { label: 'Research', href: '#section-5' },
    { label: 'Regulations', href: '#regulations' },
    { label: 'Trust', href: '#leaders' },
    { label: 'Pricing', href: '#pricing' },
  ],
  cta: { label: 'Get a demo', href: '#contact' },
};

// 01 · Hero (lens-over-code animation on the right)
export const hero = {
  eyebrow: 'Cryptographic Security Intelligence',
  // The last line is shown in a softer colour.
  title: ['Know your cryptography.', 'Understand your exposure.', 'Prepare for what comes next.'],
  lead:
    'Sherlock finds every cryptographic call in your codebase, traces whether it is reachable from a real entry point, and tells you what to fix first. Read-only access, evidence on every finding, and a clear starting point for the post-quantum transition.',
  primary: { label: 'Scan your repository', href: '#contact' },
  secondary: { label: 'Get an enterprise demo', href: '#contact' },
};

// 02 · Cryptographic discovery (crypto inventory radar)
export const discovery = {
  label: 'Cryptographic discovery',
  title: 'Find the cryptography hiding in your code.',
  body:
    'Cryptography is scattered across source files, libraries and transitive dependencies. Sherlock reads your repository and inventories it: which algorithm, which key size, which file and line, and which rule matched. A developer can open the line; a reviewer can check the evidence.',
  points: [
    {
      title: 'Quantum-vulnerable public-key crypto',
      text: 'RSA and ECC (ECDSA, ECDH) implementations, weak curves and undersized keys such as RSA-1024.',
    },
    {
      title: 'Broken hashes, ciphers and modes',
      text: 'MD5 and SHA-1, deprecated ciphers, ECB mode, and static or zero IVs on sensitive data.',
    },
    {
      title: 'Tokens and signatures',
      text: 'JWT signing and HMAC patterns, each reported with file, line and confidence level.',
    },
  ],
  action: { label: 'Scan your repository', href: '#contact' },
};

// 03 · Contextual investigation (context graph, dark section)
export const context = {
  label: 'Context is the difference',
  title: 'A finding is not the same as an exposure.',
  body:
    'Pattern matching tells you MD5 exists. Sherlock tells you whether it matters. It builds a cross-layer call graph (controller → service → repository) and runs dataflow and taint analysis to check whether a weak operation is reachable from a real entry point, such as POST /login. Less noise for engineers, better evidence for security decisions.',
  stats: [
    { value: '119', label: 'checks in every scan (v0.11.1)' },
    { value: '7', label: 'areas: secrets, injection, AI/LLM, auth, crypto, config, deps' },
    { value: '0', label: 'scoring weight for an unverified AI lead' },
  ],
};

// NEW · Evidence model (confidence labels)
export const evidence = {
  label: 'Evidence over assumptions',
  title: 'AI can find a lead. Evidence decides what it means.',
  body:
    'Sherlock pairs a deterministic analysis engine with AI-assisted investigation. The engine controls severity. AI can suggest where to look, but an unverified AI lead carries zero scoring weight until it is confirmed. Every finding carries one of four confidence labels, so you always know what has been established and what still needs checking.',
  levels: [
    {
      name: 'Confirmed',
      tag: 'Evidence-backed',
      text: 'Supported by the applicable verification process. Safe to act on.',
      weight: 'Counts toward risk score',
      tone: 'red',
    },
    {
      name: 'Likely',
      tag: 'Traced across layers',
      text: 'Supported by contextual analysis and execution-path evidence through the call graph.',
      weight: 'Counts toward risk score',
      tone: 'amber',
    },
    {
      name: 'Heuristic',
      tag: 'Pattern-based',
      text: 'Matched a detection pattern. Real, but its reachability still needs investigating.',
      weight: 'Counts toward risk score',
      tone: 'blue',
    },
    {
      name: 'AI lead',
      tag: 'Unverified hypothesis',
      text: 'Raised during AI-assisted investigation. Shown to you, never used to grade severity.',
      weight: 'Zero scoring weight',
      tone: 'grey',
    },
  ],
  footnote: 'Security intelligence should make uncertainty visible, not hide it behind an AI-generated score.',
};

// 04 · How it works (scroll-driven product demos: chat, report, checks)
export const how = {
  label: 'How it works',
  title: 'Ask in chat. Get a severity-scored report.',
  body:
    'No pipeline to configure and no agent to install. Connect a repository with read-only access, type “scan”, and Sherlock runs 119 checks across seven areas. You get a PDF report with a risk score, the evidence behind each finding and a prioritised fix list. Demo data shown is illustrative.',
  steps: [
    {
      title: 'Ask Sherlock to scan',
      text: 'Connect a repository and type “scan”. One credit, no setup.',
    },
    {
      title: 'Get the report',
      text: 'Risk score, findings by severity and area, and the trend across scans, as a PDF.',
    },
    {
      title: 'See every check behind it',
      text: '119 checks. Severity rises automatically on services you mark sensitive.',
    },
  ],
};

// 05 · Sherlock Intelligence (research funnel)
export const research = {
  label: 'Sherlock Intelligence',
  title: 'The threats change. Your checks should too.',
  body:
    'Cryptography moves: new standards, broken assumptions, fresh CVEs. Sherlock Intelligence is our research practice. It turns papers, standards and advisories into deterministic, versioned checks, then ranks what they find against the context of your code.',
  layers: [
    {
      title: 'Research',
      text: 'Cryptanalysis, implementation flaws and attack write-ups, tracked as they publish.',
    },
    {
      title: 'Standards',
      text: 'NIST FIPS 203, 204 and 205, IR 8547, OWASP and CWE, translated into engineering rules.',
    },
    {
      title: 'Checks',
      text: '119 deterministic checks in v0.11.1, versioned so you know exactly what ran.',
    },
    {
      title: 'Priorities',
      text: 'Reachability, severity and confidence decide which few findings come first.',
    },
  ],
  // Labels inside the funnel animation (bold value + caption).
  funnel: {
    sources: { value: 'OSV', text: 'advisories, CVEs and research papers' },
    standards: { value: 'NIST', text: 'FIPS 203 to 205, OWASP, CWE' },
    priorities: { value: '1st', text: 'what to fix first' },
  },
  topics: [
    { title: 'Cryptographic Research', text: 'Algorithms, implementations, weaknesses and engineering practice.' },
    { title: 'Post-Quantum Intelligence', text: 'PQC standards, migration planning and crypto-agility.' },
    { title: 'Security Investigations', text: 'Codebase investigations, reachability and engineering findings.' },
    { title: 'Standards & Frameworks', text: 'NIST, RBI, EU regulation and implementation guidance.' },
  ],
  flagship: {
    tag: 'Flagship report · 2027',
    title: 'The State of Cryptographic Security in Modern Software',
    text: 'Reproducible analysis of public repositories, with the methodology, detection coverage and dataset limitations published alongside it.',
  },
};

// NEW · Post-quantum readiness (dark section)
export const pqc = {
  label: 'Post-quantum readiness',
  title: 'The quantum transition starts with knowing what you already use.',
  body: [
    'Post-quantum migration is not a find-and-replace. Before you change anything, you need to know which cryptographic mechanisms exist in your software, where they are implemented, which dependencies rely on them and what a migration would touch.',
    'Data encrypted today can be recorded today and decrypted later, once a cryptographically relevant quantum computer exists. This is the Harvest Now, Decrypt Later (HNDL) threat, and it matters most for data that must stay confidential for years.',
  ],
  insight: {
    title: 'Finding RSA does not mean “swap in ML-KEM”.',
    text: 'Key establishment (RSA key transport, ECDH) moves to ML-KEM. Signatures (RSA, ECDSA) move to ML-DSA or SLH-DSA. Symmetric ciphers and hashes mostly need larger parameters, not replacement. Different mechanisms, different migrations.',
  },
  standards: [
    { code: 'FIPS 203', name: 'ML-KEM', text: 'Module-lattice key-encapsulation mechanism, for establishing shared keys.' },
    { code: 'FIPS 204', name: 'ML-DSA', text: 'Module-lattice digital-signature algorithm.' },
    { code: 'FIPS 205', name: 'SLH-DSA', text: 'Stateless hash-based digital-signature algorithm.' },
    { code: 'NIST IR 8547', name: 'Transition', text: 'Guidance for moving off quantum-vulnerable algorithms.' },
  ],
  status: {
    available: [
      'Code-level cryptographic discovery',
      'Call-graph reachability and dataflow analysis',
      'Dependency CVEs via OSV, including transitive',
      'Severity-scored PDF reports',
    ],
    roadmap: [
      'PQC readiness checks mapped to ML-KEM, ML-DSA, SLH-DSA',
      'Crypto-agility assessment and migration guidance',
      'Living CBOM export (CycloneDX)',
      'Continuous monitoring and a Quantum Readiness Index',
    ],
  },
  inventory: {
    title: 'What a cryptographic inventory record looks like',
    rows: [
      ['Algorithm', 'RSA'],
      ['Key size', '1024-bit'],
      ['Location', 'auth/token.service.ts:4'],
      ['Dependency', 'node:crypto'],
      ['Reachable from', 'POST /login'],
      ['Finding', 'Weak key size, quantum-vulnerable'],
      ['Confidence', 'Likely'],
    ],
    note: 'Illustrative record, not a customer finding.',
  },
  cta: { label: 'Start with discovery', href: '#contact' },
};

// NEW · For CTOs, CISOs and security leaders + Trust
export const leaders = {
  label: 'For CTOs, CISOs and security leaders',
  title: 'Cryptographic risk is a business risk. Start with evidence.',
  body:
    'Cryptography protects your transactions, identities and data. When it is spread across applications, dependencies and services, understanding exposure becomes both an engineering problem and a governance one. Sherlock gives you code-level answers to the five questions every readiness programme starts with.',
  questions: [
    'Where is cryptography implemented across our applications?',
    'Which algorithms and configurations need investigation?',
    'Are the potentially vulnerable operations reachable?',
    'Which applications and dependencies deserve priority?',
    'What evidence supports remediation and migration planning?',
  ],
  cta: { label: 'Request an enterprise assessment', href: '#contact' },
  trust: {
    title: 'Security starts with knowing who has access to your code.',
    // TODO(verify): confirm every control below against production before launch.
    controls: [
      { title: 'Read-only access', text: 'Sherlock reads your repository. It never writes, commits or opens pull requests.' },
      { title: 'Sandboxed analysis', text: 'Static analysis runs in an isolated sandbox. Your code is never executed.' },
      { title: 'Secrets masked', text: 'Detected secrets are masked in findings and reports.' },
      { title: 'Revocable anytime', text: 'Disconnect the GitHub app and access ends immediately.' },
      { title: 'AI never grades severity', text: 'The deterministic engine scores findings. AI leads carry zero weight.' },
      { title: 'Scoped pilots', text: 'Enterprise evaluations run on an agreed scope, with read-only access.' },
    ],
    note: 'We publish only controls verified against the production build. No certification badges are shown until the certification exists.',
  },
};

// Pricing. INR prices are placeholders until finance confirms them.
export const pricing = {
  label: 'Pricing',
  title: 'Start free. Scale when your team does.',
  lead: 'Every plan runs the same analysis engine. You pay for more repositories, more scans and more people.',
  yearlyDiscount: 0.2,
  plans: [
    {
      key: 'free',
      name: 'Free',
      usd: 0,
      inr: '₹0',
      sub: { m: 'forever', y: 'forever' },
      features: ['1 private repo', '2 scans a month', 'Unlimited public repos', 'Top 10 findings with fixes'],
      cta: 'Start free',
    },
    {
      key: 'ind',
      name: 'Individual',
      usd: 8,
      inr: '₹699', // TODO(verify): confirm INR price
      sub: { m: 'a month', y: 'a month, billed yearly' },
      features: [
        '5 private repos',
        '20 scans a month',
        'Every finding with call path and fix',
        'Severity-scored PDF report',
      ],
      cta: 'Start Individual',
    },
    {
      key: 'team',
      name: 'Team',
      usd: 35,
      inr: '₹2,999', // TODO(verify): confirm INR price
      hot: 'Most teams pick this',
      sub: { m: 'per seat a month, from 3 seats', y: 'per seat a month, billed yearly, from 3 seats' },
      features: [
        'Unlimited repos',
        'Sensitive-service severity rules',
        'Shared dashboard and alerts',
        'Scheduled re-scans (Roadmap)',
      ],
      cta: 'Start a team trial',
    },
    {
      key: 'ent',
      name: 'Enterprise',
      usd: 'Custom',
      inr: 'Custom',
      sub: { m: 'annual contract', y: 'annual contract' },
      features: [
        'Read-only, sandboxed scoped pilot',
        'Expert review of critical findings',
        'Evidence mapped to NIST, RBI SETU, EU CRA',
        'SAML single sign-on',
      ],
      cta: 'Get a demo',
    },
  ],
  footnote:
    'Prices exclude taxes. Indian prices are billed in rupees. Expert review is delivered as an expert engagement, not an automated feature.',
};

// NEW · FAQ
export const faq = {
  label: 'Questions',
  title: 'Asked by developers, answered for CISOs.',
  items: [
    {
      q: 'How is Sherlock different from a traditional vulnerability scanner?',
      a: 'Traditional scanners cover a broad range of weaknesses. Sherlock focuses on cryptographic discovery and contextual investigation: it connects each finding to call paths, dataflow and dependencies, so you can see whether it is reachable. It complements your SAST, DAST and SCA tools rather than replacing them.',
    },
    {
      q: 'Does Sherlock change my code?',
      a: 'No. Sherlock has read-only access to your repository. It reports findings, evidence and recommended fixes; your engineers make the changes and Sherlock re-scans to verify them.',
    },
    {
      q: 'Why prepare for post-quantum cryptography now?',
      a: 'Cryptographic migrations take years. You need to find vulnerable public-key cryptography, understand which data must stay confidential for a long time, map dependencies and plan changes across critical systems. Harvest Now, Decrypt Later makes long-lived data exposed today.',
    },
    {
      q: 'Does post-quantum readiness mean replacing all existing encryption?',
      a: 'No. Public-key key establishment and digital signatures need new algorithms (ML-KEM, ML-DSA, SLH-DSA). Symmetric ciphers such as AES-256 and hash functions such as SHA-256 are generally considered robust with adequate parameters. What changes depends on the mechanism, the data and your interoperability constraints.',
    },
    {
      q: 'What is a cryptographic inventory, and what is a CBOM?',
      a: 'A cryptographic inventory records where and how cryptography is used: algorithms, keys, certificates, protocols, libraries and the systems around them. A Cryptographic Bill of Materials (CBOM) is a structured, machine-readable form of that inventory. Sherlock builds the code-level layer today; a Living CBOM export is on the roadmap.',
    },
    {
      q: 'Which regulations require quantum-safe cryptography?',
      a: 'No single rule applies to everyone. NIST publishes standards and transition guidance. RBI’s Q-SAFE committee report makes recommendations for India’s financial sector. NITI Aayog’s QRAF is a risk assessment framework. EU DORA and the Cyber Resilience Act are binding for entities and products in their scope. Applicability depends on your jurisdiction, sector and obligations.',
    },
    {
      q: 'Does Sherlock make my organisation compliant?',
      a: 'No tool can. Sherlock is a cryptographic security investigation product, not a certification or legal compliance platform. Its findings provide technical evidence for your risk assessments and readiness programmes.',
    },
    {
      q: 'How do I start?',
      a: 'Connect a repository, run a scan and read the report. Enterprise teams can arrange a scoped technical evaluation to see how Sherlock fits their security and cryptographic readiness work.',
    },
  ],
};

// NEW · Glossary: the vocabulary of the field, in plain language.
export const glossary = {
  label: 'Glossary',
  title: 'The vocabulary, in plain language.',
  terms: [
    { term: 'Reachability', def: 'Whether a weak operation can actually be triggered from an entry point such as an API route.' },
    { term: 'Taint analysis', def: 'Tracking untrusted input as it flows through code to see if it reaches a sensitive operation (a sink).' },
    { term: 'Call graph', def: 'A map of which functions call which, across layers like controller, service and repository.' },
    { term: 'HNDL', def: 'Harvest Now, Decrypt Later: recording encrypted traffic today to decrypt it with a future quantum computer.' },
    { term: 'PQC', def: 'Post-quantum cryptography: algorithms designed to resist attacks by quantum computers.' },
    { term: 'ML-KEM', def: 'NIST FIPS 203. The standard post-quantum way to agree a shared key.' },
    { term: 'ML-DSA / SLH-DSA', def: 'NIST FIPS 204 and 205. Post-quantum digital signatures, lattice-based and hash-based.' },
    { term: 'Crypto-agility', def: 'Being able to swap algorithms without rewriting the systems that use them.' },
    { term: 'CBOM', def: 'Cryptographic Bill of Materials. A structured inventory of cryptographic assets. Complements an SBOM.' },
    { term: 'OSV', def: 'Open Source Vulnerabilities: the open database Sherlock uses to match dependencies to known CVEs.' },
    { term: 'Static IV', def: 'Reusing the same initialisation vector for encryption, which leaks patterns in the data.' },
    { term: 'IDOR', def: 'Insecure Direct Object Reference: accessing another user’s data by changing an ID.' },
  ],
};

// Closing call to action + contact form (posts to the Node server, /api/contact)
export const closing = {
  title: 'The first step towards cryptographic readiness is visibility.',
  body: 'You cannot assess what you cannot see. Discover your cryptography, investigate your exposure and build the technical foundation for what comes next.',
  primary: { label: 'Scan your repository', href: '#contact' },
  form: {
    title: 'Talk to our team',
    note: 'Tell us about your codebase. We reply within one business day.',
    fields: { name: 'Name', email: 'Work email', company: 'Company', message: 'What would you like to scan or discuss?' },
    interests: ['Scan a repository', 'Enterprise demo', 'Post-quantum readiness', 'Pricing'],
    submit: 'Send message',
    success: 'Thanks. We have your message and will be in touch shortly.',
    error: 'Something went wrong. Please email us instead.',
  },
};

export const footer = {
  line: 'Cryptographic Security Intelligence. AI-powered cryptographic discovery, contextual risk analysis and security investigation for modern codebases.',
  links: [
    { label: 'Platform', href: '#section-2' },
    { label: 'Research', href: '#section-5' },
    { label: 'Regulations', href: '#regulations' },
    { label: 'Trust', href: '#leaders' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
  ],
};

// Regulations page ---------------------------------------------------------
export const regulationsPage = {
  eyebrow: 'Regulations & standards',
  title: 'Post-quantum deadlines',
  lead:
    'Regulators and standards bodies are publishing dates. Sherlock finds the quantum-vulnerable cryptography in your code that those dates apply to.',
  stats: [
    { value: '7', label: 'Jurisdictions tracked' },
    { value: '2025', label: 'First milestone in force' },
    { value: '2035', label: 'Latest published deadline' },
    { value: 'Dec 2026', label: 'Dates last checked' },
  ],
  now: 2026,
  // `type` tells readers how binding each framework is.
  regions: [
    {
      k: 'US', n: 'United States', f: 'NIST IR 8547 · NSA CNSA 2.0', type: 'Standards and federal guidance',
      m: [[2027, 'CNSA 2.0 for new national security buys'], [2030, 'RSA and ECC deprecated'], [2035, 'RSA and ECC disallowed']],
    },
    {
      k: 'CA', n: 'Canada', f: 'Cyber Centre roadmap (ITSM.40.001)', type: 'Government roadmap',
      m: [[2026, 'Departmental migration plans'], [2031, 'High-priority systems migrated'], [2035, 'All systems migrated']],
    },
    {
      k: 'UK', n: 'United Kingdom', f: 'NCSC migration timelines', type: 'National guidance',
      m: [[2028, 'Discovery and migration plan'], [2031, 'Priority migrations done'], [2035, 'Full migration to PQC']],
    },
    {
      k: 'EU', n: 'European Union', f: 'PQC roadmap · DORA · CRA', type: 'Coordinated roadmap; DORA and CRA are binding',
      m: [[2025, 'DORA applies'], [2026, 'Member States start transition'], [2027, 'Cyber Resilience Act fully applies'], [2030, 'High-risk use cases on PQC']],
    },
    {
      k: 'AE', n: 'United Arab Emirates', f: 'National Encryption Policy', type: 'National policy',
      m: [[2025, 'Approved PQC transition plans'], ['Now', 'Automated crypto inventory']],
    },
    {
      k: 'IN', n: 'India', f: 'RBI Q-SAFE · SETU framework', type: 'Expert committee recommendations',
      m: [[2027, 'Foundations and CBOM'], [2028, 'High-priority systems migrated'], [2029, 'Broad PQC adoption']],
    },
    {
      k: 'AU', n: 'Australia', f: 'ASD guidance', type: 'National guidance',
      m: [[2030, 'Stop using RSA, DH, ECDH, ECDSA']],
    },
  ],
  frameworksTitle: 'Different frameworks. One common engineering challenge.',
  frameworksLead:
    'Each framework asks organisations to understand their technology, identify exposure and make informed security decisions. Here is what each one is, how binding it is, and where code-level evidence helps.',
  frameworks: [
    {
      name: 'NIST FIPS 203, 204, 205',
      kind: 'Published technical standards',
      focus: 'Post-quantum algorithms: ML-KEM for key establishment, ML-DSA and SLH-DSA for signatures.',
      why: 'Defines what quantum-vulnerable public-key cryptography should move to.',
      fit: 'Sherlock locates the RSA and ECC that these standards replace.',
      url: 'https://csrc.nist.gov/projects/post-quantum-cryptography',
    },
    {
      name: 'NIST IR 8547',
      kind: 'Transition guidance',
      focus: 'Timelines for deprecating (2030) and disallowing (2035) quantum-vulnerable algorithms.',
      why: 'Sets the clock most other programmes reference.',
      fit: 'A code-level inventory is the input to any migration plan.',
    },
    {
      name: 'RBI Q-SAFE / SETU',
      kind: 'Expert committee recommendations',
      focus: 'Quantum readiness for India’s financial sector: discovery, risk classification, crypto-agility, governance.',
      why: 'Highlights cryptographic dependencies across apps, payment systems, PKI, HSMs and vendors.',
      fit: 'Application-level discovery feeds the wider inventory and risk assessment.',
    },
    {
      name: 'NITI Aayog QRAF',
      kind: 'Risk assessment framework',
      focus: 'Structured identification and prioritisation of quantum-era cryptographic vulnerabilities.',
      why: 'Moves organisations from awareness to evidence-backed assessment.',
      fit: 'Contributes code-level findings. Not a QRAF certification or full assessment tool.',
    },
    {
      name: 'EU DORA (2022/2554)',
      kind: 'Binding regulation, financial entities',
      focus: 'ICT risk management. Delegated Regulation 2024/1774 Art. 6 covers encryption and key management.',
      why: 'Requires documented, risk-based cryptographic controls.',
      fit: 'Supports technical investigation. Does not establish DORA compliance on its own.',
      url: 'https://eur-lex.europa.eu/eli/reg/2022/2554/oj',
    },
    {
      name: 'EU Cyber Resilience Act (2024/2847)',
      kind: 'Binding regulation, digital products',
      focus: 'Secure-by-design, vulnerability handling, SBOMs and security updates.',
      why: 'Manufacturers need visibility into components and vulnerabilities.',
      fit: 'Crypto discovery and OSV dependency analysis add visibility. A crypto inventory complements an SBOM.',
      url: 'https://eur-lex.europa.eu/eli/reg/2024/2847/oj',
    },
  ],
  disclaimer:
    'Sherlock works at the technical layer: cryptographic implementations, application context, dependencies and findings. It does not replace legal interpretation, compliance assessments or governance programmes. Dates summarise public sources and were checked in December 2026.',
  cta: {
    title: 'Know which systems these dates apply to',
    text: 'Sherlock lists the quantum-vulnerable cryptography in your code, so each deadline has an owner and a plan.',
    label: 'Book a demo',
    href: '#contact',
  },
};
