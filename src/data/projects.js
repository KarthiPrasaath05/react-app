export const projectCategories = ['All', 'AI / GenAI', 'Voice AI', 'Trading', 'Backend', 'Fintech'];

export const projects = [
  // ============ AI / GenAI ============
  {
    id: 'samco-support-coach',
    title: 'RAG-Based Support Coach Platform',
    category: 'AI / GenAI',
    role: 'Senior Software Developer',
    overview:
      'Delivered a 7-microservice RAG-based AI chatbot platform for customer support — API Gateway, ingestion, retrieval, reasoning, validation, auth, and analytics — handling the full document lifecycle from upload to semantic retrieval.',
    highlights: [
      'Hybrid search pipeline: Qdrant vector search + Elasticsearch full-text for maximum recall and precision.',
      'Full document lifecycle: upload → text extraction → chunking → embedding → Qdrant upsert → RAG retrieval → validated response.',
      'Ollama local inference for offline/cost-free model serving alongside cloud providers.',
      'React frontend with conversation UI, document management, and analytics dashboards.',
    ],
    tech: ['FastAPI', 'RAG', 'Qdrant', 'Elasticsearch', 'MinIO', 'Ollama', 'Docker Compose', 'React'],
    metric: '7-microservice production stack',
    confidential: true,
  },
  {
    id: 'llm-gateway',
    title: 'Multi-Provider LLM Gateway',
    category: 'AI / GenAI',
    role: 'Senior Software Developer',
    overview:
      'Engineered an internal OpenAI-compatible gateway routing across 10+ LLM providers with three auth tiers (API key, OAuth JWT management, OAuth JWT admin), ClickHouse analytics, and token-level rate limiting for cost governance.',
    highlights: [
      'Full OpenAI API surface: chat completions (streaming/non-streaming), embeddings, audio transcription/translation/TTS, files, assistants, threads.',
      '15 controllers, 17 services, 11 repositories, 12 LLM provider adapters with circuit breaker per provider.',
      'ClickHouse-backed analytics: top models, top projects, cost breakdown, per-project usage dashboards.',
      'React + TypeScript frontend for management dashboard with usage visualization.',
    ],
    tech: ['FastAPI', 'ClickHouse', 'OAuth SSO', 'LiteLLM', 'Rate Limiting', 'React', 'Docker Compose'],
    metric: '10+ provider unified gateway',
    confidential: true,
  },
  {
    id: 'technicals-mcp',
    title: 'Technical Indicators MCP Server',
    category: 'AI / GenAI',
    role: 'Senior Software Developer',
    overview:
      'Built an MCP server providing 16 real-time technical indicator tools for NSE/BSE/Commodity/US stocks from MongoDB historical data — powering AI research agent pipelines with live market analytics.',
    highlights: [
      '16 MCP tools: EMA/SMA (5–200 periods, daily+weekly), MACD, RSI, Stochastic, ATR, ROC, Keltner Channels, Donchian Channels.',
      'Historical price levels: 5-day to 10-year highs/lows, all-time high/low, daily/weekly VMA.',
      'Migrated from Java to Python preserving identical logic, using pandas-ta and NumPy for performance.',
    ],
    tech: ['Python', 'MCP', 'FastAPI', 'pandas-ta', 'NumPy', 'MongoDB'],
    metric: '16 tools, 200+ period coverage',
    confidential: true,
  },
  {
    id: 'skills-mcp',
    title: 'Skills Marketplace & MCP Server',
    category: 'AI / GenAI',
    role: 'Senior Software Developer',
    overview:
      'Built a dual-interface internal skills platform — MCP tools for AI model consumption and REST API for traditional clients — with RBAC (Employee/Team Lead/CTO), MongoDB storage, and ClickHouse analytics.',
    highlights: [
      'MCP tools: list-skills, get-skill, multi-skills batch, search, filter by category/difficulty/tag.',
      'Java Spring Boot backend with JWT-based per-user authentication and role-based access control.',
      'React + TypeScript marketplace frontend for browsing, searching, and consuming reusable engineering patterns.',
    ],
    tech: ['Python', 'MCP', 'Spring Boot', 'MongoDB', 'ClickHouse', 'React'],
    metric: 'Dual-interface skills platform',
    confidential: true,
  },
  {
    id: 'code-kb',
    title: 'Code Knowledge Base Engine',
    category: 'AI / GenAI',
    role: 'Senior Software Developer',
    overview:
      'Three-component code intelligence platform enabling teams to index, search, and query codebases semantically with branch-aware context — Kubernetes-powered async analysis, MinIO result storage, and MCP tool access.',
    highlights: [
      'Engine runs analysis tasks in Kubernetes pods, streams pod logs, polls MinIO for results via background watcher.',
      'Semantic code search exposed as an MCP tool for AI model consumption in research pipelines.',
      'React frontend with marketplace-style UI for browsing code knowledge artifacts.',
    ],
    tech: ['FastAPI', 'MCP', 'Kubernetes', 'MinIO', 'React', 'Async Jobs'],
    metric: 'Repo-to-context automation',
    confidential: true,
  },
  {
    id: 'doc-checker',
    title: 'AI Document Checker Agent',
    category: 'AI / GenAI',
    role: 'Senior Software Developer',
    overview:
      'AI-powered document classification and structured extraction microservice with 4 API tiers (Gemini 2.5 Pro/Flash/Flash-Lite) supporting 8 document types and broker transaction detection for 10 brokerages in bank statements.',
    highlights: [
      'V1 (Pro, sequential) → V2 (+broker detection) → V3 (Flash, parallel S3+LLM via asyncio.gather) → V4 (Flash-Lite, ultra-fast, background DB writes).',
      'Supports PAN, Aadhaar, Cheque, Bank Statement (salary+broker extraction), ITR, Salary Slip, Holdings, Others.',
      'Detects transactions from Groww, Zerodha, Angel One, Upstox, ICICI Securities, HDFC Securities, Kotak, Motilal Oswal, SBICAP, Dhan.',
    ],
    tech: ['FastAPI', 'Google Gemini', 'MongoDB', 'AWS S3', 'AsyncIO'],
    metric: '8 doc types, 10 broker detection',
    confidential: true,
  },
  {
    id: 'rrs-agent',
    title: 'RRS Agent — Equity Research Assistant',
    category: 'AI / GenAI',
    role: 'Senior Software Developer',
    overview:
      'Multi-agent AI equity research platform with Gemini, OpenAI GPT-4, chart, and web agents generating detailed stock analysis reports — technical indicators, chart patterns, fundamental research via Google Search grounding, and customizable prompt templates.',
    highlights: [
      'Multi-agent architecture: Gemini agent, OpenAI agent, chart agent, web agent each for different analysis scenarios.',
      'Google Search grounding for real-time fundamental data with source attribution metadata.',
      'Async job processing for batch analysis with customizable prompt templates per category (short-term, long-term, large-cap).',
      'Human feedback loop for continuous prompt refinement, React webapp for analysts/dealers.',
    ],
    tech: ['FastAPI', 'Gemini ADK', 'OpenAI', 'LiteLLM', 'MCP', 'MongoDB', 'React'],
    metric: 'Multi-model research orchestration',
    confidential: true,
  },
  {
    id: 'news-summarizer',
    title: 'AI News Summarizer Engine',
    category: 'AI / GenAI',
    role: 'Senior Software Developer',
    overview:
      'Autonomous crawler scraping NSE/BSE corporate announcements every 5 minutes using Playwright with anti-bot stealth against NSE Akamai, processing PDFs with Gemini AI for sentiment analysis, and delivering market intelligence via Slack.',
    highlights: [
      'Anti-bot stealth: custom headless Chrome, playwright-stealth patches, user-agent rotation, human-like delays, cookie persistence.',
      'Gemini AI classifies each announcement with summary, sentiment (Positive/Neutral/Negative), relevance (High/Medium/Low), and key points.',
      'SHA-256 deduplication, PDFs in MinIO, JSON results in separate bucket, metadata in MySQL.',
    ],
    tech: ['Python', 'Playwright', 'Gemini', 'MySQL', 'MinIO', 'Slack Webhooks'],
    metric: 'Real-time exchange intelligence',
    confidential: true,
  },
  {
    id: 'db-kb',
    title: 'Database Knowledge Base',
    category: 'AI / GenAI',
    role: 'Senior Software Developer',
    overview:
      'Full-stack database intelligence platform extracting schemas, enriching metadata, and powering semantic retrieval over structured data estates — with embedding pipelines, Alembic migrations, and nginx reverse proxy.',
    highlights: [
      'Dedicated modules: embedding generation, semantic retrieval, document ingestion, auth, metadata management, scheduler.',
      'Multi-DB connectors across PostgreSQL, MySQL, SQL Server, SQLite, ClickHouse, vector stores, and graph stores.',
      'React frontend, LLM gateway integration, and crypto module for at-rest encryption of sensitive KB content.',
    ],
    tech: ['FastAPI', 'ChromaDB', 'FalkorDB', 'Redis', 'Celery', 'Alembic', 'React'],
    metric: 'Schema-aware data intelligence',
    confidential: true,
  },
  {
    id: 'promptlab',
    title: 'Dynamic PromptLab',
    category: 'AI / GenAI',
    role: 'Senior Software Developer',
    overview:
      'Internal developer tool for prompt iteration with FAISS-backed RAG search over a 22-document Samco content library (support guides, KYC policies, trading psychology, regulatory info) and a Java-based triggers MCP server.',
    highlights: [
      'Sub-second semantic retrieval with configurable provider/model selection at query time.',
      'Triggers MCP server (Spring Boot + Maven) exposes scheduling/automation as MCP tools for AI agents.',
      'React + TypeScript frontend with dynamic build config for environment-aware deployments.',
    ],
    tech: ['FastAPI', 'RAG', 'FAISS', 'OpenAI Embeddings', 'Spring Boot', 'MCP', 'React'],
    metric: '22-doc RAG with prompt testing',
    confidential: true,
  },
  {
    id: 'llm-finetune',
    title: 'LLM Fine-Tuning & Local Inference',
    category: 'AI / GenAI',
    role: 'Senior Software Developer',
    overview:
      'Built evaluation, prompt-optimization, and secure local-inference environments using Ollama and LM Studio for offline model deployment, benchmarking, and privacy-sensitive enterprise scenarios.',
    highlights: [
      'Benchmarked hosted APIs (OpenAI, Claude, Gemini, Mistral) against local inference for latency, cost, and privacy tradeoffs.',
      'Implemented evaluation pipelines for domain-specific accuracy and response quality improvement.',
    ],
    tech: ['OpenAI', 'Claude', 'Gemini', 'Mistral', 'Ollama', 'LM Studio'],
    metric: 'Hosted vs local model evaluation',
    confidential: true,
  },
  // ============ Voice AI ============
  {
    id: 'voice-agent-platform',
    title: 'Voice Agent Platform',
    category: 'Voice AI',
    role: 'Senior Software Developer',
    overview:
      'End-to-end Voice Agent Platform with LiveKit WebRTC server, SIP gateway, Python voice agents, and Next.js portal — full WebRTC-to-PSTN bridge (browser → LiveKit → agent → SIP → Plivo → phone) supporting multilingual calls.',
    highlights: [
      'Two test modes: browser mic (WebRTC room) and click-to-call (real PSTN) with explicit agent dispatch.',
      'Multilingual support: English, Hindi, Tamil, Telugu via AGENT_LANGUAGE environment switch.',
      'Next.js portal for agent management, call monitoring, and LiveKit audio visualizer for mic testing.',
    ],
    tech: ['LiveKit', 'WebRTC', 'SIP', 'Python', 'Next.js', 'Plivo'],
    metric: 'WebRTC-to-PSTN voice bridge',
    confidential: true,
  },
  {
    id: 'dealer-agent',
    title: 'AI Dealer Agent — Trading Support',
    category: 'Voice AI',
    role: 'Senior Software Developer',
    overview:
      'AI-powered voice agent for Indian retail stock trading with 15+ tools (portfolio, order placement/cancellation, tradebook, symbol search across equity/futures/options, MPIN verify/regenerate) — three operational modes with multi-layer security guardrails.',
    highlights: [
      'Three modes: Realtime (OpenAI WebSocket), STT-Agent-TTS (Google Cloud), Text (dev/test).',
      'Multi-layer guardrails: security, content, and LLM guardrails — max 3 security violations before session termination.',
      'Execution-based MongoDB schema tracking every message, AI response, execution time, and mode.',
      'Cultural adaptation for Indian market terminology in English and Hindi.',
    ],
    tech: ['LiveKit', 'OpenAI Realtime API', 'Google Cloud STT/TTS', 'Deepgram', 'Sarvam', 'MongoDB'],
    metric: '15+ trading tools, voice-driven',
    confidential: true,
  },
  {
    id: 'sales-coach',
    title: 'Sales Executive Coach',
    category: 'Voice AI',
    role: 'Senior Software Developer',
    overview:
      'Comprehensive sales coaching platform with 20+ controllers covering meetings, analytics, AI chat, training materials, leaderboard, organization-level multi-tenancy — call recording to MinIO, transcription analysis, and Firebase push notifications.',
    highlights: [
      'Full backend: meetings, analytics, improvements, AI chat, training materials, TTS, scheduled meetings, device tokens, search, plus admin panel.',
      'Organization-level multi-tenancy with team management, admin controls, and performance leaderboard.',
      'Firebase push notification loop as background async task, MinIO call recording pipeline.',
      'React + TypeScript frontend with coaching dashboards and presentation deck for stakeholders.',
    ],
    tech: ['FastAPI', 'React', 'MySQL', 'MinIO', 'Firebase FCM', 'Alembic', 'Docker Compose'],
    metric: '20+ controllers, multi-tenant',
    confidential: true,
  },
  {
    id: 'voice-agent-complete',
    title: 'Multi-Architecture Voice Agent',
    category: 'Voice AI',
    role: 'Senior Software Developer',
    overview:
      'Dual-architecture voice agent with xAI Grok Realtime (single WebSocket) and Sarvam+Groq Pipeline (independently swappable VAD/STT/LLM/TTS) agents — supporting B2B (MFD/Partners) and B2C (Retail Investors) outbound PSTN calls.',
    highlights: [
      'Two architectures: Realtime (xAI Grok WebSocket, low-latency) and Pipeline (Sarvam STT saaras:v3 + Groq Llama 3.3 70B + Sarvam TTS bulbul:v3 + Silero VAD).',
      'React portal with agent type toggle, call type toggle, LiveKit audio visualizer, and Plivo click-to-call.',
      'Docker Compose infra for LiveKit, Redis, and supporting services.',
    ],
    tech: ['xAI Grok', 'Sarvam AI', 'Groq', 'LiveKit', 'React', 'Plivo', 'Docker Compose'],
    metric: 'Dual-architecture voice agents',
    confidential: true,
  },
  {
    id: 'call-analyser',
    title: 'Call Analyser Platform',
    category: 'Voice AI',
    role: 'Senior Software Developer',
    overview:
      'Full-stack platform for recording, transcribing, and analyzing sales/support call audio with quality scoring, detailed and summary statistics, feedback collection, and analytics dashboards.',
    highlights: [
      'Routers: transcription, detailed/summary call stats, quality analysis, analytics, and feedback.',
      'Correlation ID middleware for end-to-end request tracing across services.',
      'React + TypeScript frontend with dashboard pages for viewing call data and coaching insights.',
    ],
    tech: ['FastAPI', 'React', 'TypeScript', 'Transcription', 'Analytics'],
    metric: 'Call quality scoring engine',
    confidential: true,
  },
  // ============ Trading ============
  {
    id: 'samco-quote',
    title: 'Samco 3.0 — Quote Middleware',
    category: 'Trading',
    role: 'Senior Software Developer',
    overview:
      'High-throughput Quote middleware with 18 controllers, a 622-line GraphQL schema, and REST/gRPC endpoints serving market depth, option chains, derivative expiry, sector contribution, and real-time market data for production trading users.',
    highlights: [
      '622-line GraphQL schema across 18 controllers with REST and gRPC endpoints for tri-protocol access.',
      'Integrates with internal Samco libraries: tr-lib, quote-lib, redis-lib, hidex-lib, history-chart-lib.',
      'Strong expertise in database management with MongoDB (NoSQL) and MySQL, query optimization, and Redis (Master-Slave) caching.',
    ],
    tech: ['Java 21', 'Spring MVC', 'GraphQL', 'gRPC', 'MongoDB', 'MySQL', 'Redis'],
    metric: '622-line GraphQL, 18 controllers',
    confidential: true,
  },
  {
    id: 'discover-insights',
    title: 'Discover Market Insights',
    category: 'Trading',
    role: 'Senior Software Developer',
    overview:
      'Java Spring Boot microservice (181 source files, v1.0.94) for Samco\'s Discover tab — tri-protocol endpoints (GraphQL + REST + gRPC) serving stock screeners, Put-Call Ratio data, and market analytics with 8 integrated internal libraries.',
    highlights: [
      'Screeners, stock ratings, PCR calculations, and advanced filtering logic across 181 Java source files.',
      'Tri-protocol service: GraphQL (graphql-parent), REST, and gRPC (protobuf) endpoints.',
      'Integrates watchlist-ipc-lib, eventcalendar-ipc-lib, quotes-ipc-lib for cross-service data.',
    ],
    tech: ['Java 21', 'Spring Boot', 'GraphQL', 'gRPC', 'Protobuf', 'Redis'],
    metric: '181 files, tri-protocol service',
    confidential: true,
  },
  {
    id: 'price-alert',
    title: 'Real-Time Price Alert Engine',
    category: 'Trading',
    role: 'Senior Software Developer',
    overview:
      'Streaming price alert engine with real-time quote-feed ingestion, in-memory alert maps for sub-second matching, JPA/MySQL persistence, alert history tracking, and automated cleanup procedures.',
    highlights: [
      'In-memory alert maps enable sub-second price match detection against live streaming quotes.',
      'JPA/MySQL persistence for alert configuration, history tracking, and user notification state.',
      'Automated cleanup procedures for expired alerts and stale data.',
    ],
    tech: ['Java 21', 'Spring Boot', 'Kafka', 'MySQL', 'JPA', 'Redis'],
    metric: 'Sub-second alert matching',
    confidential: true,
  },
  {
    id: 'pcr-calculator',
    title: 'Real-Time PCR Calculator',
    category: 'Trading',
    role: 'Senior Software Developer',
    overview:
      'Market-hour Put-Call Ratio calculator with live option-chain quote processing, Redis master-replica caching, and LMAX Disruptor for high-performance event processing of derivatives market data.',
    highlights: [
      'LMAX Disruptor for lock-free, high-throughput event processing of streaming derivatives data.',
      'Redis master-replica caching for low-latency PCR data serving.',
      'Live option-chain quote processing during market hours with automated start/stop scheduling.',
    ],
    tech: ['Java 21', 'LMAX Disruptor', 'Redis', 'Spring Boot', 'Kafka'],
    metric: 'LMAX-powered derivatives processing',
    confidential: true,
  },
  {
    id: 'sso-session',
    title: 'Enterprise SSO & Session Management',
    category: 'Trading',
    role: 'Senior Software Developer',
    overview:
      'Centralized OAuth SSO server for all internal Samco apps with RS256 JWT, cookie-scoped SSO across *.domain, Redis-backed distributed sessions, Kafka event streaming for audit, and SDKs in Python, Java, and TypeScript.',
    highlights: [
      'Full auth lifecycle: register, login, logout (single + all sessions), token refresh, verify, profile management.',
      'RS256 JWT with public key published at /auth/public-key for downstream verification — zero auth logic duplicated.',
      '32 auth API tests, 7 Python SDK tests, Java and JS SDK test suites.',
    ],
    tech: ['FastAPI', 'MongoDB', 'Redis', 'Kafka', 'OAuth', 'RS256 JWT', 'Docker Compose'],
    metric: 'SSO across all internal apps',
    confidential: true,
  },
  {
    id: 'slack-agent',
    title: 'Slack Agent Middleware',
    category: 'Trading',
    role: 'Senior Software Developer',
    overview:
      'Spring Boot middleware connecting Slack workspace bots to RAG chatbot and audio transcription agents — multi-bot routing by api_app_id, HMAC-SHA256 validation, email whitelisting, and hot-reloadable MongoDB config.',
    highlights: [
      'Multi-bot routing: single deployment handles multiple Slack apps from MongoDB config.',
      'Transcription polling loop: polls agent every 60s for up to 15 minutes for async transcription jobs.',
      'Hot-reloadable runtime config from MongoDB (/admin/config/refresh) without service restart.',
    ],
    tech: ['Java 21', 'Spring Boot', 'MongoDB', 'Slack API', 'HMAC-SHA256'],
    metric: 'Multi-bot Slack-to-AI bridge',
    confidential: true,
  },
  // ============ Backend ============
  {
    id: 'rtsg-customer',
    title: 'RTSG — Customer Onboarding (CIF)',
    category: 'Backend',
    role: 'Senior Software Developer',
    overview:
      'Customer Onboarding module for Rakuten Trade Singapore handling registration initiation, KYC verification, financial information capture, and full customer lifecycle management using DDD and event-driven patterns.',
    highlights: [
      'Event-driven customer registration with CIF module managing identity, KYC, and financial data.',
      'Nationality-based routing: Singaporean customers get Position Account + CDP linkage; foreigners get Omnibus Account tagging.',
      'Spring Reactive with CQRS for efficient read/write separation and Spring Security integration.',
    ],
    tech: ['Java 21', 'Spring Reactive', 'DDD', 'CQRS', 'AWS EventBridge', 'SQS/SNS'],
    metric: 'Event-driven CIF onboarding',
    confidential: true,
  },
  {
    id: 'rtsg-depository',
    title: 'RTSG — SGX Depository & Exchange',
    category: 'Backend',
    role: 'Senior Software Developer',
    overview:
      'Depository/Exchange Account Management integrating with SGX CDP via FIXML 5 SP2 (position accounts, XML/MQ messaging, SFG file exchange) and IBKR for foreign trading accounts — handling account creation, amendment, closure, and linkage workflows.',
    highlights: [
      'SGX integration: Position Account XML generation → SGX Data-in MQ, CDP Account text files via SFG, Linkage Account XML via SGX MQ.',
      'IBKR integration for foreign market trading account lifecycle (create, close, reopen).',
      'Scheduler-based response handling for CDP and SFG file exchanges with SGX.',
      'ISO 20022 FIXML compliant message handling with PDPA data protection compliance.',
    ],
    tech: ['Java 21', 'Spring Reactive', 'FIXML', 'SGX MQ', 'SFG', 'AWS RDS'],
    metric: 'SGX CDP + IBKR integration',
    confidential: true,
  },
  {
    id: 'rtsg-oms',
    title: 'RTSG — Order Management System',
    category: 'Backend',
    role: 'Senior Software Developer',
    overview:
      'Full OMS pipeline for Rakuten Trade Singapore: Order Taking (validation & rejection), Order Preparation (store & publish), Order Execution (exchange handler), and Execution Report (status tracking, data aggregation, risk query).',
    highlights: [
      'Four-phase OMS: Taking → Preparation → Execution → Execution Report with SAGA distributed transactions.',
      'Order Data Aggregation and Trading Data Aggregation for reporting and compliance.',
      'Transaction & Risk Query Service for real-time risk assessment and position monitoring.',
    ],
    tech: ['Java 21', 'Spring Boot', 'CQRS', 'SAGA', 'AWS SQS', 'RDS'],
    metric: '4-phase OMS pipeline',
    confidential: true,
  },
  {
    id: 'rtsg-banking',
    title: 'RTSG — Banking & Product Services',
    category: 'Backend',
    role: 'Senior Software Developer',
    overview:
      'Banking Services (account verification, deposit verification, virtual accounts) and Product Management (Cash Upfront accounts, inter-product cash transfer, order creation/amend/match/cancel, trade settlement) for Rakuten Trade Singapore.',
    highlights: [
      'Bank account verification and deposit verification workflows with virtual account management.',
      'Product module: Cash Upfront account creation, inter-product cash transfers, full order lifecycle (create, amend, match, cancel).',
      'Trade settlement workflows with event-driven notification management (email, SMS, in-app).',
    ],
    tech: ['Java 21', 'Spring Reactive', 'DDD', 'Hexagonal', 'AWS', 'EventBridge'],
    metric: 'Banking + settlement workflows',
    confidential: true,
  },
  {
    id: 'openproject',
    title: 'OpenProject Integration',
    category: 'Backend',
    role: 'Senior Software Developer',
    overview:
      'Integrated OpenProject with PostgreSQL for task management, Docker Compose containerization, Zipkin distributed tracing, and Spring MVC microservices with Hibernate ORM for internal delivery workflows.',
    highlights: [
      'Docker Compose deployment with service discovery and distributed tracing using Zipkin.',
      'Spring MVC microservices with Hibernate ORM for task management API layer.',
    ],
    tech: ['Spring MVC', 'PostgreSQL', 'Docker Compose', 'Zipkin', 'Hibernate'],
    metric: 'Enterprise workflow integration',
    confidential: true,
  },
  // ============ Fintech ============
  {
    id: 'aadhaar-vault',
    title: 'AadhaarVault — Kerala Bank',
    category: 'Fintech',
    role: 'Software Engineer',
    overview:
      'Secure Aadhaar tokenization and storage module for banking workflows with reference number-based storage, encrypted third-party identity API integration, and Finacle-integrated Java components.',
    highlights: [
      'Token-based storage with encrypted handling patterns — raw Aadhaar numbers never exposed downstream.',
      'REST APIs for seamless third-party identity integration deployed to UNIX servers with IBM WebSphere.',
      'CRON jobs and schedulers for automated task management and API redirection.',
    ],
    tech: ['Java 8', 'REST', 'Finacle', 'IBM WebSphere', 'UNIX', 'Encryption'],
    metric: 'Bank-grade PII protection',
    confidential: true,
  },
  {
    id: 'ckyc-onboarding',
    title: 'CKYC & Customer Onboarding — Kerala Bank',
    category: 'Fintech',
    role: 'Software Engineer',
    overview:
      'Built customer onboarding and CKYC capabilities across Finacle menus, Java services, scripts, and reports — structured customer data capture and verification for cooperative banking environments.',
    highlights: [
      'CIF creation modules, CKYC menus, field mappings, and release-note artifacts for Kerala Bank.',
      'Frontend menu flows (JSP), backend Java integrations, scripts, SQL, and UAT backups across onboarding variants.',
    ],
    tech: ['Java 8', 'JSP', 'Finacle', 'CKYC', 'SQL', 'Shell Scripting'],
    metric: 'Structured onboarding workflows',
    confidential: true,
  },
  {
    id: 'aeps-bbps',
    title: 'AEPS & BBPS Integrations — Kerala Bank',
    category: 'Fintech',
    role: 'Software Engineer',
    overview:
      'Delivered digital-banking channel integrations for AEPS (on-us, off-us, issuer, acquirer, mini statement, purchase, cash deposit, fund transfer) and BBPS/BillDesk bill payment modules with operator SQL setups.',
    highlights: [
      'Full AEPS flow coverage: on-us, off-us, issuer, acquirer, mini statement, purchase, cash deposit, fund transfer.',
      'BBPS and BillDesk validation modules with operator SQL setups and menu customizations.',
    ],
    tech: ['Java 8', 'Finacle Scripts', 'AEPS', 'BBPS', 'BillDesk', 'SQL'],
    metric: 'Multi-channel banking',
    confidential: true,
  },
  {
    id: 'vahan',
    title: 'VAHAN Vehicle Loan — TMB',
    category: 'Fintech',
    role: 'Software Engineer',
    overview:
      'Government API integration for vehicle-loan verification with AES/RSA/TripleDES encryption, certificate-based exchange, and DigiSign three-factor authorization for Tamilnad Mercantile Bank.',
    highlights: [
      'Advanced encryption: AES, RSA, TripleDES for secure JSON data handling with certificate-based exchange.',
      'Three-factor authorization with DigiSign for enhanced security on government API calls.',
      'Multiple UAT and live backups, showing ownership across development, issue-fixing, and rollout support.',
    ],
    tech: ['Java', 'Govt APIs', 'AES', 'RSA', 'TripleDES', 'DigiSign', 'Finacle'],
    metric: 'Secure govt verification',
    confidential: true,
  },
  {
    id: 'asba',
    title: 'ASBA IPO Subscription — TMB',
    category: 'Fintech',
    role: 'Software Engineer',
    overview:
      'API integration supporting ASBA-based IPO subscription journeys with NSE exchange connections, blocked-amount workflows, and SEBI compliance for Tamilnad Mercantile Bank.',
    highlights: [
      'Blocked-amount and exchange-connected flow support compliant with SEBI regulations.',
      'TMB ASBA Java sources, table-entry SQL, error analysis artifacts, and UAT web-server deployments.',
    ],
    tech: ['Java', 'NSE APIs', 'Finacle', 'SEBI Compliance', 'Encryption'],
    metric: 'Regulated IPO workflow',
    confidential: true,
  },
  {
    id: 'ebg',
    title: 'Electronic Bank Guarantee — TMB',
    category: 'Fintech',
    role: 'Software Engineer',
    overview:
      'Digitized bank-guarantee issuance via NeSL (National E-Governance Services Ltd) with e-signing, e-stamping, callbacks, secure document exchange, beneficiary communication, and guarantee lifecycle automation.',
    highlights: [
      'Automated document upload, file movement, callback handling, beneficiary communication, and lifecycle steps.',
      'E-sign and e-stamp integration for legally binding digital bank guarantee issuance.',
    ],
    tech: ['Java', 'REST', 'NeSL', 'e-Sign', 'e-Stamp', 'Encryption', 'Finacle'],
    metric: 'Digital bank guarantee automation',
    confidential: true,
  },
  {
    id: 'swift-trade',
    title: 'SWIFT & Trade Finance — UCO/JK Bank',
    category: 'Fintech',
    role: 'Software Engineer',
    overview:
      'SWIFT and trade-finance customization across UCO Bank and JK Bank — MT760/MT767 message handling, SWTOP menu customization (domestic and HK/SG variants), SFMS messaging, and supporting SQL artifacts.',
    highlights: [
      'MT760 and MT767 source sets with SWTOP menu customization and message-detail updates.',
      'Supported both domestic and HK/SG-style SWTOP menu variants across multiple bank environments.',
    ],
    tech: ['SWIFT', 'SFMS', 'Trade Finance', 'SQL', 'Finacle Menus', 'JSP'],
    metric: 'Cross-bank messaging',
    confidential: true,
  },
  {
    id: 'crm-tmb',
    title: 'CRM Development — TMB',
    category: 'Fintech',
    role: 'Software Engineer',
    overview:
      'Customer Relationship Management development using AJAX calls in JavaScript with structured frontend designs in HTML5, CSS3, JSP, and Shell Scripting for system integration and deployment automation.',
    highlights: [
      'AJAX-based CRM workflows with structured JSP/HTML5/CSS3 frontend designs.',
      'Shell Scripting for integration automation, UNIX deployment, and IBM WebSphere configuration.',
    ],
    tech: ['JavaScript', 'AJAX', 'JSP', 'HTML5', 'CSS3', 'Shell Scripting', 'IBM WebSphere'],
    metric: 'CRM workflow automation',
    confidential: true,
  },
];
