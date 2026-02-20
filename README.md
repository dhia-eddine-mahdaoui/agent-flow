# AgentFlow — AI Agent Builder Platform

> A self-service platform where anyone can point to a website URL, customize an AI chat agent, and get a deployable widget — all in under 5 minutes.

---

## 🎯 Vision

AgentFlow lets **non-technical business owners** create AI-powered support agents trained on their own website content. The entire flow is frictionless:

1. **Paste a URL** → we crawl the site and index its content  
2. **Customize the agent** → name, tone, voice, appearance, colors, bubble shape  
3. **Chat with it live** → a trial session proves the agent works before committing  
4. **Get an embed snippet** → one `<script>` tag, paste it on any site, done  

The goal is a **Typeform-meets-Intercom** experience — beautiful, opinionated defaults that "just work" but with deep customization for power users.

---

## 🏗️ Architecture Overview

```
src/
├── App.tsx                          # Root — stage router (landing → config → chat)
├── App.css                          # Page transition animation
├── index.css                        # Global design tokens, animations, utilities
├── main.tsx                         # Vite entry point
│
├── hooks/
│   └── useAgentConfig.ts            # Central state: AgentConfig type + React hook
│
├── services/
│   └── aiService.ts                 # AI response engine, scraping sim, embed codegen
│
├── data/
│   └── mockData.ts                  # Static config: tones, voices, fonts, colors, etc.
│
└── components/
    ├── LandingPage/
    │   ├── LandingPage.tsx          # Hero + bento form + Features/Pricing/FAQ/CTA/Footer
    │   └── LandingPage.css
    │
    ├── ConfigurationView/
    │   ├── ConfigurationView.tsx    # 3-column layout: scraping | controls | live preview
    │   └── ConfigurationView.css
    │
    └── TrialChat/
        ├── TrialChat.tsx            # Full chat UI with trial message limit
        ├── TrialChat.css
        ├── ChatWidgetPreview.tsx    # Reactive mini-widget (used in config preview panel)
        ├── ChatWidgetPreview.css
        ├── OnboardingModal.tsx      # Post-trial success modal with embed code
        └── OnboardingModal.css
```

### Data Flow

```
LandingPage → submits (url, description)
    ↓
App.tsx stores in AgentConfig via setMany()
    ↓
ConfigurationView → runs simulateScrape(), user tweaks config
    ↓
TrialChat → uses generateResponse() from aiService.ts
    ↓
OnboardingModal → shows generateEmbedCode() with real agent ID
```

### Key Type: `AgentConfig`

Lives in `src/hooks/useAgentConfig.ts`. This is the single source of truth passed through the entire app:

| Field             | Type                | Purpose                                      |
|-------------------|---------------------|----------------------------------------------|
| `agentName`       | `string`            | Display name in widget header                |
| `tone`            | `string`            | AI personality (friendly/professional/etc.)  |
| `voice`           | `string`            | Synthetic voice selection                    |
| `language`        | `string`            | Response language code                       |
| `font`            | `string`            | Widget font family ID                        |
| `bubbleShape`     | `string`            | Chat bubble border-radius preset             |
| `bubbleSize`      | `number`            | Chat bubble font size (range 20-80)          |
| `themeColor`      | `string`            | Primary color hex for entire widget          |
| `avatarUrl`       | `string`            | Base64 data URL from uploaded image          |
| `responseDetail`  | `number`            | Verbosity slider (0-100)                     |
| `sourceUrl`       | `string`            | The website URL submitted on landing page    |
| `siteDescription` | `string`            | Optional goal/description from landing page  |
| `siteInfo`        | `ScrapedSiteInfo`   | Populated after scraping: domain, pageCount, topics |
| `agentId`         | `string`            | Auto-generated unique agent identifier       |

---

## 🛠️ Tech Stack

