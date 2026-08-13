# Sprint Plan: Zero-Maintenance Portfolio

## Sprint Goal
Build and deploy a zero-maintenance, automated developer portfolio powered by Vite, Vue 3, Tailwind CSS, and GitHub Actions, conforming to [PLAN.md](PLAN.md) and [DESIGN.md](DESIGN.md).

---

## Sprint Roadmap

### Sprint 1: Environment Setup & Project Initialization (Completed)
- [x] Initialize Vite + Vue 3 project in root directory (`npx create-vite . --template vue`).
- [x] Configure Tailwind CSS with custom OKLCH color tokens, `Syne`, `Inter`, and `JetBrains Mono` font stacks.
- [x] Set up environment variable schemas (`.env.example`) for `GITHUB_PAT` and deploy hooks.

---

### Sprint 2: Automated Data Ingestion Pipeline & Metadata Stores (Completed)
- [x] Implement `scripts/fetch-projects.js` to fetch public repositories via GitHub API.
- [x] Implement parser for `PORTFOLIO.json` root files across repos with error boundary handling.
- [x] Implement asset verification script `scripts/verify-assets.js` to check external imagery and Google Drive links.
- [x] Add static metadata stores (`skills.json`, `certificates.json`).

---

### Sprint 3: Core Layout & Dynamic Components (Completed)
- [x] Build **Hero Component**: Dynamic header with status badge and career summary.
- [x] Build **Tier-1 Alternating Flex-Hero Engine**:
  - [x] Even/Odd alternating row layout.
  - [x] Fail-safe 100% width full-bleed hero banner for odd flagship counts.
- [x] Build **Tier-2 Projects Grid Component**: Compact grid with tech tag pills.
- [x] Build **Certifications Grid & Monogram Resolver**:
  - [x] Auto-fit CSS grid with odd-count full row span logic.
  - [x] Fallback pipeline: Direct URL $\rightarrow$ Simple Icons CDN $\rightarrow$ Initials SVG Monogram.

---

### Sprint 4: Card Micro-Interactions & Visual Styling (Completed)
- [x] Card Y-axis translate (`-4px`) and subtle teal border glow transitions on hover.
- [x] Thumbnail zoom (`1.03x`) on image hover containers.

---

### Sprint 5: Integration & E2E Testing Pipeline (Completed)
- [x] Implement Node native integration tests (`tests/integration/data-pipeline.test.js`) verifying combined execution of `fetch-projects.js` and `verify-assets.js`.
- [x] Configure Playwright E2E testing framework (`playwright.config.js`) linked to Vite web server.
- [x] Build Playwright E2E test suite (`tests/e2e/portfolio.spec.js`) across multi-viewport viewports (Desktop 1440px, Tablet 768px, Mobile 375px & 320px).
- [x] Update `package.json` test scripts (`test:unit`, `test:integration`, `test:e2e`, `test:all`).

---

### Sprint 6: Sticky Navigation & Accessible Shell (Completed)
- [x] Implement sticky top nav (`SiteNav.vue`) with glassmorphism blur (`backdrop-filter: blur(12px)`).
  - [x] Add primary navigation landmark above hero with links to Experience, Capabilities, Selected Work, Credentials, Contact.
  - [x] Offset anchor scrolling below sticky navigation with stable section IDs.
  - [x] Opaque/blurred visual fallback & preserve site shell structure.
  - [x] Full labels on tablet/desktop and responsive touch targets on mobile.
- [x] Final visual audit across viewports.

---

### Sprint 7: Production Build Verification & Dark Editorial UI Alignment (Completed)
- [x] Refactor UI components (`HeroSection.vue`, `WorkExperience.vue`, `TechStack.vue`, `TierOneProjects.vue`, `TierTwoProjects.vue`, `CertificationGrid.vue`, `ContactSection.vue`, `ProjectDetail.vue`, `App.vue`) to dark editorial theme with Fraunces, DM Sans, and JetBrains Mono fonts.
- [x] Configure dark editorial CSS color variables (`#080808` background, `#f0ede8` text, `#c8f542` vivid lime accent).
- [x] Ensure 100% dynamic data loading from `.json` datasets (`projects.json`, `experience.json`, `certifications.json`) with zero hardcoded content.
- [x] Update `CertificationLogo.vue` and `certifications.json` with brand logos (Oracle, AWS, GitHub, Postman) and themed monogram fallback badges (`rgba(200,245,66,0.04)` bg with glowing lime monospace text).
- [x] Verify unit tests (`npm run test:unit`) and integration data pipeline (`npm run test:integration`).
- [x] Verify clean production build (`npm run build` / `vite build` into `dist/`).

---

### Sprint 8: V2 Portfolio Agent Skill & Manifest Verification (Completed)
- [x] **Task 8.1:** Build custom agent skill for `"Add this project to my portfolio"`.
- [x] **Task 8.2:** Develop cross-platform schema verification & generator script for `PORTFOLIO.json`.

---

### Sprint 9: V3 Workflow Automation & AI GitHub Actions
- [ ] **Task 9.1:** Define GitHub Issue templates for project/credential intake.
- [ ] **Task 9.2:** Create issue/PR parser script to update local stores.
- [ ] **Task 9.3:** Setup `.github/workflows/portfolio-sync.yml` weekly cron sync & Vercel Deploy Hook.
- [ ] **Task 9.4:** Optional AI GitHub Action pipeline for automated issue processing and pull requests.

