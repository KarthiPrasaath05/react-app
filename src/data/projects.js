export const projectCategories = ['All', 'AI / GenAI', 'Voice AI', 'Trading', 'Full Stack', 'Backend', 'Fintech'];

const TEAM = 'Team project — supporting contributor';

export const projects = [
  // ============ AI / GenAI ============
  {
    id: 'llm-gateway',
    title: 'LLM Gateway — Cost & Reliability Layer',
    category: 'AI / GenAI',
    role: 'Major contributor',
    overview:
      'Built the cost and reliability layer of the company OpenAI-compatible LLM gateway, which serves 50+ internal apps across 7 providers and ~30 models and has handled 1M+ requests.',
    highlights: [
      'Per-model upstream RPM/TPM quotas with tests, and daily spend hard limits and alerts on ClickHouse.',
      'Provider-credit monitoring for OpenRouter and xAI, with a React/TypeScript dashboard page.',
      'Retry policy, the rerank endpoint (migrated from Pinecone BGE to Fireworks Qwen3) and a shared structured-decision endpoint.',
    ],
    tech: ['FastAPI', 'LiteLLM', 'ClickHouse', 'React', 'TypeScript', 'Rate Limiting'],
    metric: '50+ apps, 7 providers, 1M+ requests',
    confidential: true,
  },
  {
    id: 'rrs-agent',
    title: 'Research Recommendation Agent',
    category: 'AI / GenAI',
    role: 'Owner',
    overview:
      'Google ADK agent that writes buy/sell rationales for Indian and US equities, ETFs and commodities, combining MCP indicator tools with a vision model that reads rendered price charts.',
    highlights: [
      'LLM-as-judge quality gate: a vision-capable 6-criterion, 10-point rubric that rejects weak answers and regenerates them with the judge\'s feedback.',
      'Async batch jobs, Google Search grounding, token and usage metadata, and strategy and commodity categories.',
      'Production support: MCP retries, concurrency locks, rate limiting and model migrations through the LLM gateway.',
    ],
    tech: ['Google ADK', 'FastAPI', 'LiteLLM', 'MCP', 'MongoDB', 'MySQL', 'Vision Models'],
    metric: 'LLM-as-judge validated output',
    confidential: true,
  },
  {
    id: 'technicals-mcp',
    title: 'Technicals MCP Server',
    category: 'AI / GenAI',
    role: 'Owner',
    overview:
      'MCP server with 17 tools for technical indicators and fundamentals across NSE, BSE, commodities and US equities, serving the research agent in production.',
    highlights: [
      'EMA/SMA, RSI, MACD, Stochastic, ATR, Keltner and Donchian channels, plus open-interest buildup.',
      'Commodity and US-market indicators, with fundamentals and quote tools.',
      'Caching and query optimization over MongoDB and MySQL.',
    ],
    tech: ['Python', 'FastMCP', 'pandas-ta', 'MongoDB', 'MySQL'],
    metric: '17 production MCP tools',
    confidential: true,
  },
  {
    id: 'samco-support-coach',
    title: 'RAG Support Platform — Production Hardening',
    category: 'AI / GenAI',
    role: 'Co-lead, production stability',
    overview:
      'Hardened a 7-service RAG chatbot platform in production (100+ users, 20+ chatbots, 8K+ conversations), with deep working knowledge of its hybrid retrieval and reranking.',
    highlights: [
      'Hybrid retrieval: Qdrant dense plus BM25 sparse vectors, reciprocal rank fusion and Qwen3 reranking.',
      'Fixed answers returned without knowledge-base citations and resolved a production rerank outage.',
      'Added database and Excel ingestion sources with SQL guardrails, and a Qdrant orphan-vector maintenance API.',
    ],
    tech: ['FastAPI', 'Qdrant', 'BM25', 'RAG', 'MinIO', 'MySQL', 'React'],
    metric: '100+ users, 8K+ conversations',
    confidential: true,
  },
  {
    id: 'doc-checker',
    title: 'KYC Document AI',
    category: 'AI / GenAI',
    role: 'Original author',
    overview:
      'Gemini-based classification and extraction for KYC documents (PAN, Aadhaar, cheques, bank statements, ITRs), plus a CAS statement reader for CAMS and KFintech PDFs.',
    highlights: [
      'CAS reader with a 4-stage fallback: PDF text layer, OCR, forced OCR, then a DeepSeek model through the gateway.',
      'Format-change detection with Grafana warnings, and API-key protected endpoints (76 tests).',
      'Broker-wise transaction detection in bank statements.',
    ],
    tech: ['FastAPI', 'Gemini', 'DeepSeek', 'MongoDB', 'MinIO', 'Tesseract', 'pikepdf'],
    metric: '4-stage OCR/LLM fallback',
    confidential: true,
  },
  {
    id: 'screener-agent',
    title: 'Natural-Language Stock Screener Agent',
    category: 'AI / GenAI',
    role: 'Builder of the first version, contributor since',
    overview:
      'Agent that turns plain-English stock-screening questions into validated SQL over market and fundamentals data, with streaming responses and chat memory.',
    highlights: [
      'Vanna with GPT-4o-mini, FAISS schema matching on MiniLM embeddings, SQL validation and SSE streaming.',
      'Later added fundamentals, SQL-guard, warehouse and chat-store modules to the A2A service.',
    ],
    tech: ['Python', 'Vanna', 'FAISS', 'OpenAI', 'A2A', 'SSE'],
    metric: 'Plain English to validated SQL',
    confidential: true,
  },
  {
    id: 'samco-adk',
    title: 'Samco ADK — In-House Agent Framework',
    category: 'AI / GenAI',
    role: 'Contributor',
    overview:
      'Contributed to the team\'s Google-ADK-compatible agent framework (initial version and ADK-aligned rewrite), and moved agents onto it.',
    highlights: [
      'Migrated the spec and screener agents onto Samco ADK.',
      'Retired the backtest engine\'s legacy agent framework, with golden-behavior and conformance tests.',
    ],
    tech: ['Python', 'Google ADK', 'A2A', 'Agent Frameworks'],
    metric: 'Shared agent runtime',
    confidential: true,
  },
  {
    id: 'promptlab',
    title: 'PromptLab Backend',
    category: 'AI / GenAI',
    role: 'Primary author',
    overview:
      'FastAPI and Google ADK backend (57 routes) for prompt testing, trigger templates and user feedback, with a production CMS content-generation API.',
    highlights: [
      'CMS generation APIs and a datasheet agent that turns stock-data queries into HTML tables.',
      'Triggers and templates by platform, like/dislike feedback, and multi-LLM tool-calling fixes.',
    ],
    tech: ['FastAPI', 'Google ADK', 'LiteLLM', 'MongoDB', 'FAISS'],
    metric: '57 routes, production CMS API',
    confidential: true,
  },
  {
    id: 'code-kb',
    title: 'Code Knowledge Base Engine',
    category: 'AI / GenAI',
    role: TEAM,
    overview:
      'Team-built code intelligence platform for indexing, searching and querying codebases semantically with branch-aware context: Kubernetes-powered async analysis, MinIO result storage and MCP tool access.',
    highlights: [
      'Analysis tasks run in Kubernetes pods, with results polled from MinIO by a background watcher.',
      'Semantic code search exposed as an MCP tool for AI models.',
    ],
    tech: ['FastAPI', 'MCP', 'Kubernetes', 'MinIO', 'React', 'Async Jobs'],
    metric: 'Repo-to-context automation',
    confidential: true,
  },
  {
    id: 'news-summarizer',
    title: 'AI News Summarizer Engine',
    category: 'AI / GenAI',
    role: TEAM,
    overview:
      'Team-built crawler for NSE/BSE corporate announcements that processes PDFs with Gemini for sentiment analysis and delivers market intelligence via Slack.',
    highlights: [
      'Gemini classifies each announcement with a summary, sentiment, relevance and key points.',
      'SHA-256 deduplication, PDFs in MinIO and metadata in MySQL.',
    ],
    tech: ['Python', 'Playwright', 'Gemini', 'MySQL', 'MinIO', 'Slack Webhooks'],
    metric: 'Real-time exchange intelligence',
    confidential: true,
  },
  {
    id: 'db-kb',
    title: 'Database Knowledge Base',
    category: 'AI / GenAI',
    role: TEAM,
    overview:
      'Team-built database intelligence platform that extracts schemas, enriches metadata and powers semantic retrieval over structured data.',
    highlights: [
      'Modules for embedding generation, semantic retrieval, document ingestion, auth, metadata and scheduling.',
      'Connectors across PostgreSQL, MySQL, SQL Server, SQLite, ClickHouse, vector stores and graph stores.',
    ],
    tech: ['FastAPI', 'ChromaDB', 'FalkorDB', 'Redis', 'Celery', 'React'],
    metric: 'Schema-aware data intelligence',
    confidential: true,
  },
  {
    id: 'llm-finetune',
    title: 'LLM Fine-Tuning & Local Inference',
    category: 'AI / GenAI',
    role: TEAM,
    overview:
      'Model evaluation, prompt optimization and fine-tuning work, including Google Colab experiments and local inference for privacy-sensitive scenarios.',
    highlights: [
      'Compared hosted APIs against local inference for latency, cost and privacy tradeoffs.',
      'Evaluation for domain-specific accuracy and response quality.',
    ],
    tech: ['Google Colab', 'OpenAI', 'Claude', 'Gemini', 'Ollama'],
    metric: 'Hosted vs local model evaluation',
    confidential: true,
  },
  // ============ Voice AI ============
  {
    id: 'voice-agent-platform',
    title: 'Voice AI Platform',
    category: 'Voice AI',
    alsoIn: ['Full Stack'],
    role: 'Top contributor',
    overview:
      'Multi-tenant voice agent platform behind 150K+ outbound customer calls. Built the end-to-end Sarvam integration across the FastAPI control plane and React/TypeScript console.',
    highlights: [
      'Console: agents, deployments, campaign wizard, call analytics charts, call history, React Flow workflow editor, RBAC and multi-org.',
      'Reliability: carrier-safe dialing, webhook-loss reconciliation, deadlock retries and campaign lifecycle work (238 tests in the API).',
      'Phase-aware response cache that skips LLM turns, and an ElevenLabs bring-your-own-LLM bridge with call guardrails.',
    ],
    tech: ['FastAPI', 'React', 'TypeScript', 'React Flow', 'LiveKit', 'Sarvam', 'ElevenLabs', 'Plivo', 'MySQL', 'Redis'],
    metric: '150K+ customer calls',
    confidential: true,
  },
  {
    id: 'sales-coach',
    title: 'Sales Executive Coach',
    category: 'Voice AI',
    alsoIn: ['Full Stack'],
    role: 'Major backend contributor',
    overview:
      'Sales call-recording coach with transcription, analysis, scoring, a leaderboard and an AI chat assistant. Contributed team hierarchy, back-office roles and analysis workflows.',
    highlights: [
      'Scoring and feedback systems, LLM gateway integration, and SSO-validated team hierarchy with a super-admin role.',
      'Back-office manager role, retry for failed analyses, MySQL connection fixes and IST date-range CSV export (React + FastAPI).',
    ],
    tech: ['FastAPI', 'React', 'TypeScript', 'MySQL', 'Firebase FCM', 'Gemini', 'OpenAI'],
    metric: 'Team hierarchy & back-office',
    confidential: true,
  },
  {
    id: 'dealer-agent',
    title: 'AI Dealer Agent — Trading Support',
    category: 'Voice AI',
    role: TEAM,
    overview:
      'Team-built voice agent for retail stock trading with tools for portfolio, orders, tradebook and symbol search, and multi-layer security guardrails.',
    highlights: [
      'Realtime (OpenAI WebSocket), STT-Agent-TTS and text modes.',
      'Security, content and LLM guardrails with session termination after repeated violations.',
    ],
    tech: ['LiveKit', 'OpenAI Realtime API', 'Google Cloud STT/TTS', 'Deepgram', 'Sarvam', 'MongoDB'],
    metric: 'Voice-driven trading tools',
    confidential: true,
  },
  {
    id: 'voice-agent-complete',
    title: 'Multi-Architecture Voice Agent',
    category: 'Voice AI',
    role: TEAM,
    overview:
      'Team-built voice agent with two architectures, xAI Grok Realtime and a swappable Sarvam + Groq pipeline, for B2B and B2C outbound calls.',
    highlights: [
      'Realtime (single WebSocket) and pipeline (independently swappable VAD, STT, LLM and TTS) modes.',
      'React portal with agent and call-type toggles and Plivo click-to-call.',
    ],
    tech: ['xAI Grok', 'Sarvam AI', 'Groq', 'LiveKit', 'React', 'Plivo'],
    metric: 'Dual-architecture voice agents',
    confidential: true,
  },
  {
    id: 'call-analyser',
    title: 'Call Analyser Platform',
    category: 'Voice AI',
    role: TEAM,
    overview:
      'Team-built platform for transcribing and analyzing sales and support calls, with quality scoring, call statistics, feedback collection and analytics dashboards.',
    highlights: [
      'Transcription, detailed and summary call stats, quality analysis, analytics and feedback.',
      'React + TypeScript dashboards for call data and coaching insights.',
    ],
    tech: ['FastAPI', 'React', 'TypeScript', 'Transcription', 'Analytics'],
    metric: 'Call quality scoring',
    confidential: true,
  },
  // ============ Trading ============
  {
    id: 'paper-trade',
    title: 'Paper-Trading Platform',
    category: 'Trading',
    alsoIn: ['Full Stack'],
    role: 'Sole author of current code',
    overview:
      'Java 21/Spring Boot 3 backend and React 19 + Electron client for simulated trading, calling the Rust risk and order services over gRPC.',
    highlights: [
      'Backend: auth, funds, orders, positions, holdings, settlement, charges and corporate actions (120 JUnit tests).',
      'WebSocket quote fan-out hub, plus a GraphQL client for market data.',
      'Desktop and web client with a dashboard, live quote stream, strategy runs and a learning module with lessons, quizzes and certificates.',
    ],
    tech: ['Java 21', 'Spring Boot 3', 'gRPC', 'WebSocket', 'GraphQL', 'MySQL', 'React 19', 'TypeScript', 'Electron'],
    metric: '120 JUnit tests, web + desktop',
    confidential: true,
  },
  {
    id: 'rust-rms-oms',
    title: 'Rust Risk & Order Services',
    category: 'Trading',
    role: 'Sole author',
    overview:
      'Risk-management and order-management gRPC services in Rust, on tokio, tonic and sqlx.',
    highlights: [
      'Risk service (6 RPCs, including server streaming) with equity, derivatives and SPAN margin models, ban-period and concentration checks.',
      'Order service (8 RPCs) with basic, standard and realistic fill strategies.',
      'Outbox consumer and reconciliation job.',
    ],
    tech: ['Rust', 'tokio', 'tonic', 'sqlx', 'gRPC', 'MySQL'],
    metric: '14 gRPC methods',
    confidential: true,
  },
  {
    id: 'strategy-signal',
    title: 'Strategy API & Signal Engine',
    category: 'Trading',
    role: 'Sole author (API), main author (engine)',
    overview:
      'Java 21 strategy control plane, and a Python engine that runs each strategy subscription as a Kubernetes Job and posts signals back to the trading backend.',
    highlights: [
      'Strategy registration, discovery, enrollment, consent, kill switches, signal intake and audit.',
      'Kubernetes manifests (namespace, RBAC, ConfigMap/Secret, Deployment, Service) and a Python Job controller.',
    ],
    tech: ['Java 21', 'Spring Boot 3', 'Python', 'FastAPI', 'Kubernetes'],
    metric: 'One Kubernetes Job per subscription',
    confidential: true,
  },
  {
    id: 'price-alert',
    title: 'Price-Alert Engine',
    category: 'Trading',
    role: 'Built the first version',
    overview:
      'Java engine that consumes the binary streaming price feed and matches user alerts on price, volume and percentage change, then sends push notifications.',
    highlights: [
      'Parses the binary market feed and keeps active alerts in memory for matching.',
      'Alert history and persistence on MySQL/JPA, with scheduled cleanup procedures.',
    ],
    tech: ['Java', 'Spring Boot', 'WebFlux', 'MySQL', 'JPA'],
    metric: 'Live feed alert matching',
    confidential: true,
  },
  {
    id: 'pcr-calculator',
    title: 'Real-Time PCR Calculator',
    category: 'Trading',
    role: 'Built it (~99% of the code)',
    overview:
      'Market-hours put-call-ratio calculator for index and stock options, with Redis caching and a scheduled refresh, plus the high/low PCR APIs.',
    highlights: [
      'Scheduled recalculation during market hours, covering indices including NIFTYNXT50 and MIDCPNIFTY.',
      'Redis caching and MySQL storage, with expiry-date and symbol handling.',
    ],
    tech: ['Java', 'Spring Boot', 'Redis', 'MySQL'],
    metric: 'Scheduled market-hours PCR',
    confidential: true,
  },
  {
    id: 'samco-quote',
    title: 'Quote & Market Insights Services',
    category: 'Trading',
    role: 'Contributor',
    overview:
      'Maintained and improved Samco\'s quote and Discover market-insights services, both built by a larger team.',
    highlights: [
      'Implied-volatility cache in the quote service, and fixes for new IPOs, F&O lot sizes and pre-market gRPC calls.',
      'Low/high put-call-ratio fetch API with Redis caching, plus ETF, scanner and star-rating fixes in Discover.',
    ],
    tech: ['Java', 'Spring Boot', 'GraphQL', 'gRPC', 'Redis', 'MySQL'],
    metric: 'Production fixes & caching',
    confidential: true,
  },
  {
    id: 'grpc-integration',
    title: 'gRPC Integration & Caching Across Services',
    category: 'Trading',
    role: 'Contributor',
    overview:
      'Integrated gRPC clients with connection pooling, and added Redis/IV caching, across Samco\'s broking middleware.',
    highlights: [
      'gRPC clients across GTT/OCO, SIP, recommendation and watchlist services.',
      'Redis caching and optimization for the IV percentile/rank job (ivr-ivp-cron) and recommendations.',
    ],
    tech: ['Java', 'Spring Boot', 'gRPC', 'Redis'],
    metric: 'Pooling & caching',
    confidential: true,
  },
  // ============ Full Stack ============
  {
    id: 'skills-marketplace',
    title: 'Skills Marketplace',
    category: 'Full Stack',
    role: 'Owner, full stack',
    overview:
      'Internal marketplace for sharing AI agent skills: Spring Boot backend, React 19/TypeScript portal, CLI installer and Claude Code sync.',
    highlights: [
      'Backend: ~47 REST endpoints, 3 roles and 4 access levels, versioned skill packages with revert (44 JUnit tests).',
      'Portal: markdown editor, file tree, version picker, role-based actions and admin page.',
      'samcoskills CLI installer and a Claude Code hook that syncs skills by hash; contributed to the MCP server.',
    ],
    tech: ['Java', 'Spring Boot', 'MySQL', 'MinIO', 'React 19', 'TypeScript', 'Tailwind', 'MCP'],
    metric: '~47 endpoints, 44 JUnit tests',
    confidential: true,
  },
  // ============ Backend ============
  {
    id: 'api-security',
    title: 'API-Security Rollout Across Microservices',
    category: 'Backend',
    role: 'Led the rollout',
    overview:
      'Led an API-security hardening rollout across 22 Java microservices, building on the shared GraphQL library hardening.',
    highlights: [
      'Wrote the shared REST auth interceptor and the @ApiKeyOrSession guard, with unit tests.',
      'Upgraded services to the hardened library, classified public and API-key endpoints, and removed session-bypass settings.',
    ],
    tech: ['Java', 'Spring Boot', 'GraphQL', 'Spring Security', 'JWT'],
    metric: '22 microservices',
    confidential: true,
  },
  {
    id: 'platform-devops',
    title: 'Deployment & Infra Collaboration',
    category: 'Backend',
    role: 'Contributor, with the infra team',
    overview:
      'Work with the infra team to ship services and debug them in shared environments.',
    highlights: [
      'Dockerfiles, Docker Hub images, Kubernetes manifests, Nginx configs and dev/beta/prod YAML.',
      'Deploy through Jenkins and Argo CD, and debug pod logs, crash-loops and missing host entries.',
    ],
    tech: ['Docker', 'Kubernetes', 'Nginx', 'Jenkins', 'Argo CD', 'YAML'],
    metric: 'Dev to production support',
    confidential: true,
  },
  {
    id: 'sso-session',
    title: 'OAuth SSO & Slack Agent Middleware',
    category: 'Backend',
    role: 'Contributor',
    overview:
      'Contributions to two team-owned internal platforms: the central OAuth SSO server and the Spring Boot middleware connecting Slack bots to AI agents.',
    highlights: [
      'OAuth SSO: database retry middleware, token-expiry and logging changes, RBAC and analytics updates, and a React user-lookup page.',
      'Slack middleware: ElevenLabs realtime WebSocket proxy, WhatsApp send client with an API-key filter, and a Jira user-migration fix.',
    ],
    tech: ['FastAPI', 'MySQL', 'React', 'Spring Boot', 'WebSocket'],
    metric: 'Cross-team contributions',
    confidential: true,
  },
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
      'Integrated OpenProject task management with PostgreSQL through Spring MVC, Spring Data JPA and Hibernate microservices secured by Spring Security, containerized with Docker Compose and traced with Zipkin.',
    highlights: [
      'Docker Compose deployment with service discovery and distributed tracing using Zipkin.',
      'Worked with Kafka/Zookeeper and AWS (EC2, RDS, Lambda, Systems Manager) through the AWS CLI.',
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
