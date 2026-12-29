/* ==========================================================================
   DeveloperBee Plug-and-Play Live Demo & UI Preview Registry
   Add any new separate live demo project (Vercel, Cloudflare Pages, Surge,
   custom domain, or multi-screen UI tour) as a single entry below, then embed
   anywhere with: <section class="db-demo-shell" data-demo-stage data-demo-id="slug"></section>
   ========================================================================== */
window.DB_DEMOS = {
  "revvix": {
    title: "Revvix: App-Free QR Walk-In Loyalty & Expiring Cashier PINs",
    liveUrl: "https://revvix.in",
    displayHost: "revvix.in",
    status: "Live client app",
    iframeAllowed: true,
    defaultViewport: "mobile",
    poster: "/static/photo/ecoms.webp",
    video: "/assets/videos/revvix.mp4",
    screens: [
      { label: "20s QR Check-In", src: "/static/photo/ecoms.webp", caption: "Browser QR check-in with SMS OTP and EN/HI/MR DPDP consent with zero app-store install drop-off." },
      { label: "Feedback Router", src: "/static/photo/crm.webp", caption: "Anti-gating 1 to 5 star feedback router that escalates 1 to 3 star complaints privately to the owner." },
      { label: "5-Min Cashier PIN", src: "/static/photo/resto.webp", caption: "Time-bound 6-digit cashier unlock PIN blocks screenshot replay fraud at checkout." }
    ],
    sprintPriceInr: "₹35,000 to ₹60,000",
    sprintPriceUsd: "$420 to $720",
    sprintTimeline: "2 to 3 weeks",
    stack: ["Next.js", "SMS OTP", "DPDP Consent", "Edge CDN"],
    whatsappText: "Hi Sharvil, I tested the live Revvix preview on DeveloperBee and want a similar web/PWA build scoped."
  },

  "metrocardz": {
    title: "MetroCardz: Custom NFC Card E-Commerce, ROI Calculator & Merchant POS",
    liveUrl: "https://metrocardz.com",
    displayHost: "metrocardz.com",
    status: "Live client platform",
    iframeAllowed: true,
    defaultViewport: "desktop",
    poster: "/static/photo/ecom2.webp",
    screens: [
      { label: "NFC Storefront", src: "/static/photo/ecom2.webp", caption: "B2B custom PVC/NFC card storefront with instant tier pricing and Mumbai local SEO." },
      { label: "Merchant POS", src: "/static/photo/buisanalytics.webp", caption: "Merchant login and zero-login QR loyalty balance lookup." }
    ],
    sprintPriceInr: "₹28,000 to ₹60,000",
    sprintPriceUsd: "$340 to $720",
    sprintTimeline: "2 to 4 weeks",
    stack: ["Next.js", "B2B POS", "QR Lookup", "Local SEO"],
    whatsappText: "Hi Sharvil, I explored MetroCardz on DeveloperBee and want a fast e-commerce or B2B platform."
  },

  "rewio": {
    title: "Rewio: Installable Digital Stamp Card PWA",
    liveUrl: "https://rewio.in",
    displayHost: "rewio.in",
    status: "Live client PWA",
    iframeAllowed: true,
    defaultViewport: "mobile",
    poster: "/static/photo/ad1.webp",
    screens: [
      { label: "Digital Stamp Card", src: "/static/photo/ad1.webp", caption: "Standalone home-screen PWA stamp card engineered for repeat cafe, salon, and retail visits." }
    ],
    sprintPriceInr: "₹25,000 to ₹55,000",
    sprintPriceUsd: "$300 to $680",
    sprintTimeline: "2 to 3 weeks",
    stack: ["PWA", "Web Manifest", "Mobile Retention"],
    whatsappText: "Hi Sharvil, I saw the live Rewio PWA on DeveloperBee and want a customer mobile web app."
  },

  "akhandelite": {
    title: "Techton Akhand The Elite: MahaRERA Real Estate Launch Platform",
    liveUrl: "https://akhandelite.in",
    displayHost: "akhandelite.in",
    status: "Live client site",
    iframeAllowed: true,
    defaultViewport: "desktop",
    poster: "/static/photo/brand.webp",
    screens: [
      { label: "Tower Launch Hero", src: "/static/photo/brand.webp", caption: "Sub-second MahaRERA project showcase for three G+33 residential towers with instant WhatsApp lead capture." }
    ],
    sprintPriceInr: "₹18,000 to ₹45,000",
    sprintPriceUsd: "$220 to $550",
    sprintTimeline: "1 to 2 weeks",
    stack: ["Edge Hosting", "MahaRERA", "Lead Routing"],
    whatsappText: "Hi Sharvil, I inspected akhandelite.in via DeveloperBee and need a high-converting launch website."
  },

  "skinterios": {
    title: "Saikrupa Interios: Interior Architecture Portfolio & Local SEO Lead Engine",
    liveUrl: "https://skinterios.com",
    displayHost: "skinterios.com",
    status: "Live client site",
    iframeAllowed: true,
    defaultViewport: "desktop",
    poster: "/static/photo/ad2.webp",
    screens: [
      { label: "Studio Showcase", src: "/static/photo/ad2.webp", caption: "Responsive interior design showcase engineered for Mumbai search visibility and consultation enquiries." }
    ],
    sprintPriceInr: "₹15,000 to ₹35,000",
    sprintPriceUsd: "$180 to $420",
    sprintTimeline: "1 to 2 weeks",
    stack: ["Fast Web", "Local SEO", "GEO Schema"],
    whatsappText: "Hi Sharvil, I saw Skinterios.com built by DeveloperBee and want a fast website for my business."
  },

  "intelliops": {
    title: "IntelliOps: Real Estate & Construction AI Operating System",
    liveUrl: "https://sainath-intelliops.surge.sh",
    displayHost: "sainath-intelliops.surge.sh",
    status: "Live interactive demo",
    iframeAllowed: true,
    defaultViewport: "desktop",
    poster: "/static/intelops.webp",
    video: "/assets/videos/intelliops.mp4",
    screens: [
      { label: "11-Dept MD Briefing", src: "/static/intelops.webp", caption: "Monitors 11 site departments 24/7 with cash-flow ledger, RERA checks, and one daily MD briefing." },
      { label: "Lead & Site Telemetry", src: "/static/photo/crm.webp", caption: "WhatsApp lead qualification paired with GPS site attendance and material tracking." }
    ],
    sprintPriceInr: "₹1,50,000 to ₹4,00,000",
    sprintPriceUsd: "$1,800 to $4,800",
    sprintTimeline: "4 to 8 weeks",
    stack: ["Multi-Agent OS", "Finance Ledger", "WhatsApp + ERP"],
    whatsappText: "Hi Sharvil, I tested the live IntelliOps demo and want to scope a custom operations system."
  },

  "hireiq": {
    title: "HireIQ (TalentOS): 500-CV AI Candidate Screener & Rubric Scorecard",
    liveUrl: "",
    displayHost: "developerbee.online/projects/hireiq",
    status: "Interactive UI tour",
    iframeAllowed: false,
    defaultViewport: "desktop",
    poster: "/static/hire.webp",
    screens: [
      { label: "500-CV Batch Ranking", src: "/static/hire.webp", caption: "Scores 500 PDF/Word resumes against fixed role rubrics in 8 minutes and books top-20 interviews." },
      { label: "Partner Interview Brief", src: "/static/photo/ai1.webp", caption: "Extracts Indian credentials, GPA, and CRM skills into a structured 1-page interviewer memo." }
    ],
    sprintPriceInr: "₹65,000 to ₹1,50,000",
    sprintPriceUsd: "$790 to $1,800",
    sprintTimeline: "2 to 4 weeks",
    stack: ["Resume Parser", "Rubric Scorer", "WhatsApp Scheduler"],
    whatsappText: "Hi Sharvil, I explored HireIQ and want to deploy a private resume screening workflow."
  },

  "bizbot": {
    title: "BizBot: 24/7 WhatsApp & Hinglish Voice AI Lead Concierge",
    liveUrl: "",
    displayHost: "developerbee.online/projects/bizbot",
    status: "Interactive UI tour",
    iframeAllowed: false,
    defaultViewport: "desktop",
    poster: "/static/biz.webp",
    video: "/assets/videos/bizbot.mp4",
    screens: [
      { label: "WhatsApp Lead & Order Flow", src: "/static/biz.webp", caption: "Replies to inbound inquiries in under 2 seconds, qualifies budget, sends Razorpay links, and syncs Zoho or Sheets." },
      { label: "Hinglish Voice Qualifier", src: "/static/photo/chatbot.webp", caption: "Natural Hindi and English outbound/inbound voice qualification with instant human closer handoff." }
    ],
    sprintPriceInr: "₹65,000 to ₹1,45,000",
    sprintPriceUsd: "$790 to $1,750",
    sprintTimeline: "2 to 4 weeks",
    stack: ["WhatsApp API", "Hinglish Voice", "CRM MCP"],
    whatsappText: "Hi Sharvil, I want a 24/7 WhatsApp or voice AI agent like BizBot wired to our leads."
  },

  "lexai": {
    title: "LexAI: 45-Second Contract Risk & DPDP Clause Reviewer",
    liveUrl: "",
    displayHost: "developerbee.online/projects/lexai",
    status: "Interactive UI tour",
    iframeAllowed: false,
    defaultViewport: "desktop",
    poster: "/static/law.webp",
    screens: [
      { label: "22-Rule Clause Redline", src: "/static/law.webp", caption: "Scans 40+ page vendor and client agreements in 45 seconds for uncapped liability and missing breach notices." },
      { label: "CA & Legal Partner Memo", src: "/static/photo/ai3.webp", caption: "Exports plain-English risk summaries mapped to Indian Contract Act and DPDP Act 2023 controls." }
    ],
    sprintPriceInr: "₹75,000 to ₹1,95,000",
    sprintPriceUsd: "$900 to $2,400",
    sprintTimeline: "3 to 5 weeks",
    stack: ["Private RAG", "DPDP Masking", "Audit Log"],
    whatsappText: "Hi Sharvil, I saw LexAI and want to automate document or contract review securely."
  },

  "healthops": {
    title: "HealthOps: Clinical Reception, Slot Triage & Patient Flow OS",
    liveUrl: "",
    displayHost: "developerbee.online/projects/healthops",
    status: "Interactive UI tour",
    iframeAllowed: false,
    defaultViewport: "desktop",
    poster: "/static/photo/proj-healthops.webp",
    screens: [
      { label: "Clinic Triage & Reminders", src: "/static/photo/proj-healthops.webp", caption: "Automates WhatsApp appointment slots, intake forms, and post-visit follow-ups with DPDP patient privacy." },
      { label: "Doctor Schedule Desk", src: "/static/photo/crm.webp", caption: "Unified front-desk queue view cutting clinic phone congestion and missed appointments." }
    ],
    sprintPriceInr: "₹65,000 to ₹1,65,000",
    sprintPriceUsd: "$790 to $2,000",
    sprintTimeline: "2 to 4 weeks",
    stack: ["Clinic CRM", "WhatsApp Reminders", "DPDP Privacy"],
    whatsappText: "Hi Sharvil, I explored HealthOps and want an appointment and patient workflow system."
  },

  "fraudshield": {
    title: "FraudShield: App/LLM VAPT, MCP Guardrails & DPDP Security Suite",
    liveUrl: "",
    displayHost: "developerbee.online/projects/fraudshield",
    status: "Security lab preview",
    iframeAllowed: false,
    defaultViewport: "desktop",
    poster: "/static/fraud.webp",
    screens: [
      { label: "Prompt-Injection & RBAC Firewall", src: "/static/fraud.webp", caption: "Blocks prompt-injection data exfiltration, enforces scoped MCP tokens, and anchors tamper-proof logs." },
      { label: "DPDP & CERT-In Audit Report", src: "/static/forincins.webp", caption: "Actionable exploit proof-of-concepts paired with remediation pull requests for SaaS and fintech teams." }
    ],
    sprintPriceInr: "₹55,000 to ₹1,80,000",
    sprintPriceUsd: "$650 to $2,200",
    sprintTimeline: "2 to 3 weeks",
    stack: ["App/API VAPT", "LLM Red-Team", "DPDP & ISO 27001"],
    whatsappText: "Hi Sharvil, I need a web, API, or AI security audit for our product."
  },

  "tallybridge-mcp": {
    title: "TallyBridge MCP: Read-Guarded TallyPrime & GST Reconciliation Connector",
    liveUrl: "",
    displayHost: "developerbee.online/projects/tallybridge-mcp",
    status: "Reference architecture",
    iframeAllowed: false,
    defaultViewport: "desktop",
    poster: "/assets/screens/tallybridge-mcp-ui.jpg",
    video: "/assets/videos/tallybridge-mcp.mp4",
    screens: [
      { label: "Tally XML to WhatsApp Query", src: "/assets/screens/tallybridge-mcp-ui.jpg", caption: "Query live receivables, stock, and GSTR-2B mismatches over TallyPrime XML with human approval before ledger writes." }
    ],
    sprintPriceInr: "₹65,000 to ₹1,65,000",
    sprintPriceUsd: "$790 to $2,000",
    sprintTimeline: "3 to 5 weeks",
    stack: ["TallyPrime XML", "Scoped MCP", "Human Write Gate"],
    whatsappText: "Hi Sharvil, I want to connect Tally or our billing ERP with WhatsApp/AI dashboards."
  },

  "mcp-attack-lab": {
    title: "MCP Attack Lab: Prompt Injection, Tool Poisoning & Fixed Reference Harness",
    liveUrl: "",
    displayHost: "developerbee.online/projects/mcp-attack-lab",
    status: "Red-team reference build",
    iframeAllowed: false,
    defaultViewport: "desktop",
    poster: "/assets/screens/mcp-attack-lab-ui.jpg",
    video: "/assets/videos/mcp-attack-lab.mp4",
    screens: [
      { label: "Vulnerable vs Hardened MCP", src: "/assets/screens/mcp-attack-lab-ui.jpg", caption: "Side-by-side demonstration of tool poisoning, schema hash pinning, and DPDP PII redaction." }
    ],
    sprintPriceInr: "₹55,000 to ₹1,80,000",
    sprintPriceUsd: "$650 to $2,200",
    sprintTimeline: "2 to 3 weeks",
    stack: ["MCP Red-Team", "Schema Pinning", "Audit Trail"],
    whatsappText: "Hi Sharvil, I reviewed MCP Attack Lab and want to schedule an AI/API security audit."
  },

  "private-agent-workspace": {
    title: "Private Agent Workspace: Zero-Retention VPC & Self-Hosted SLM Suite",
    liveUrl: "",
    displayHost: "developerbee.online/projects/private-agent-workspace",
    status: "Security reference build",
    iframeAllowed: false,
    defaultViewport: "desktop",
    poster: "/static/forincins.webp",
    video: "/assets/videos/private-agent-workspace.mp4",
    screens: [
      { label: "Air-Gapped VPC Agent Desk", src: "/static/forincins.webp", caption: "Self-hosted open-weight SLMs with RBAC policy enforcement and zero third-party model retention." }
    ],
    sprintPriceInr: "₹95,000 to ₹2,80,000",
    sprintPriceUsd: "$1,150 to $3,400",
    sprintTimeline: "3 to 6 weeks",
    stack: ["Private VPC", "Quantized SLM", "RBAC + Audit"],
    whatsappText: "Hi Sharvil, I want a Private Agent Workspace with zero external data retention."
  },

  "itc-rakshak-agent": {
    title: "ITC Rakshak Agent: GST Reconciliation & Vendor Compliance Guard",
    liveUrl: "",
    displayHost: "developerbee.online/projects/itc-rakshak-agent",
    status: "AI + Finance Guard",
    iframeAllowed: false,
    defaultViewport: "desktop",
    poster: "/assets/screens/itc-rakshak-agent-ui.jpg",
    video: "/assets/videos/itc-rakshak-agent.mp4",
    screens: [
      { label: "GSTR-2B Mismatch Desk", src: "/assets/screens/itc-rakshak-agent-ui.jpg", caption: "Automated ITC claim verification, vendor risk scoring, and human-approved follow-up drafts." }
    ],
    sprintPriceInr: "₹65,000 to ₹1,65,000",
    sprintPriceUsd: "$790 to $2,000",
    sprintTimeline: "2 to 4 weeks",
    stack: ["GST / GSTR-2B", "Scoped MCP", "Audit Trail"],
    whatsappText: "Hi Sharvil, I saw ITC Rakshak Agent and want to automate GST/compliance verification."
  },

  "payops-guard": {
    title: "PayOps Guard: Payout Anomaly Firewall & Dual-Approval Agent",
    liveUrl: "",
    displayHost: "developerbee.online/projects/payops-guard",
    status: "FinTech Security",
    iframeAllowed: false,
    defaultViewport: "desktop",
    poster: "/static/fraud.webp",
    video: "/assets/videos/payops-guard.mp4",
    screens: [
      { label: "Payout Policy Firewall", src: "/static/fraud.webp", caption: "Real-time anomaly scoring, velocity limits, and cryptographic human sign-off before disbursements." }
    ],
    sprintPriceInr: "₹85,000 to ₹2,40,000",
    sprintPriceUsd: "$1,050 to $2,900",
    sprintTimeline: "3 to 5 weeks",
    stack: ["FinOps Guard", "RBI / DPDP", "HITL Approval"],
    whatsappText: "Hi Sharvil, I want PayOps Guard anomaly and approval controls for our payment flows."
  },

  "whatsapp-crm-lead-agent": {
    title: "WhatsApp CRM Lead Agent: 140ms Qualifier & Site-Visit Scheduler",
    liveUrl: "",
    displayHost: "developerbee.online/projects/whatsapp-crm-lead-agent",
    status: "Live Production Agent",
    iframeAllowed: false,
    defaultViewport: "desktop",
    poster: "/assets/screens/whatsapp-crm-lead-agent-ui.jpg",
    video: "/assets/videos/whatsapp-crm-lead-agent.mp4",
    screens: [
      { label: "WhatsApp CRM Pipeline", src: "/assets/screens/whatsapp-crm-lead-agent-ui.jpg", caption: "Qualifies inbound leads in 140ms, masks PII, and books calendar slots via scoped CRM MCP." }
    ],
    sprintPriceInr: "₹65,000 to ₹1,50,000",
    sprintPriceUsd: "$790 to $1,800",
    sprintTimeline: "2 to 4 weeks",
    stack: ["WhatsApp API", "CRM MCP", "DPDP Masking"],
    whatsappText: "Hi Sharvil, I want a WhatsApp CRM Lead Agent wired to our sales pipeline."
  },

  "agentops-console": {
    title: "AgentOps Console: Live Token Burn, RBAC Policy & Tool Call Telemetry",
    liveUrl: "",
    displayHost: "developerbee.online/projects/agentops-console",
    status: "Observability Suite",
    iframeAllowed: false,
    defaultViewport: "desktop",
    poster: "/static/photo/buisanalytics.webp",
    video: "/assets/videos/agentops-console.mp4",
    screens: [
      { label: "Agent Telemetry & RBAC", src: "/static/photo/buisanalytics.webp", caption: "Unified observability for multi-agent tool calls, latency, token budgets, and policy denials." }
    ],
    sprintPriceInr: "₹75,000 to ₹1,95,000",
    sprintPriceUsd: "$900 to $2,400",
    sprintTimeline: "2 to 4 weeks",
    stack: ["AgentOps", "RBAC Logs", "Cost Guardrails"],
    whatsappText: "Hi Sharvil, I want an AgentOps Console to monitor and govern our AI agents."
  },

  "edge-iot": {
    title: "Gateway Edge AI & Tamper-Proof Telemetry",
    liveUrl: "",
    displayHost: "developerbee.online/services/iot-edge-ai",
    status: "Hardware + ML preview",
    iframeAllowed: false,
    defaultViewport: "desktop",
    poster: "/static/traffic.webp",
    screens: [
      { label: "Sub-10ms Edge Vision & Vibration", src: "/static/traffic.webp", caption: "On-gateway YOLOv8 and sensor anomaly detection running locally without runaway cloud inference bills." },
      { label: "Field & Krishi Advisory", src: "/static/krishiai.webp", caption: "2nd Place National Hackathon winner: regional-language computer vision advisory over low-bandwidth links." }
    ],
    sprintPriceInr: "₹95,000 to ₹2,90,000",
    sprintPriceUsd: "$1,150 to $3,500",
    sprintTimeline: "4 to 8 weeks",
    stack: ["Edge ML", "mTLS Telemetry", "Merkle Audit Logs"],
    whatsappText: "Hi Sharvil, we want to scope an IoT, computer vision, or custom hardware-software pilot."
  }
};