| Layer       | Technology            | Why                                           |
|-------------|----------------------|-----------------------------------------------|
| Framework   | React 19 + TypeScript | Type safety, modern hooks                    |
| Build       | Vite 7               | Instant HMR, fast builds                      |
| Styling     | Vanilla CSS + Tailwind (PostCSS) | Custom design system + utility classes |
| Fonts       | Google Fonts (Inter, Space Grotesk) | Premium typography              |
| Icons       | Material Symbols Outlined | Consistent, variable-weight icon set      |
| AI Layer    | `src/services/aiService.ts` | Simulated — ready for real LLM backend  |

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
#    → http://localhost:5173
```

---

## 📍 Current State (What's Done)

### ✅ Landing Page
- Hero section with animated blob background and grid overlay
- Bento grid layout: stats sidebar, URL + description form, terminal stream
- URL validation with error states
- **Features section** — 4-card grid (Scrape, Customize, AI, Deploy)
- **How It Works** — 4 numbered steps with connecting arrows
- **Pricing** — 3-tier cards (Starter free / Pro $29 / Enterprise custom)
- **FAQ** — Accordion with 5 entries
- **Final CTA block** — dark full-width banner
- **Footer** — links + copyright
- Smooth scroll navigation between sections

### ✅ Configuration View (3-column layout)
- **Left panel** — real-time scraping simulation with animated SVG progress ring, live log feed showing crawled URLs, topic detection pills, site info display
- **Center panel** — full customization controls:
  - Avatar upload (FileReader → base64)
  - Agent name + language selector
  - Tone picker (4 options with icons + descriptions)
  - Voice selector (4 voice profiles)
  - Font family picker (4 fonts, rendered in actual font)
  - Theme color swatches + native hex color picker
  - Bubble shape selector (sharp/soft/pill) with visual preview
  - Bubble size range slider
  - Response detail slider with dynamic label (Concise/Balanced/Detailed)
- **Right panel** — live ChatWidgetPreview that reacts to every config change in real time
- Step progress breadcrumb in top bar (Setup ✓ → Configure → Trial Chat)
- Status bar at bottom showing model, domain, agent ID

### ✅ Trial Chat
- Full conversation UI with real AI responses (from `aiService.ts`)
- AI responses are **tone-aware** (friendly/professional/strict/creative prefixes)
- AI responses are **context-aware** (answers about pricing, support, features, API, etc. based on crawled site topics)
- Typing indicator animation
- Message limit system (8 messages) with live progress bar
- Warning state when nearing limit
- Agent avatar from uploaded image
- Context banner showing indexed page count and detected topics
- Configurable placeholder text based on agent name + domain

### ✅ Onboarding Modal (post-trial)
- 2-column layout: completion checklist + embed code
- 4 completion steps with real config data (pages indexed, tone, color, etc.)
- Generated embed `<script>` tag with agent-specific attributes (ID, color, name, language, tone)
- Copy-to-clipboard with success feedback
- Agent ID display
- CTA buttons (Launch Dashboard / Start New Demo)
- Support chat trigger button

### ✅ AI Service Layer (`src/services/aiService.ts`)
- URL parser + validator
- Scraping simulation (generates realistic page counts and domain-aware topics)
- Log generator (fake crawl URLs based on actual domain)
- **Tone-aware response prefixes** per personality type
- **Keyword-based RAG simulation** — matches user questions to relevant knowledge areas (pricing, support, getting started, features, API, cancellation)
- Fallback responses referencing actual site metadata
- Embed code generator with all config attributes
- Unique agent ID generator

---

## 🔮 Next Steps (What Needs To Be Done)

### Priority 1 — Backend & Real AI Integration

These are the **critical path** items to make this a real product:

- [ ] **Real web scraping backend** — replace `simulateScrape()` in `aiService.ts` with an actual crawler (e.g. Puppeteer/Playwright service, or a managed scraping API like Firecrawl). Should return extracted text content per page.
- [ ] **Vector database integration** — store scraped content as embeddings (Pinecone, Weaviate, Supabase pgvector, or ChromaDB). This enables real RAG.
- [ ] **LLM integration** — replace `generateResponse()` with real calls to Gemini, OpenAI, or Claude. Use the vector DB for retrieval-augmented generation so answers are grounded in the user's actual website content.
- [ ] **User authentication** — add sign-up / login (Firebase Auth, Supabase Auth, or Clerk). Currently there's no auth at all.
- [ ] **Agent persistence** — save `AgentConfig` to a database (Firestore, Supabase, PostgreSQL). Right now everything is ephemeral React state — refreshing the page loses all data.
- [ ] **API backend** — build a REST or tRPC API layer to handle scraping jobs, store configs, serve the widget, and proxy LLM calls.

### Priority 2 — Widget & Deployment

- [ ] **Embeddable widget bundle** — create a standalone JS bundle (separate Vite entry point) that can be loaded via the `<script>` tag shown in the onboarding modal. This widget should:
  - Fetch its config from the API using the `data-agent-id`
  - Render the chat bubble in the bottom-right corner
  - Communicate with the LLM backend
  - Match the user's chosen theme, font, colors, bubble shape
- [ ] **Widget hosting CDN** — deploy the widget JS to a CDN (CloudFront, Vercel Edge, etc.)
- [ ] **Dashboard** — the "Launch Dashboard" button in the modal currently does nothing. Build a dashboard where users can:
  - View conversation logs
  - See analytics (message volume, popular questions, satisfaction)
  - Edit agent config after creation
  - Manage billing

### Priority 3 — Features & Polish

- [ ] **Dark mode** — the CSS design tokens already use variables; add a dark mode toggle with `.dark` class and matching token overrides
- [ ] **Voice / TTS** — the voice selector is UI-only. Integrate a TTS API (ElevenLabs, Google Cloud TTS, or browser `SpeechSynthesis`) to actually play agent responses aloud
- [ ] **Multi-language responses** — the language dropdown is cosmetic. When a real LLM is connected, pass the selected language as a system prompt instruction
- [ ] **File upload in chat** — let users attach screenshots or documents in the trial chat
- [ ] **Custom training data** — beyond scraping a URL, allow users to upload PDFs, paste FAQ text, or connect a knowledge base
- [ ] **Real-time scraping WebSocket** — replace the `setInterval` scrape simulation with a WebSocket connection to the backend that streams real scraping progress
- [ ] **Agent analytics API** — track which questions are asked most, where the agent struggles, and surface this in the dashboard
- [ ] **Responsive mobile layout** — the landing page is responsive, but the config view and trial chat need mobile breakpoints (especially the 3-column config layout)
- [ ] **E2E tests** — add Playwright tests covering the full flow: landing → submit URL → configure → chat → see modal
- [ ] **Accessibility** — audit and fix ARIA labels, keyboard navigation, focus management, and screen reader support
- [ ] **Rate limiting** — the trial chat has a client-side message limit, but a real deployment needs server-side rate limiting per agent
- [ ] **Custom domains** — allow enterprise users to serve their widget from `chat.theirdomain.com`

### Priority 4 — Business Logic

- [ ] **Stripe integration** — wire up the pricing plans to actual Stripe subscriptions
- [ ] **Usage metering** — track messages per month per agent, enforce plan limits
- [ ] **Team management** — let multiple team members manage the same agents (RBAC)
- [ ] **Email notifications** — send alerts when an agent gets its first conversation, when usage is near the limit, etc.
- [ ] **Onboarding email sequence** — after trial, send the embed code + setup guide via email

---

## 🗂️ Key Files to Understand First

If you're just starting, read these files in this order:

1. **`src/hooks/useAgentConfig.ts`** — the central state shape (tiny file, read first)
2. **`src/App.tsx`** — the stage router, shows how the 3 pages connect
3. **`src/services/aiService.ts`** — the AI simulation layer you'll replace with real backends
4. **`src/data/mockData.ts`** — all static config options (tones, voices, colors, etc.)
5. **`src/components/LandingPage/LandingPage.tsx`** — the entry point users see
6. **`src/components/ConfigurationView/ConfigurationView.tsx`** — the most complex component
7. **`src/components/TrialChat/TrialChat.tsx`** — the chat that uses `generateResponse()`
8. **`src/index.css`** — design tokens, animations, and global utilities

---

## 🎨 Design System Notes

- **Primary color**: `#4f46e5` (Indigo) — defined as `--primary` in `index.css`
- **Typography**: Inter (body) + Space Grotesk (display) — imported via Google Fonts
- **Border radius philosophy**: generous radii everywhere (16px inputs, 24px cards, 2.5rem main panels)
- **Glass effects**: `.glass`, `.glass-dark`, `.glass-card` utility classes for backdrop-blur cards
- **Animations**: all defined as `@keyframes` in `index.css` with matching `.animate-*` utility classes
- **Spacing**: generous whitespace, compact-feeling information density
- **Icons**: Material Symbols Outlined (variable weight), used as `<span className="material-symbols-outlined">icon_name</span>`

---

## 📝 Environment Notes

- No `.env` file is needed currently (no API keys)
- When you add LLM integration, create `.env` with `VITE_GEMINI_API_KEY` or similar
- The Tailwind config is in `postcss.config.js` — the project uses Tailwind v4 with PostCSS
- TypeScript is strict — see `tsconfig.json`

---

*Built with React, Vite, and way too much CSS. Good luck. 🫡*
