import samcoLogo from '../assets/samco.jpg';
import finforzLogo from '../assets/finforz.webp';
import inspirisysLogo from '../assets/inspirisys.png';

export const experience = [
  {
    company: 'Samco Securities Limited',
    logo: samcoLogo,
    role: 'Senior Software Engineer / AI Engineer',
    period: 'Oct 2024 – Present',
    location: 'Chennai, India',
    projects: [
      {
        name: 'Trading Platform',
        client: 'Java 21, Spring Boot 3, Rust, gRPC, React 19, Kubernetes',
        highlights: [
          'Paper-trading platform (sole author): Java 21/Spring Boot 3 backend for orders, positions, settlement and corporate actions with a WebSocket quote hub (120 JUnit tests), and a React 19 + Electron desktop/web client with a learning module.',
          'Rust risk and order services (sole author): risk gRPC service with equity, derivatives and SPAN margin models, and an order service with a fill engine and outbox reconciliation (tokio, tonic, sqlx).',
          'Java 21 strategy control-plane API (registration, consent, kill switches, signals) and a Kubernetes Job-based signal engine, with the manifests and Python controller.',
        ],
      },
      {
        name: 'AI Platforms & Agents',
        client: 'Python, FastAPI, Google ADK, Samco ADK, CrewAI, MCP, LiteLLM, Qdrant',
        highlights: [
          'LLM Gateway: built the cost and reliability layer of the company OpenAI-compatible gateway (7 providers, ~30 models, 50+ internal apps, 1M+ requests): per-model RPM/TPM quotas, daily spend limits and alerts on ClickHouse, provider-credit monitoring, retry policy and the rerank endpoint.',
          'Research agent and Technicals MCP server (owner): Google ADK agent that writes buy/sell rationales for Indian and US equities, ETFs and commodities from a 17-tool MCP server and a vision model reading rendered charts, gated by an LLM-as-judge that rejects weak answers and regenerates them with feedback.',
          'RAG support platform: hardened a 7-service RAG chatbot platform in production (100+ users, 8K+ conversations), with deep knowledge of its hybrid retrieval (Qdrant dense + BM25 sparse vectors, RRF, Qwen3 reranking).',
          'KYC document AI (original author): Gemini-based classification and extraction, plus a CAS statement reader with a 4-stage OCR/LLM fallback (76 tests).',
          'Natural-language stock screener (questions to validated SQL) and contributions to Samco ADK, the in-house Google-ADK-compatible agent framework; PromptLab backend (primary author, 57 routes).',
        ],
      },
      {
        name: 'Voice AI Platform',
        client: 'FastAPI, React/TypeScript, LiveKit, Sarvam, ElevenLabs, Plivo',
        highlights: [
          'Top contributor: built the end-to-end Sarvam integration across the FastAPI control plane and React/TypeScript console (agents, deployments, campaign wizard, call analytics, React Flow workflow editor, RBAC) behind 150K+ outbound customer calls.',
          'Carrier-safe dialing, webhook-loss reconciliation, an LLM-skipping response cache and an ElevenLabs bring-your-own-LLM bridge with guardrails.',
        ],
      },
      {
        name: 'Full-Stack Products & Middleware',
        client: 'Spring Boot, React 19, TypeScript, GraphQL, gRPC, Redis',
        highlights: [
          'Skills Marketplace (owner, full stack): Spring Boot backend (~47 REST endpoints, 3-role RBAC with 4 access levels, versioned skill packages) and React 19/TypeScript portal, plus a CLI installer and Claude Code sync hook (44 JUnit tests).',
          'Security hardening: led the API-security rollout across 22 Java microservices, writing the shared REST auth interceptor and @ApiKeyOrSession guard in the GraphQL library.',
          'Built the price-alert engine (binary market-feed matching on price, volume and %) and the real-time put-call-ratio calculator; integrated gRPC clients with connection pooling and Redis/IV caching across quote, GTT/OCO, SIP, watchlist and recommendation services.',
        ],
      },
      {
        name: 'Platform & Collaboration',
        client: 'Docker, Kubernetes, Nginx, Jenkins, Argo CD, Bitbucket, Jira',
        highlights: [
          'Work with the infra team to ship services: Dockerfiles, Docker Hub images, Kubernetes manifests, Nginx configs and dev/beta/prod YAML; deploy via Jenkins and Argo CD and debug pod logs, crash-loops and missing host entries.',
          'Review code on Bitbucket and mentor junior engineers in Agile/Scrum sprints tracked in Jira.',
          'Debug, extend and support 25+ Java microservices and 15+ AI services owned by other teams; contributed to the Sales Coach backend, OAuth SSO, Slack agent middleware and API Studio.',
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
          'Integrated OpenProject task management with PostgreSQL through Spring MVC, Spring Data JPA and Hibernate microservices secured by Spring Security.',
          'Containerized with Docker Compose, added Zipkin tracing for monitoring and troubleshooting, and worked with Kafka/Zookeeper and AWS (EC2, RDS, Lambda, Systems Manager) via the AWS CLI.',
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
