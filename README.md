# VentureVerse AI

> Your private AI command center for high-stakes business decisions.

**VentureVerse AI** is a premium, offline-first Business Operating System for founders, operators, and strategic teams.  
Frame complex decisions, pressure-test scenarios, and collaborate with specialized AI Mentors in one immersive workspace.

## Why VentureVerse AI

- **Offline-first by design:** Core state and project context stay local for speed and privacy.
- **Decision intelligence:** Convert vague ideas into structured decisions with clear tradeoffs.
- **Mentor-driven analysis:** Get focused guidance from domain-specific AI personas.
- **Execution-ready workspace:** Connect decisions, docs, research, and outcomes in one place.

## Product Flowchart

```mermaid
graph TD
    A[Founder / Team Input] --> B[Decision Hub]
    B --> C[Project + Document Context]
    B --> D[Assist Panel with AI Mentors]
    C --> E[Next.js Route Handlers]
    D --> E
    E --> F[AI Providers: OpenAI / Anthropic / Groq / OpenRouter]
    F --> E
    E --> G[Streaming Insights + Recommendations]
    G --> H[Updated Decisions, Plans, and Next Actions]
    B --> I[(Zustand Local Persistence)]
    I --> B
```

## Core Capabilities

- **Decision Hub:** Simulate paths, compare outcomes, and track strategic choices.
- **AI Mentors:** Chat with specialized advisors for growth, risk, product, and operations.
- **Project Workspaces:** Organize initiatives, assumptions, and supporting context.
- **Document + Research Layer:** Ground every decision in source material and evidence.
- **Premium UX:** Futuristic visuals with fluid motion, micro-interactions, and high signal UI.

## Getting Started

1. Clone this repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure `.env.local` with your preferred AI provider keys.
4. Start development:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:3000`.

## Additional Docs

- Setup guide: `How to run Ventureverse AI/SETUP_GUIDE.md`
- Requirements: `REQUIREMENTS.md`
- Roadmap: `FUTURE_GOALS.md`
