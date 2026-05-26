import samcoLogo from '../assets/samco.jpg';
import finforzLogo from '../assets/finforz.webp';
import inspirisysLogo from '../assets/inspirisys.png';

export const experience = [
  {
    company: 'Samco Securities Limited',
    logo: samcoLogo,
    role: 'Senior Software Developer — AI & Java Platform Engineering',
    period: 'Oct 2024 – Present',
    location: 'Chennai, India',
    projects: [
      {
        name: 'AI / GenAI Platform (20+ Microservices)',
        client: 'Internal Own Product',
        highlights: [
          'Architected 20+ AI/GenAI microservices for equity research, automated support, document intelligence, and developer tooling using FastAPI, Python, Google Gemini ADK, OpenAI, MCP, RAG, and multi-agent orchestration on Docker Compose.',
          'Delivered a 7-microservice RAG-based support coach (API Gateway, ingestion, retrieval, reasoning, validation, auth, analytics) with Qdrant vector search, Elasticsearch hybrid retrieval, MinIO, and Ollama local inference.',
          'Engineered a multi-provider LLM Gateway with OpenAI-compatible endpoints, dynamic routing across OpenAI, Gemini, Claude, and Mistral, ClickHouse analytics, OAuth SSO, and token-level rate limiting — 15 controllers, 12 provider adapters.',
          'Built MCP server ecosystem: Technical Indicators MCP (16 tools, 200+ day EMA/SMA/MACD/RSI/ATR), Skills MCP (RBAC marketplace), Code Knowledge Base (Kubernetes-powered async code analysis).',
          'Developed AI document checker agent with 4 API tiers (Gemini 2.5 Pro/Flash/Flash-Lite), supporting 8 document types (PAN, Aadhaar, cheques, bank statements, ITR) with broker transaction detection for 10 brokerages.',
          'Built AI News Summarizer Engine with Playwright anti-bot stealth against NSE Akamai, Gemini AI sentiment analysis, SHA-256 deduplication, and Slack webhook delivery.',
          'Created Dynamic PromptLab with FAISS-backed RAG over 22-document content library and Database Knowledge Base with multi-DB connectors (PostgreSQL, MySQL, ClickHouse, graph stores).',
        ],
      },
      {
        name: 'Voice AI & Conversational Platform',
        client: 'Internal Own Product',
        highlights: [
          'Built end-to-end Voice Agent Platform with LiveKit WebRTC server, SIP gateway, Python voice agents, and Next.js portal supporting multilingual calls (English, Hindi, Tamil, Telugu) via Plivo SIP trunk to PSTN.',
          'Developed Dealer Agent with 15+ trading tools (portfolio, order placement, symbol search, MPIN auth) using OpenAI Realtime API, Google Cloud STT/TTS, Deepgram, and Sarvam — multi-layer security guardrails with 3-strike termination.',
          'Engineered Sales Executive Coach with 20+ controllers covering meetings, analytics, AI chat, training materials, leaderboard, org-level multi-tenancy, MinIO call recording, and Firebase push notifications.',
          'Built multi-architecture Voice Agent Complete with xAI Grok Realtime and Sarvam+Groq Pipeline agents, supporting B2B (MFD/Partners) and B2C (Retail) call types with independently swappable VAD/STT/LLM/TTS components.',
        ],
      },
      {
        name: 'Samco 3.0 — Java Trading Platform',
        client: 'Internal Own Product',
        highlights: [
          'Developed high-throughput Quote middleware with 18 controllers, a 622-line GraphQL schema, and REST/gRPC endpoints serving market depth, option chains, derivative expiry, sector contribution, and real-time market data.',
          'Built Discover Market Insights service (181 Java files) with tri-protocol endpoints (GraphQL + REST + gRPC) for stock screeners, PCR data, and market analytics integrating 8 internal Samco libraries.',
          'Built enterprise SSO/session management with Redis-backed distributed sessions, Kafka event streaming for audit compliance, and centralized OAuth SSO (RS256 JWT, cookie-scoped, Python/Java/TypeScript SDKs).',
          'Engineered real-time Price Alert Engine with streaming quote-feed ingestion, in-memory alert maps for sub-second matching, and market-hour PCR calculator with LMAX Disruptor for high-performance derivatives processing.',
          'Built Slack Agent Middleware (Spring Boot) with HMAC-SHA256 signature validation, multi-bot routing, email whitelisting, transcription polling, and hot-reloadable MongoDB config.',
        ],
      },
    ],
  },
  {
    company: 'Finforz Technologies',
    logo: finforzLogo,
    role: 'Senior Software Developer',
    period: 'Jan 2024 – Sep 2024',
    location: 'Chennai, India',
    projects: [
      {
        name: 'RTSG Trading Platform',
        client: 'Rakuten Trade, Singapore',
        highlights: [
          'Built scalable back-office trading system using DDD, Hexagonal Architecture (Port & Adapter), CQRS, and SAGA distributed transaction patterns with Spring Reactive, Spring Boot, and Java 21.',
          'Developed Customer Onboarding (CIF) module handling registration, KYC, financial information capture, and customer lifecycle management with event-driven workflows.',
          'Built Depository/Exchange Account Management integrating with SGX CDP (FIXML 5 SP2 position accounts, XML/MQ messaging, SFG file exchange) and IBKR for foreign trading accounts — handling Omnibus account tagging for non-Singaporean traders.',
          'Implemented OMS (Order Management System) modules: Order Taking with validation, Order Preparation with store/publish, Order Execution with exchange handler, and Order Execution Report with status tracking and data aggregation.',
          'Developed Banking Services (account verification, virtual accounts, deposit verification), Product Management (Cash Upfront accounts, inter-product transfers, trade settlement), and Notification Management (email, SMS, in-app) modules.',
          'Enhanced CI/CD with AWS: CodeCommit, EventBridge, CloudWatch, CodePipeline, EC2, SQS, SNS, RDS, and S3 for event-driven architecture.',
        ],
      },
      {
        name: 'OpenProject Integration',
        client: 'Internal',
        highlights: [
          'Integrated OpenProject with PostgreSQL for task management, leveraging Docker Compose for containerization and Zipkin distributed tracing.',
          'Built APIs with Spring MVC, Microservices architecture, and Hibernate ORM for internal delivery workflow management.',
        ],
      },
    ],
  },
  {
    company: 'Inspirisys Solutions Limited',
    logo: inspirisysLogo,
    role: 'Software Engineer',
    period: 'Sep 2021 – Dec 2023',
    location: 'Chennai, India',
    projects: [
      {
        name: 'Banking Development',
        client: 'Kerala Bank',
        highlights: [
          'Developed AadhaarVault for secure Aadhaar tokenization with reference number-based storage and encrypted third-party identity API integration.',
          'Built CKYC and customer onboarding modules with Finacle menus, CIF creation, field mappings, and structured data capture across cooperative banking environments.',
          'Delivered AEPS integration (on-us, off-us, issuer, acquirer, mini statement, purchase, cash deposit, fund transfer) and BBPS/BillDesk bill payment modules with operator SQL setups.',
          'Designed REST APIs for third-party integration, deployed to UNIX servers with IBM WebSphere, implemented CRON jobs and schedulers.',
        ],
      },
      {
        name: 'Banking Development',
        client: 'Tamilnad Mercantile Bank Ltd',
        highlights: [
          'Developed VAHAN vehicle loan verification with government API integration, AES/RSA/TripleDES encryption, certificate-based exchange, and DigiSign three-factor authorization.',
          'Built ASBA IPO subscription integration with NSE APIs for blocked-amount and exchange-connected SEBI-compliant workflows.',
          'Implemented Electronic Bank Guarantee (EBG) platform via NeSL with e-signing, e-stamping, callbacks, document exchange, beneficiary communication, and guarantee lifecycle automation.',
          'Created CRM development using AJAX/JavaScript, frontend designs with JSP/HTML5/CSS3, and Shell Scripting for system integration.',
        ],
      },
      {
        name: 'SWIFT & Trade Finance',
        client: 'UCO Bank & JK Bank',
        highlights: [
          'Contributed to SWIFT and trade-finance customization covering MT760/MT767 message handling, SWTOP menu customization (domestic and HK/SG variants), and SFMS messaging.',
          'Worked on release notes, SQL scripts, and message-detail updates across multiple banking environments.',
        ],
      },
    ],
  },
];
