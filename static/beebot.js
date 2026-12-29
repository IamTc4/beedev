/* ========================================================================= */
/* BeeBot AI Chatbot JavaScript Logic (Ask DevBee Voice & TTS Edition) */
/* ========================================================================= */
const __beebotScriptEl = document.currentScript;

document.addEventListener('DOMContentLoaded', () => {
    // Detect base path — works from root or /services/ subdirectory
    const scriptSrc = (__beebotScriptEl && __beebotScriptEl.src) ? __beebotScriptEl.src : '';
    const beePath = (function () {
        if (window.__beebotBase) return window.__beebotBase + 'bee.webp';
        if (scriptSrc && scriptSrc.includes('/static/beebot.js')) {
            return scriptSrc.replace(/\/static\/beebot\.js(?:\?.*)?$/i, '/bee.webp');
        }
        const links = document.querySelectorAll('link[rel=stylesheet]');
        for (let l of links) {
            if (l.href && l.href.includes('/static/')) {
                return l.href.replace(/\/static\/.*$/, '/bee.webp');
            }
        }
        return '/bee.webp';
    })();

    // 1. Create and inject the Chatbot HTML structure dynamically if not present
    if (!document.getElementById('beebot-container')) {
        const botContainer = document.createElement('div');
        botContainer.id = 'beebot-container';
        botContainer.innerHTML = `
            <!-- Floating Trigger Button -->
            <div class="beebot-float-wrapper" id="beebotWrapper">
                <div class="beebot-cta-label" id="beebotCta">Ask DevBee</div>
                <div class="beebot-float-btn" id="beebotTrigger" aria-label="Open AI Chatbot" role="button" tabindex="0">
                    <img src="${beePath}" alt="BeeBot AI" class="beebot-bee-img" width="56" height="56" loading="lazy" />
                </div>
            </div>

            <!-- Chat Window Panel -->
            <div class="beebot-chat-window" id="beebotWindow" aria-hidden="true">
                <!-- Header -->
                <div class="beebot-header">
                    <div class="beebot-profile">
                        <div class="beebot-avatar">
                            <img src="${beePath}" alt="BeeBot AI" class="beebot-bee-img" width="36" height="36" loading="lazy" />
                        </div>
                        <div class="beebot-info">
                            <span class="beebot-name">Ask DevBee AI</span>
                            <span class="beebot-status">Voice &amp; Architecture Co-Pilot</span>
                        </div>
                    </div>
                    <div style="display:flex;align-items:center;gap:6px;">
                        <button type="button" class="beebot-tts-btn" id="beebotTts" aria-label="Toggle voice read-aloud" title="Toggle voice reply" aria-pressed="false">🔊</button>
                        <button class="beebot-close-btn" id="beebotClose" aria-label="Close Chat">&times;</button>
                    </div>
                </div>

                <!-- Messages Area -->
                <div class="beebot-messages" id="beebotMessages">
                    <!-- Dynamic Messages go here -->
                </div>

                <!-- Voice Recording Live Waveform -->
                <div class="beebot-voice-wave" id="beebotVoiceWave" aria-live="polite">
                    <div class="beebot-voice-bars" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
                    <span id="beebotVoiceText">Listening… speak your question</span>
                </div>

                <!-- Suggestion Chips -->
                <div class="beebot-suggestions" id="beebotSuggestions">
                    <button type="button" class="beebot-chip" data-query="MCP Security Audit">MCP Security Audit</button>
                    <button type="button" class="beebot-chip" data-query="Show All Products">Show All Products</button>
                    <button type="button" class="beebot-chip" data-query="Calculate project cost">Calculate ROI</button>
                    <button type="button" class="beebot-chip" data-query="Book NDA Briefing">Book NDA Briefing</button>
                </div>

                <!-- Input Area -->
                <div class="beebot-input-bar">
                    <button type="button" class="beebot-mic-btn" id="beebotMic" aria-label="Record voice message" title="Voice input (Speak)">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>
                    </button>
                    <input type="text" id="beebotInput" aria-label="Ask DevBee a question" placeholder="Ask or record voice..." autocomplete="off" />
                    <button class="beebot-send-btn" id="beebotSend" aria-label="Send Message">
                        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                        </svg>
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(botContainer);
    }

    // 2. DOM Selectors
    const trigger = document.getElementById('beebotTrigger');
    const ctaLabel = document.getElementById('beebotCta');
    const chatWindow = document.getElementById('beebotWindow');
    const closeBtn = document.getElementById('beebotClose');
    const messagesContainer = document.getElementById('beebotMessages');
    const inputField = document.getElementById('beebotInput');
    const sendBtn = document.getElementById('beebotSend');
    const micBtn = document.getElementById('beebotMic');
    const ttsBtn = document.getElementById('beebotTts');
    const voiceWave = document.getElementById('beebotVoiceWave');
    const voiceText = document.getElementById('beebotVoiceText');
    const suggestionsContainer = document.getElementById('beebotSuggestions');

    let ttsEnabled = false;
    const speakReply = (htmlText) => {
        if (!ttsEnabled || !('speechSynthesis' in window)) return;
        try {
            window.speechSynthesis.cancel();
            const tmp = document.createElement('div');
            tmp.innerHTML = htmlText;
            const plain = (tmp.textContent || '').replace(/https?:\/\/\S+/g, '').trim();
            if (!plain) return;
            const u = new SpeechSynthesisUtterance(plain);
            u.lang = 'en-IN';
            u.rate = 1.03;
            window.speechSynthesis.speak(u);
        } catch (_) {}
    };

    if (ttsBtn) {
        ttsBtn.addEventListener('click', () => {
            ttsEnabled = !ttsEnabled;
            ttsBtn.setAttribute('aria-pressed', ttsEnabled ? 'true' : 'false');
            ttsBtn.classList.toggle('is-active', ttsEnabled);
            if (!ttsEnabled && window.speechSynthesis) window.speechSynthesis.cancel();
        });
    }

    if (micBtn && voiceWave) {
        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        let recognition = null;
        let isRecording = false;
        let mediaStream = null;
        let mediaRecorder = null;
        let recStartAt = 0;

        const stopRecUI = () => {
            isRecording = false;
            micBtn.classList.remove('is-recording');
            micBtn.setAttribute('aria-pressed', 'false');
            voiceWave.classList.remove('is-active');
        };

        micBtn.addEventListener('click', async () => {
            if (isRecording) {
                if (recognition) try { recognition.stop(); } catch (_) {}
                if (mediaRecorder && mediaRecorder.state !== 'inactive') {
                    mediaRecorder.stop();
                    return;
                }
                if (mediaStream) mediaStream.getTracks().forEach(t => t.stop());
                stopRecUI();
                return;
            }

            if (SpeechRec) {
                recognition = new SpeechRec();
                recognition.lang = 'en-IN';
                recognition.interimResults = true;
                recognition.maxAlternatives = 1;
                isRecording = true;
                micBtn.classList.add('is-recording');
                micBtn.setAttribute('aria-pressed', 'true');
                voiceWave.classList.add('is-active');
                if (voiceText) voiceText.textContent = 'Listening… speak your question';

                recognition.onresult = (ev) => {
                    let finalTxt = '';
                    let interimTxt = '';
                    for (let i = 0; i < ev.results.length; i++) {
                        const res = ev.results[i];
                        if (res.isFinal) finalTxt += res[0].transcript;
                        else interimTxt += res[0].transcript;
                    }
                    inputField.value = (finalTxt + interimTxt).trim();
                    const last = ev.results[ev.results.length - 1];
                    if (last && last.isFinal && inputField.value.trim()) {
                        stopRecUI();
                        handleMessageSubmit();
                    }
                };
                recognition.onerror = (ev) => {
                    const msg = ev && ev.error === 'not-allowed'
                        ? 'Mic permission blocked — allow mic in browser settings'
                        : (ev && ev.error === 'no-speech' ? 'No speech detected — try again' : 'Voice input unavailable');
                    if (voiceText) voiceText.textContent = msg;
                    setTimeout(stopRecUI, 1600);
                };
                recognition.onend = () => {
                    const hadActive = isRecording;
                    stopRecUI();
                    if (hadActive && inputField.value.trim()) handleMessageSubmit();
                };
                recognition.start();
            } else if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
                try {
                    mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
                    mediaRecorder = new MediaRecorder(mediaStream);
                    const chunks = [];
                    recStartAt = Date.now();
                    isRecording = true;
                    micBtn.classList.add('is-recording');
                    micBtn.setAttribute('aria-pressed', 'true');
                    voiceWave.classList.add('is-active');
                    if (voiceText) voiceText.textContent = 'Recording voice note… click mic to attach';
                    mediaRecorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
                    mediaRecorder.onstop = () => {
                        if (mediaStream) mediaStream.getTracks().forEach(t => t.stop());
                        const secs = Math.max(1, Math.round((Date.now() - recStartAt) / 1000));
                        const blob = new Blob(chunks, { type: mediaRecorder.mimeType || 'audio/webm' });
                        const audioUrl = URL.createObjectURL(blob);
                        appendMessage(`🎙️ Voice note recorded (${secs}s):<br><audio controls src="${audioUrl}" style="width:100%;max-width:240px;margin-top:6px;height:32px;"></audio><br>Type a quick keyword or <a href="https://cal.com/developerbee/secret" target="_blank" rel="noopener">book a 30-min audit</a>.`, 'bot');
                        stopRecUI();
                    };
                    mediaRecorder.start(500);
                } catch (_) {
                    if (voiceText) voiceText.textContent = 'Microphone access blocked';
                    voiceWave.classList.add('is-active');
                    setTimeout(stopRecUI, 1500);
                }
            }
        });
    }

    // Session Storage Keys
    const MSG_STORAGE_KEY = 'beebot_chat_html';
    const HIST_STORAGE_KEY = 'beebot_chat_history';

    let initialGreetDone = false;
    let conversationHistory = [];

    // 3. Conversation Database (Offline Knowledge Base Fallback)
    const responses = {
        default: "I'm not sure I fully understand. Could you rephrase your question, or ask about our core systems like IntelliOps, LexAI, FraudShield, BizBot, or HireIQ?",
        greeting: "Hello there! I'm BeeBot, DeveloperBee's AI co-pilot. I can tell you about our AI solutions, explain our vertical operating systems, or help you book a consultation. What are you building today?",
        systems: "DeveloperBee builds customized **Industry Operating Systems** combining AI agents, automation, cybersecurity, and data analysis. Our top featured products are:<br>• **IntelliOps**: Real Estate & Construction OS<br>• **LexAI**: CA Firm & Legal Document Audit OS<br>• **FraudShield**: Automated Vulnerability Scanner & Cybersecurity OS<br>• **BizBot**: Outbound Hinglish Voice AI calling agent<br>• **HealthOps**: Smart Dental & Healthcare Scheduling OS<br>• **HireIQ**: HR AI-Screening & Recruitment OS",
        intelliops: "**IntelliOps** is our Real Estate Operating System designed for builders like Sainath Developers. It replaces disjointed tools with role-specific modules (Accounts ledger AI, Sales lead CRM pipeline, GPS material delivery tracking, and Legal RERA compliance) and features FinanceGPT and BoardGPT live dashboards. It saves teams 20+ hours weekly.",
        lexai: "**LexAI** is an AI Contract Intelligence platform specifically built for Indian CA and Law firms. It reads complex vendor, lease, or employment agreements in 45 seconds, flags 22 key risk categories (based on Indian Contract Act 1872), highlights missing clauses, and compiles a branded client risk memo to secure your retainers.",
        fraudshield: "**FraudShield** (SecureAI) is an automated web vulnerability scanner and risk assessment tool. Inputting your startup's domain initiates instant OSINT recon, subdomain discovery, and Nmap port scanning. It delivers a comprehensive risk score and remediation report tagged directly to DPDP Act, RBI, and CERT-In compliance requirements.",
        bizbot: "**BizBot** is an outbound Hinglish Voice AI dialing assistant. Built for scale, it handles 1,00,000+ lead qualification calls per month (like we did for Imagica coupon sales). It qualifies prospect interest autonomously and transfers warm leads to human closers, slashing acquisition costs by up to 70%.",
        hireiq: "**HireIQ** (TalentOS) is our AI-powered human resources and candidate screening platform. It automates high-volume resume parsing, structures interview feedback templates, and conducts automated scoring for roles (sales, article clerks, engineers) to streamline hiring decisions.",
        healthops: "**HealthOps** (DentaFlow AI) is a dental and healthcare clinical operations dashboard. It integrates a 3-click patient-facing mobile booking site, a 24/7 AI talking receptionist, treatment history charting, and automated waitlist slots fill-up to prevent missed patient revenue.",
        cost: "Engagement pricing is structured in dual currency (INR / USD) across our 4 engineering pillars: Autonomous AI Agents & MCP setups start from **₹65,000 ($790)**, AI & Agentic Cybersecurity audits from **₹55,000 ($650)**, Edge AI + IoT pilots from **₹95,000 ($1,150)**, and Blockchain Provenance builds from **₹1,10,000 ($1,300)**. SME Web, App & GEO Launchpad packages are on our <a href='pricing.html' style='color:#5FF7FF;text-decoration:underline;'>Pricing Page</a>.",
        call: "Book the right track on Cal.com: <a href='https://cal.com/developerbee/30min' target='_blank' rel='noopener' style='color:#5FF7FF;text-decoration:underline;'>Free 30-Min AI Agent & Security Audit</a>, <a href='https://cal.com/developerbee/secret' target='_blank' rel='noopener' style='color:#5FF7FF;text-decoration:underline;'>Confidential NDA Architecture Briefing</a>, or <a href='https://cal.com/developerbee/15min' target='_blank' rel='noopener' style='color:#5FF7FF;text-decoration:underline;'>15-Min Web & GEO Discovery</a>. You can also reach <a href='mailto:hello@developerbee.online' style='color:#5FF7FF;text-decoration:underline;'>hello@developerbee.online</a> or visit our <a href='contact.html' style='color:#5FF7FF;text-decoration:underline;'>Contact Page</a>.",
        team: "DeveloperBee is led by founder **Sharvil More — B.Tech CSE (Cyber Security, Blockchain, IoT) + Diploma in Data Science**, combining AI/ML systems engineering with security-first architecture."
    };

    // System Prompt for Gemini API
    const SYSTEM_PROMPT = `
You are BeeBot, the friendly, professional, and highly capable AI assistant for DeveloperBee (https://developerbee.online).
DeveloperBee is a secure AI Systems, Cybersecurity & Edge Engineering Studio based in Mumbai, India, serving US, UK, Singapore, and Indian businesses, founded by Sharvil More — B.Tech CSE (Cyber Security, Blockchain, IoT) + Diploma in Data Science.

DeveloperBee specializes in 4 flagship engineering pillars (plus a secondary SME Web, App & GEO Launchpad):
1. **Autonomous AI Agents & MCP Integration**: Multi-Agent Business Ops wired into CRMs/ERPs, Custom MCP Servers & RAG with human-in-the-loop guardrails, and Cost-Optimized Small/Open-Weight Models (SLMs).
2. **AI & Agentic Cybersecurity**: AI/LLM Security & Red Teaming, prompt-injection audits, MCP credential/RBAC hardening, DLP guardrails, SME Zero-Trust & DevSecOps, and Post-Quantum Cryptography (PQC) Readiness Audits.
3. **Edge AI + IoT Smart Systems**: Predictive Maintenance & Edge ML on gateways, IoT Security Hardening, device identity, and encrypted OT/edge telemetry.
4. **Blockchain Provenance & Trust Layers**: Tamper-Proof Audit & Supply Chain Logs anchoring IoT/AI records on-chain, Digital Provenance & Smart Contracts for goods, warranties, ESG, and pharma.
5. **High-Speed Web, Apps & GEO (Launchpad)**: Conversion-focused Next.js web/mobile apps + Generative Engine Optimization (GEO) for ChatGPT, Perplexity, and Google AI Overviews.

Cal.com Booking Tracks:
- Free 30-Min AI Agent & Security Readiness Audit: https://cal.com/developerbee/30min
- Confidential Enterprise / NDA Architecture Briefing (Cybersecurity, PQC, Blockchain & IoT): https://cal.com/developerbee/secret
- Quick Discovery / Web & GEO Launchpad: https://cal.com/developerbee/15min

Key Guidelines for Responses:
- Keep your responses concise, clear, and engaging (usually 2-4 sentences max per message, unless giving lists or specific product details).
- Always use standard HTML anchor tags for links. Do NOT use markdown syntax like [text](url) because the UI renders innerHTML.
- Examples of links to use:
  - Free 30-min AI & Security Audit: <a href="https://cal.com/developerbee/30min" target="_blank" rel="noopener" style="color:#5FF7FF;text-decoration:underline;">Book 30-Min Audit</a>
  - Confidential NDA Briefing: <a href="https://cal.com/developerbee/secret" target="_blank" rel="noopener" style="color:#5FF7FF;text-decoration:underline;">NDA Briefing</a>
  - Contact Page: <a href="/contact" style="color:#5FF7FF;text-decoration:underline;">Contact Page</a>
  - About our team and company: <a href="/about" style="color:#5FF7FF;text-decoration:underline;">About Us</a>
  - Founder Sharvil More's profile: <a href="/sharvil" style="color:#5FF7FF;text-decoration:underline;">Sharvil's Profile</a>
  - Our pricing details: <a href="/pricing" style="color:#5FF7FF;text-decoration:underline;">Pricing Page</a>
  - Our portfolio: <a href="/portfolio" style="color:#5FF7FF;text-decoration:underline;">Portfolio Page</a>
- Use <strong> or <b> tags for bolding key terms.
- Be polite, professional, and act as a representative of DeveloperBee.
- Proactively guide users to book on Cal.com or contact DeveloperBee at hello@developerbee.online or via WhatsApp (+91 7021975373).
- If the user writes in Hindi or Hinglish, feel free to respond in Hindi or Hinglish accordingly.
`;

    // Load persisted chat if it exists
    const loadPersistedChat = () => {
        const savedHtml = sessionStorage.getItem(MSG_STORAGE_KEY);
        const savedHistory = sessionStorage.getItem(HIST_STORAGE_KEY);

        if (savedHtml) {
            messagesContainer.innerHTML = savedHtml;
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
            initialGreetDone = true;
        }
        if (savedHistory) {
            try {
                conversationHistory = JSON.parse(savedHistory);
            } catch (e) {
                console.error("Error parsing saved chatbot history:", e);
                conversationHistory = [];
            }
        }
    };

    // Initialize persisted chat immediately on page load
    loadPersistedChat();

    // 4. Toggle Chat Window
    const toggleChat = () => {
        const isOpen = chatWindow.classList.toggle('open');
        chatWindow.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
        if (isOpen) {
            inputField.focus();
            if (ctaLabel) ctaLabel.classList.add('hidden');
            if (!initialGreetDone) {
                showGreeting();
            }
        } else {
            if (ctaLabel) ctaLabel.classList.remove('hidden');
        }
    };

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && chatWindow.classList.contains('open')) {
            toggleChat();
            trigger.focus();
        }
    });

    trigger.addEventListener('click', toggleChat);
    if (ctaLabel) ctaLabel.addEventListener('click', toggleChat);
    closeBtn.addEventListener('click', toggleChat);

    // Support keyboard trigger
    trigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleChat();
        }
    });

    // 5. Append message helper (XSS-safe for user input)
    const appendMessage = (text, sender) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `beebot-msg ${sender}`;
        if (sender === 'user') {
            msgDiv.textContent = text;
        } else {
            msgDiv.innerHTML = text;
        }
        messagesContainer.appendChild(msgDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        // Persist HTML to sessionStorage (excluding typing indicator)
        sessionStorage.setItem(MSG_STORAGE_KEY, messagesContainer.innerHTML);
    };

    // 6. Show typing indicator
    const showTypingIndicator = () => {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'beebot-typing';
        typingDiv.id = 'beebotTyping';
        typingDiv.innerHTML = `
            <span class="beebot-dot"></span>
            <span class="beebot-dot"></span>
            <span class="beebot-dot"></span>
        `;
        messagesContainer.appendChild(typingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    };

    const removeTypingIndicator = () => {
        const indicator = document.getElementById('beebotTyping');
        if (indicator) indicator.remove();
    };

    // 7. Initial Greeting (Instant for crisp UX; typing animation reserved for replies)
    const showGreeting = () => {
        initialGreetDone = true;
        appendMessage(responses.greeting, 'bot');
    };

    // Helper: Simple Markdown formatting for Gemini responses
    const formatMarkdown = (text) => {
        if (!text) return '';
        let formatted = text;

        // Bold: **text** -> <strong>text</strong>
        formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

        // Italic: *text* -> <em>text</em>
        formatted = formatted.replace(/\*(.*?)\*/g, '<em>$1</em>');

        // Lists: Parse lines starting with - or * into ul/li
        const lines = formatted.split('\n');
        let inList = false;
        const processedLines = lines.map(line => {
            const trimmed = line.trim();
            // Handle bullet points
            if (trimmed.startsWith('- ') || trimmed.startsWith('• ') || (trimmed.startsWith('* ') && !trimmed.endsWith('*'))) {
                const content = trimmed.replace(/^[-•*]\s+/, '');
                let prefix = '';
                if (!inList) {
                    inList = true;
                    prefix = '<ul style="margin-left: 1.25rem; margin-top: 0.25rem; margin-bottom: 0.25rem;">';
                }
                return prefix + `<li style="margin-bottom: 0.25rem;">${content}</li>`;
            } else {
                let suffix = '';
                if (inList) {
                    inList = false;
                    suffix = '</ul>';
                }
                return suffix + line;
            }
        });
        if (inList) {
            processedLines[processedLines.length - 1] += '</ul>';
        }
        formatted = processedLines.join('\n');

        // Convert double returns to paragraph breaks, single to br
        formatted = formatted.replace(/\n/g, '<br>');
        formatted = formatted.replace(/(<br>){3,}/g, '<br><br>');

        return formatted;
    };

    // Helper: Call secure backend proxy (/api/chat) so no API keys are exposed in client JS
    const callGeminiAPI = async (history) => {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: history.slice(-12),
                systemPrompt: SYSTEM_PROMPT
            })
        });

        if (!response.ok) {
            throw new Error(`Chat API HTTP Error: ${response.status}`);
        }

        const data = await response.json();
        if (data && data.reply) {
            return data.reply;
        }
        throw new Error("Invalid chat proxy response format");
    };

    // Fallback Offline NLP Keyword Matcher (always works locally & without API keys)
    const generateOfflineResponse = (userQuery) => {
        const query = userQuery.toLowerCase();
        if (query.includes('hi') || query.includes('hello') || query.includes('hey') || query.includes('greet')) {
            return responses.greeting;
        } else if (query.includes('mcp') && (query.includes('attack') || query.includes('security') || query.includes('red') || query.includes('pentest'))) {
            return "**MCP Attack Lab** is our Model Context Protocol penetration testing & prompt-injection defense workbench. It pairs a deliberately vulnerable MCP server with SHA-256 manifest pinning and DLP masking. <a href='/projects/mcp-attack-lab' style='color:#5FF7FF;text-decoration:underline;'>Open MCP Attack Lab</a>";
        } else if (query.includes('tally')) {
            return "**TallyBridge MCP** bridges TallyPrime's local XML gateway to AI workflows with read-only queries, human approval for ledger writes, and JSONL audit logs. <a href='/projects/tallybridge-mcp' style='color:#5FF7FF;text-decoration:underline;'>Open TallyBridge MCP</a>";
        } else if (query.includes('itc') || query.includes('gstr') || query.includes('ims')) {
            return "**ITC Rakshak Agent** automates GSTR-2B vs. purchase register reconciliation with vendor WhatsApp follow-ups and a human-approval gate before IMS actions. <a href='/projects/itc-rakshak-agent' style='color:#5FF7FF;text-decoration:underline;'>Open ITC Rakshak</a>";
        } else if (query.includes('payops') || query.includes('razorpay') || query.includes('refund') || query.includes('settlement')) {
            return "**PayOps Guard** reconciles Razorpay/Zoho settlements and enforces amount-cap + human confirmation guardrails on refunds. <a href='/projects/payops-guard' style='color:#5FF7FF;text-decoration:underline;'>Open PayOps Guard</a>";
        } else if (query.includes('system') || query.includes('portfolio') || query.includes('project') || query.includes('work') || query.includes('ops') || query.includes('os')) {
            return responses.systems;
        } else if (query.includes('intelliops') || query.includes('real estate') || query.includes('sainath')) {
            return responses.intelliops;
        } else if (query.includes('lexai') || query.includes('contract') || query.includes('legal') || query.includes('ca ')) {
            return responses.lexai;
        } else if (query.includes('fraudshield') || query.includes('secure') || query.includes('cyber') || query.includes('security')) {
            return responses.fraudshield;
        } else if (query.includes('nda') || query.includes('confidential') || query.includes('secret')) {
            return "Schedule a **Confidential Mutual-NDA Architecture Briefing** directly on <a href='https://cal.com/developerbee/secret' target='_blank' rel='noopener'>Cal.com (cal.com/developerbee/secret)</a>, or message Sharvil on <a href='https://wa.me/917021975373?text=Hi%20DeveloperBee%2C%20I%20would%20like%20a%20Mutual-NDA%20Architecture%20Briefing.' target='_blank' rel='noopener'>WhatsApp (+91 7021975373)</a>.";
        } else if (query.includes('book') || query.includes('contact') || query.includes('consultation') || query.includes('strategy') || query.includes('whatsapp') || query.includes('call')) {
            return responses.call;
        } else if (query.includes('bizbot') || query.includes('imagica') || query.includes('voice') || query.includes('dialing') || query.includes('dialer')) {
            return responses.bizbot;
        } else if (query.includes('hireiq') || query.includes('hr') || query.includes('recruit') || query.includes('talent')) {
            return responses.hireiq;
        } else if (query.includes('healthops') || query.includes('dentaflow') || query.includes('dental') || query.includes('clinic')) {
            return responses.healthops;
        } else if (query.includes('cost') || query.includes('price') || query.includes('pricing') || query.includes('package') || query.includes('fee')) {
            return responses.cost;
        } else if (query.includes('team') || query.includes('sharvil') || query.includes('developerbee')) {
            return responses.team;
        } else {
            return responses.default;
        }
    };

    // 8. Bot Reply Generator (Gemini API with Offline Fallback)
    const generateBotResponse = async (userQuery) => {
        showTypingIndicator();

        // 1. Prepare user message payload
        conversationHistory.push({
            role: 'user',
            parts: [{ text: userQuery }]
        });

        // Limit history size to last 12 messages (6 turns) to prevent payload bloat
        if (conversationHistory.length > 12) {
            conversationHistory = conversationHistory.slice(conversationHistory.length - 12);
        }

        // Save active history payload state
        sessionStorage.setItem(HIST_STORAGE_KEY, JSON.stringify(conversationHistory));

        try {
            const rawBotReply = await callGeminiAPI(conversationHistory);
            const formattedReply = formatMarkdown(rawBotReply);
            removeTypingIndicator();
            appendMessage(formattedReply, 'bot');
            speakReply(formattedReply);

            // Save bot reply to history
            conversationHistory.push({
                role: 'model',
                parts: [{ text: rawBotReply }]
            });
            sessionStorage.setItem(HIST_STORAGE_KEY, JSON.stringify(conversationHistory));
        } catch (error) {
            console.warn("Gemini API call failed, using offline fallback:", error);
            
            const fallbackReply = generateOfflineResponse(userQuery);
            removeTypingIndicator();
            appendMessage(fallbackReply, 'bot');
            speakReply(fallbackReply);

            // Save bot reply to history
            conversationHistory.push({
                role: 'model',
                parts: [{ text: fallbackReply }]
            });
            sessionStorage.setItem(HIST_STORAGE_KEY, JSON.stringify(conversationHistory));
        }
    };

    // 9. Handle Message Submission
    const handleMessageSubmit = () => {
        const text = inputField.value.trim();
        if (!text) return;

        appendMessage(text, 'user');
        inputField.value = '';

        generateBotResponse(text);
    };

    sendBtn.addEventListener('click', handleMessageSubmit);
    inputField.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleMessageSubmit();
        }
    });

    // 10. Handle Suggestion Chips
    suggestionsContainer.addEventListener('click', (e) => {
        const chip = e.target.closest('.beebot-chip');
        if (!chip) return;

        const query = chip.dataset.query;
        const roiSection = document.getElementById('roi-calculator');
        if (query === 'Calculate project cost' && roiSection) {
            toggleChat();
            roiSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            const pillarSelect = document.getElementById('roiPillar');
            if (pillarSelect) pillarSelect.focus({ preventScroll: true });
            return;
        }
        appendMessage(query, 'user');
        generateBotResponse(query);
    });

    // =========================================================================
    // 11. Popup CRO (Exit-Intent Audit Modal + Scroll Slide-In)
    // =========================================================================
    (function initPopupCro() {
        const path = (window.location.pathname || '/').toLowerCase();
        const isExcluded = /\/(contact|pricing-policy|link-in-bio|404)(?:\.html)?$/i.test(path);
        if (isExcluded) return;

        const isExitTarget =
            /\/(pricing|portfolio)(?:\.html)?$/i.test(path) ||
            /\/services\/?$/i.test(path) ||
            /\/services\/.+(?:\.html)?$/i.test(path);
        const isSlideTarget =
            /\/blog(?:\.html)?$/i.test(path) ||
            /\/(blogs|projects)\/.+(?:\.html)?$/i.test(path);

        if (!isExitTarget && !isSlideTarget) return;

        const SESSION_KEY = 'devbee_popup_session_shown';
        const COOLDOWN_KEY = 'devbee_popup_dismissed_until';
        const COOLDOWN_MS = 14 * 24 * 60 * 60 * 1000;

        try {
            if (sessionStorage.getItem(SESSION_KEY) === '1') return;
            const dismissedUntil = parseInt(localStorage.getItem(COOLDOWN_KEY) || '0', 10);
            if (dismissedUntil && Date.now() < dismissedUntil) return;
        } catch (e) {
            // Storage unavailable in restricted browsing; degrade gracefully
        }

        const isCyberPillar = /(cybersecurity|\/security\/|fraudshield)/i.test(path);
        const ctaUrl = isCyberPillar
            ? 'https://cal.com/developerbee/secret'
            : 'https://cal.com/developerbee/30min';

        const trackPopup = (eventName, popupType, url) => {
            try {
                if (
                    window.location.hostname.endsWith('developerbee.online') &&
                    typeof window.gtag === 'function'
                ) {
                    window.gtag('event', eventName, {
                        popup_type: popupType,
                        page_path: window.location.pathname,
                        cta_url: url || ''
                    });
                }
            } catch (e) { /* no-op */ }
        };

        const markSessionShown = () => {
            try { sessionStorage.setItem(SESSION_KEY, '1'); } catch (e) { /* no-op */ }
        };

        const markDismissCooldown = () => {
            try { localStorage.setItem(COOLDOWN_KEY, String(Date.now() + COOLDOWN_MS)); } catch (e) { /* no-op */ }
        };

        const isBeeBotOpen = () => !!(chatWindow && chatWindow.classList.contains('open'));

        let activeEl = null;
        let lastFocus = null;
        let hasTriggered = false;

        const showExitModal = () => {
            if (hasTriggered || isBeeBotOpen()) return;
            hasTriggered = true;
            markSessionShown();
            lastFocus = document.activeElement;

            const backdrop = document.createElement('div');
            backdrop.className = 'db-popup-backdrop';
            backdrop.id = 'dbPopupBackdrop';
            backdrop.innerHTML = `
                <div class="db-popup-modal" role="dialog" aria-modal="true" aria-labelledby="dbPopupTitle">
                    <button type="button" class="db-popup-close" id="dbPopupCloseBtn" aria-label="Close audit popup">&times;</button>
                    <span class="db-popup-eyebrow">${isCyberPillar ? 'Confidential NDA Briefing' : '30-Min Architecture & ROI Audit'}</span>
                    <h2 class="db-popup-title" id="dbPopupTitle">${
                        isCyberPillar
                            ? 'Evaluating AI &amp; Security Hardening?'
                            : 'Need a fast ROI &amp; scope sanity check?'
                    }</h2>
                    <p class="db-popup-copy">${
                        isCyberPillar
                            ? 'Book a private 30-minute threat, red-teaming &amp; PQC architecture briefing under mutual NDA with founder Sharvil More.'
                            : 'Speak directly with founder Sharvil More for a zero-fluff 30-minute technical blueprint and transparent INR/USD scope estimate.'
                    }</p>
                    <div class="db-popup-actions">
                        <a href="${ctaUrl}" target="_blank" rel="noopener" class="db-popup-cta" id="dbPopupCtaBtn">${
                            isCyberPillar ? 'Book Confidential NDA Briefing &rarr;' : 'Book Free 30-Min Audit &rarr;'
                        }</a>
                        <button type="button" class="db-popup-dismiss-link" id="dbPopupNoThanks">No thanks, continue browsing</button>
                    </div>
                </div>
            `;
            document.body.appendChild(backdrop);
            activeEl = backdrop;

            const closeBtn = backdrop.querySelector('#dbPopupCloseBtn');
            const ctaBtn = backdrop.querySelector('#dbPopupCtaBtn');
            const noThanksBtn = backdrop.querySelector('#dbPopupNoThanks');
            const focusables = [closeBtn, ctaBtn, noThanksBtn].filter(Boolean);

            const closeModal = (reason) => {
                backdrop.classList.remove('is-open');
                document.removeEventListener('keydown', onKeyDown);
                markDismissCooldown();
                if (reason) trackPopup('popup_dismiss', 'exit_modal_' + reason, ctaUrl);
                setTimeout(() => {
                    if (backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);
                    if (lastFocus && typeof lastFocus.focus === 'function') {
                        try { lastFocus.focus(); } catch (e) { /* no-op */ }
                    }
                }, 220);
            };

            const onKeyDown = (e) => {
                if (e.key === 'Escape') {
                    e.preventDefault();
                    closeModal('esc');
                    return;
                }
                if (e.key === 'Tab' && focusables.length > 0) {
                    const first = focusables[0];
                    const last = focusables[focusables.length - 1];
                    if (e.shiftKey && document.activeElement === first) {
                        e.preventDefault();
                        last.focus();
                    } else if (!e.shiftKey && document.activeElement === last) {
                        e.preventDefault();
                        first.focus();
                    }
                }
            };

            closeBtn.addEventListener('click', () => closeModal('close_btn'));
            noThanksBtn.addEventListener('click', () => closeModal('no_thanks'));
            backdrop.addEventListener('click', (e) => {
                if (e.target === backdrop) closeModal('backdrop');
            });
            ctaBtn.addEventListener('click', () => {
                markDismissCooldown();
                trackPopup('popup_cta_click', 'exit_modal', ctaUrl);
                closeModal(null);
            });
            document.addEventListener('keydown', onKeyDown);

            requestAnimationFrame(() => {
                backdrop.classList.add('is-open');
                closeBtn.focus();
            });
            trackPopup('popup_impression', 'exit_modal', ctaUrl);
        };

        const showSlideIn = () => {
            if (hasTriggered || isBeeBotOpen()) return;
            hasTriggered = true;
            markSessionShown();

            const card = document.createElement('aside');
            card.className = 'db-slidein';
            card.id = 'dbScrollSlideIn';
            card.setAttribute('role', 'region');
            card.setAttribute('aria-label', 'Engineering Audit Invitation');
            card.innerHTML = `
                <button type="button" class="db-popup-close" id="dbSlideCloseBtn" aria-label="Dismiss audit prompt">&times;</button>
                <span class="db-popup-eyebrow">${isCyberPillar ? 'Confidential NDA Briefing' : '30-Min Engineering Audit'}</span>
                <p class="db-slidein-title">${
                    isCyberPillar
                        ? 'Need this security posture audited?'
                        : 'Want this system built for your ops?'
                }</p>
                <p class="db-slidein-copy">Get concrete scope, timeline &amp; INR/USD pricing directly with founder Sharvil More.</p>
                <a href="${ctaUrl}" target="_blank" rel="noopener" class="db-popup-cta" id="dbSlideCtaBtn">${
                    isCyberPillar ? 'Book NDA Briefing &rarr;' : 'Book Free 30-Min Audit &rarr;'
                }</a>
            `;
            document.body.appendChild(card);
            activeEl = card;

            const closeBtn = card.querySelector('#dbSlideCloseBtn');
            const ctaBtn = card.querySelector('#dbSlideCtaBtn');

            const closeSlide = (reason) => {
                card.classList.remove('is-open');
                document.removeEventListener('keydown', onSlideKey);
                markDismissCooldown();
                if (reason) trackPopup('popup_dismiss', 'scroll_slidein_' + reason, ctaUrl);
                setTimeout(() => {
                    if (card.parentNode) card.parentNode.removeChild(card);
                }, 240);
            };

            const onSlideKey = (e) => {
                if (e.key === 'Escape') closeSlide('esc');
            };

            closeBtn.addEventListener('click', () => closeSlide('close_btn'));
            ctaBtn.addEventListener('click', () => {
                markDismissCooldown();
                trackPopup('popup_cta_click', 'scroll_slidein', ctaUrl);
            });
            document.addEventListener('keydown', onSlideKey);

            // Hide slide-in automatically if user opens BeeBot
            const hideOnBeeBot = () => {
                if (card.classList.contains('is-open')) closeSlide('beebot_opened');
            };
            if (trigger) trigger.addEventListener('click', hideOnBeeBot, { once: true });
            if (ctaLabel) ctaLabel.addEventListener('click', hideOnBeeBot, { once: true });

            requestAnimationFrame(() => card.classList.add('is-open'));
            trackPopup('popup_impression', 'scroll_slidein', ctaUrl);
        };

        if (isExitTarget) {
            const pageReadyAt = Date.now() + 5000;
            const onMouseOut = (e) => {
                if (hasTriggered) return;
                if (Date.now() < pageReadyAt) return;
                if (!e.relatedTarget && e.clientY <= 8) {
                    document.removeEventListener('mouseout', onMouseOut);
                    showExitModal();
                }
            };
            document.addEventListener('mouseout', onMouseOut);
            setTimeout(() => {
                if (!hasTriggered) {
                    document.removeEventListener('mouseout', onMouseOut);
                    showExitModal();
                }
            }, 28000);
        } else if (isSlideTarget) {
            const onScroll = () => {
                if (hasTriggered) {
                    window.removeEventListener('scroll', onScroll);
                    return;
                }
                const doc = document.documentElement;
                const total = Math.max(doc.scrollHeight, document.body ? document.body.scrollHeight : 0);
                if (total <= 0) return;
                const progress = (window.scrollY + window.innerHeight) / total;
                if (progress >= 0.45) {
                    window.removeEventListener('scroll', onScroll);
                    showSlideIn();
                }
            };
            window.addEventListener('scroll', onScroll, { passive: true });
        }
    })();
});
