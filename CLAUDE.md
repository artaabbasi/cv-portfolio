# Arta Abbasi Zanjani — Portfolio Website

## Identity

- **Name**: Arta Abbasi Zanjani
- **Title**: Tech Lead · Software Architect · Distributed Systems Engineer
- **Email**: arta1382@gmail.com
- **Phone**: +98 912 045 8562
- **GitHub**: github.com/artaabbasi
- **LinkedIn**: linkedin.com/in/arta-abbasi
- **Location**: Iran

## Professional Summary

Versatile Tech Lead and Software Architect with 5+ years of experience engineering high-performance distributed systems in FinTech, InsurTech, and EdTech domains. Expert in Python ecosystems (FastAPI, Django, Flask) and advanced database engineering including horizontal sharding and indexing at enterprise scale. Proven ability to design and deliver B2C Financial Super-Apps, Blockchain-integrated payment services, secure media streaming engines, and AI-driven platforms. Applies Clean Architecture, Domain-Driven Design, and rigorous code review culture to build testable, maintainable systems. Experienced engineering mentor with a track record of leading full-stack backend teams.

## Technical Skills

| Category | Skills |
|---|---|
| Backend | FastAPI (Expert), Django, Flask, Python 3.x, REST API Design, WebSockets |
| Architecture | Clean Architecture, Microservices, Domain-Driven Design, SOA, Event-Driven Design |
| Databases | PostgreSQL (Sharding + Indexing), Redis, MongoDB, Neo4j, SQLModel, Alembic |
| AI & LLMs | LangChain, LlamaIndex, OpenAI API, Anthropic API, AI Chatbot Integration, Isolation Forest (ML) |
| Streaming | Custom HLS Streaming, FFmpeg, AES-128 Encryption, Real-time WebSocket Messaging |
| DevOps & CI/CD | Docker, GitHub Actions, GitLab CI, Celery, RabbitMQ, Redis Streams |
| Observability | Prometheus, Grafana, Structured Logging, Audit Trail Systems |
| Security | DevSecOps, OAuth2/OpenID Connect, API Rate Limiting, AES Encryption, Container Scanning |
| FinTech | Digital Wallet Systems, ACID Transactions, Payment Gateway Design, TRX/Tron Network |
| Leadership | Engineering Mentorship, System Design, Agile/Scrum, ADRs, Code Review Culture |

## Work Experience

### Tech Lead & Software Architect — Noyan Fanavar Aria (2021 – Present)

**B2C Financial & Insurance Super-App**
- Architected high-traffic B2C Super-App unifying financial & insurance services for millions of users
- Engineered ACID-compliant digital E-Wallet with zero data-integrity incidents in production
- Integrated national banking switches — reduced settlement latency by 40%
- Authored Architecture Decision Records (ADRs) for async onboarding of new engineers

**National-Scale Insurance ERP & FinTech Infrastructure**
- Optimised PostgreSQL with horizontal sharding & composite indexing — 50% latency reduction
- Led backend migration to Clean Architecture across complex claim-management workflows
- Deployed ML-driven fraud detection (Isolation Forest) with zero downtime
- Built comprehensive audit trail & structured logging for regulatory compliance
- Established code review culture & mentoring programme

**Intelligent LMS & Secure Video Streaming (Madtalk)**
- Built proprietary HLS streaming engine: FFmpeg + AES-128 + dynamic user watermarking
- Designed Fuzzy Rule Engine for automated personalised learning paths
- Built AI-powered chatbot & real-time Messaging-as-a-Service (WebSockets)
- Configured GitHub Actions CI/CD with pytest suites & container scanning
- Instrumented Prometheus + Grafana dashboards across all critical endpoints

## Projects

1. **Unified Payment Gateway Adapter** — Open Source Python package; unified Adapter Pattern for all major Iranian payment gateways
2. **Blockchain Telegram Payment Bot (TRX)** — OTC exchange bot on Tron blockchain with Anthropic/OpenAI conversational AI
3. **OTC Exchange & User Management System** — Platform for physical exchange offices with real-time transaction tracking
4. **Django Soft Delete Package** — Open Source logical deletion library for enterprise-scale Django models
5. **Smart Appointment & Booking Engine** — Scheduling system with custom overlap-prevention algorithm

## Education

- **B.Sc. Computer Engineering** — University of Zanjan (Expected 2026)
- Major GPA: 16+/20 · Database Systems: 20/20 · Advanced Programming: 19/20
- Teaching Assistant — Advanced Programming & Fundamentals of Programming (4+ consecutive semesters)

## Honours

- National Robotics Olympiad — top ranks in multiple Iranian National Robotic Olympiads
- Recognised internally for engineering leadership, systematic code review & ADR practices

---

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript
- **Package Manager**: npm
- **Design**: Terminal / UNIX CLI aesthetic (dark CRT-green theme)

## Project Structure

```
src/
  app/
    layout.tsx        # Root layout (JetBrains Mono font, metadata)
    page.tsx          # Renders <Terminal />
    globals.css       # Terminal theme + Tailwind imports
  components/
    Terminal.tsx      # Interactive terminal shell (boot, input, history)
    commands.tsx      # All command handlers — return React nodes
  lib/
    data.ts           # All personal content (single source of truth)
```

## Design Concept

Full-screen interactive terminal that responds to UNIX-style commands:
- Boot sequence on load (simulated kernel messages)
- ASCII art banner for "ARTA"
- Commands: `help`, `whoami`, `about`, `skills`, `experience`, `projects`, `education`, `contact`, `ls`, `cat <file>`, `man arta`, `sudo hire-me`, `neofetch`, `ping arta`, etc.
- Arrow keys for command history, Tab for autocomplete
- CRT scanline effect via CSS

## Dev Commands

```bash
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Production build
npm run lint     # ESLint
```

## Deployment

Target: Vercel (zero-config Next.js hosting)
