export const personal = {
  name: 'Arta Abbasi Zanjani',
  title: 'Tech Lead · Software Architect · Distributed Systems Engineer',
  email: 'arta1382@gmail.com',
  phone: '+98 912 045 8562',
  github: 'github.com/artaabbasi',
  githubUrl: 'https://github.com/artaabbasi',
  linkedin: 'linkedin.com/in/arta-abbasi',
  linkedinUrl: 'https://linkedin.com/in/arta-abbasi',
  location: 'Iran',
  yearsExp: '5+',
  summary: `Versatile Tech Lead and Software Architect with 5+ years of experience engineering
high-performance distributed systems in FinTech, InsurTech, and EdTech domains.
Expert in Python ecosystems (FastAPI, Django, Flask) and advanced database engineering
including horizontal sharding and indexing at enterprise scale. Proven ability to design
and deliver B2C Financial Super-Apps, Blockchain-integrated payment services, secure
media streaming engines, and AI-driven platforms. Applies Clean Architecture, Domain-Driven
Design, and rigorous code review culture to build testable, maintainable systems.`,
}

export const skillGroups: { label: string; icon: string; items: string[] }[] = [
  {
    label: 'Backend',
    icon: '⚙',
    items: ['FastAPI (Expert)', 'Django', 'Flask', 'Python 3.x', 'REST API Design', 'WebSockets'],
  },
  {
    label: 'Architecture',
    icon: '🏛',
    items: ['Clean Architecture', 'Microservices', 'Domain-Driven Design', 'SOA', 'Event-Driven Design'],
  },
  {
    label: 'Databases',
    icon: '🗄',
    items: ['PostgreSQL (Sharding + Indexing)', 'Redis', 'MongoDB', 'Neo4j', 'SQLModel', 'Alembic'],
  },
  {
    label: 'AI & LLMs',
    icon: '🤖',
    items: ['LangChain', 'LlamaIndex', 'OpenAI API', 'Anthropic API', 'AI Chatbot Integration', 'Isolation Forest (ML)'],
  },
  {
    label: 'Streaming',
    icon: '📡',
    items: ['Custom HLS Streaming', 'FFmpeg', 'AES-128 Encryption', 'Real-time WebSocket Messaging'],
  },
  {
    label: 'DevOps & CI/CD',
    icon: '🚀',
    items: ['Docker', 'GitHub Actions', 'GitLab CI', 'Celery', 'RabbitMQ', 'Redis Streams'],
  },
  {
    label: 'Observability',
    icon: '📊',
    items: ['Prometheus', 'Grafana', 'Structured Logging', 'Audit Trail Systems'],
  },
  {
    label: 'Security',
    icon: '🔐',
    items: ['DevSecOps', 'OAuth2 / OpenID Connect', 'API Rate Limiting', 'AES Encryption', 'Container Scanning'],
  },
  {
    label: 'FinTech',
    icon: '💳',
    items: ['Digital Wallet Systems', 'ACID Transactions', 'Payment Gateway Design', 'TRX/Tron Network'],
  },
  {
    label: 'Leadership',
    icon: '👥',
    items: ['Engineering Mentorship', 'System Design', 'Agile/Scrum', 'ADRs', 'Code Review Culture'],
  },
]

export const experience = [
  {
    role: 'Tech Lead & Software Architect',
    company: 'Noyan Fanavar Aria',
    period: '2021 – Present',
    subProjects: [
      {
        name: 'B2C Financial & Insurance Super-App',
        bullets: [
          'Architected high-traffic B2C Super-App unifying financial & insurance services for millions of users',
          'Engineered ACID-compliant digital E-Wallet with zero data-integrity incidents in production',
          'Integrated national banking switches — reduced settlement latency by 40%',
          'Authored Architecture Decision Records (ADRs) enabling async onboarding of new engineers',
        ],
      },
      {
        name: 'National-Scale Insurance ERP & FinTech Infrastructure',
        bullets: [
          'Optimised PostgreSQL with horizontal sharding & composite indexing — 50% latency reduction',
          'Led backend migration to Clean Architecture across complex claim-management workflows',
          'Deployed ML-driven fraud detection (Isolation Forest) with zero downtime',
          'Built comprehensive audit trail & structured logging for regulatory compliance',
          'Established code review culture & mentoring programme — bi-weekly design sessions',
        ],
      },
      {
        name: 'Intelligent LMS & Secure Video Streaming (Madtalk)',
        bullets: [
          'Built proprietary HLS streaming engine: FFmpeg + AES-128 + dynamic watermarking',
          'Designed Fuzzy Rule Engine for automated personalised learning paths',
          'Built AI-powered support chatbot & real-time Messaging-as-a-Service (WebSockets)',
          'Configured GitHub Actions CI/CD with pytest suites & container scanning',
          'Instrumented Prometheus + Grafana dashboards across all critical endpoints',
        ],
      },
    ],
  },
]

export const projects = [
  {
    name: 'Unified Payment Gateway Adapter',
    type: 'Open Source · Python Package',
    description: 'Python package providing a unified Adapter Pattern interface for all major Iranian payment gateways — plug-and-play integration with a single API surface.',
    tags: ['Python', 'Open Source', 'FinTech', 'Adapter Pattern'],
    stars: null,
    url: 'https://github.com/artaabbasi',
  },
  {
    name: 'Blockchain Telegram Payment Bot (TRX)',
    type: 'Personal Project',
    description: 'Automated Telegram OTC exchange bot integrated with the Tron blockchain. Non-custodial payment gateway, on-chain transaction verification, crypto-to-fiat processing, and AI-powered conversational UX via Anthropic/OpenAI APIs.',
    tags: ['Python', 'Blockchain', 'TRX/Tron', 'Telegram', 'AI'],
    stars: null,
    url: null,
  },
  {
    name: 'OTC Exchange & User Management System',
    type: 'Personal Project',
    description: 'Comprehensive management platform for physical exchange offices: real-time transaction tracking, user balance ledgers, high-security financial audit logs.',
    tags: ['Python', 'FinTech', 'Backend', 'Security'],
    stars: null,
    url: null,
  },
  {
    name: 'Django Soft Delete Package',
    type: 'Open Source · Python Package',
    description: 'Robust logical deletion library for enterprise-scale Django models. Available on GitHub with active community usage.',
    tags: ['Python', 'Django', 'Open Source', 'Enterprise'],
    stars: null,
    url: 'https://github.com/artaabbasi',
  },
  {
    name: 'Smart Appointment & Booking Engine',
    type: 'Personal Project',
    description: 'Full-stack scheduling system with custom overlap-prevention algorithm and automated user notification workflows.',
    tags: ['Python', 'Algorithms', 'Full-Stack'],
    stars: null,
    url: null,
  },
]

export const education = [
  {
    degree: 'B.Sc. Computer Engineering',
    institution: 'University of Zanjan',
    period: 'Expected 2026',
    gpa: '16+ / 20',
    courses: [
      { name: 'Database Systems', grade: '20/20' },
      { name: 'Advanced Programming', grade: '19/20' },
      { name: 'Data Structures', grade: '17.14/20' },
      { name: 'Algorithms', grade: '16/20' },
    ],
    extra: 'Teaching Assistant — Advanced Programming & Fundamentals of Programming (4+ consecutive semesters)',
  },
]

export const honours = [
  'National Robotics Olympiad — top ranks in multiple Iranian National Robotic Olympiads',
  'Recognised internally for engineering leadership, systematic code review & ADR practices',
]
