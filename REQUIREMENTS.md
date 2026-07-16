# Tech Stack & Requirements

VentureVerse AI is built with a highly optimized, modern web stack focusing on frontend performance, local persistence, and seamless AI integration.

## Architecture

The application is intentionally designed **without** a traditional heavy backend (no PostgreSQL, no Prisma, no NextAuth). It relies on local state persistence to act as an offline-first Business OS.

## Frontend

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **UI Library:** [React 18](https://react.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) (Customized with premium dark-mode, glassmorphism, and dynamic utility classes)
- **Animations:** [Framer Motion](https://www.framer.com/motion/) (Spring physics, layout transitions, staggered reveals)
- **Components:** [Radix UI](https://www.radix-ui.com/) / shadcn-style primitive foundations
- **Icons:** [Lucide React](https://lucide.dev/)

## State Management & Persistence

- **State Manager:** [Zustand](https://github.com/pmndrs/zustand)
- **Persistence:** LocalStorage (via Zustand persist middleware)
- **Stores:** 
  - `project-store`
  - `decision-store`
  - `mentor-store`
  - `document-store`
  - `research-store`

## Backend & AI

- **API Layer:** Next.js Route Handlers (`/api/v1/...`)
- **AI Integration:** Direct LLM integrations (OpenAI, Anthropic, Groq, OpenRouter) with streaming support.
- **Data Processing:** In-memory RAG (Retrieval-Augmented Generation) mapping user documents directly to AI prompts.

## Development Requirements

- **Node.js:** v18.17.0 or higher
- **Package Manager:** npm
- **Environment Variables:**
  - Standard API keys for chosen LLM providers (e.g., `OPENAI_API_KEY`, `GROQ_API_KEY`, etc.)
