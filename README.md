# The Lazy Portfolio™*

> **Update where you work. Your portfolio follows.**

*\*Not actually trademarked—we were too lazy to file the paperwork.*

A low-maintenance portfolio system for developers who would rather build projects than maintain websites. Built with Vue 3, Vite, and Tailwind CSS.

---

## Why?

Every developer has built (or wanted to build) a portfolio.

The problem isn't creating it. The problem is **keeping it up to date**.

A new project. A new certificate. A new achievement. A better demo video.  

It all starts with:
> *"I'll update it later."*

Eventually, your portfolio becomes a snapshot of who you were months ago—not what you're building today.

**The Lazy Portfolio** fixes that by decoupling project metadata from portfolio website maintenance.

---

## Architecture Concept

Instead of editing your portfolio website every time you build something new, your portfolio website acts purely as an **aggregator**.

```text
[ Your Portfolio Site ] (the-lazy-portfolio)
       │
       ├── Ingests via GitHub API
       │
       ├──► repo-1 / PORTFOLIO.json
       ├──► repo-2 / PORTFOLIO.json
       └──► repo-3 / PORTFOLIO.json
```

* 🚫 **No duplicate information** to write or update.
* 🚫 **No editing React/Vue component code** to add a project.
* 🚫 **No manual entry maintenance**.

---

## 📚 Documentation Index

To make this system easy to use, customize, and extend, we've broken the documentation down into dedicated guides:

| Guide | Description |
|---|---|
| 🛠️ [**Developer & Setup Guide**](file:///c:/Users/vishn/PROJECT/AUTO%20PORTOFLIO/docs/USAGE.md) | Complete step-by-step instructions on setting up the environment, running the ingestion pipeline, deploying to Vercel, and configuring workflows. |
| 📋 [**`PORTFOLIO.json` Schema**](file:///c:/Users/vishn/PROJECT/AUTO%20PORTOFLIO/docs/schema.md) | Detailed documentation on required and optional fields, manifest validation rules, and the generated metadata schema. |
| 🤖 [**Onboarding Projects with `npx skills`**](file:///c:/Users/vishn/PROJECT/AUTO%20PORTOFLIO/docs/USAGE.md#option-a-automated-onboarding-with-npx-skills-recommended) | Learn how to use Vercel's `npx skills` tool to install our onboarding agent skill directly into any repository. |
| 📥 [**Automated Intake System**](file:///c:/Users/vishn/PROJECT/AUTO%20PORTOFLIO/docs/USAGE.md#automated-intake-system-github-issues) | Submit certifications, jobs, and non-repo accomplishments via GitHub Issue templates and let automation create automated PRs for you. |
| 🎨 [**Design & OKLCH Theme Tokens**](file:///c:/Users/vishn/PROJECT/AUTO%20PORTOFLIO/docs/DESIGN.md) | The editorial visual framework, typography, and OKLCH color token guidelines. |
| 🏗️ [**Architecture & Roadmap**](file:///c:/Users/vishn/PROJECT/AUTO%20PORTOFLIO/docs/PLAN.md) | Execution phases, core pipeline design, and V1 to V3 system roadmap. |

---

## Quick Start (30-Second Setup)

Want to see it run right now? Make sure you have **Node.js v20+** and run:

```bash
# 1. Clone this repository
git clone https://github.com/vishnuj-n/the-lazy-portfolio.git
cd the-lazy-portfolio

# 2. Install dependencies
npm install

# 3. Configure credentials (.env)
cp .env.example .env
# Edit .env and set your GITHUB_USERNAME and GITHUB_PAT token!

# 4. Fetch your project data and start local server
npm run prepare-data
npm run dev
```

For advanced settings, asset verification configs, and deployment guides, check out the [Developer & Setup Guide](file:///c:/Users/vishn/PROJECT/AUTO%20PORTOFLIO/docs/USAGE.md).

---

## Roadmap & Feature Status

* 🟢 **v1 (Completed)**: Automated GitHub API ingestion, `PORTFOLIO.json` schema validation, responsive Vue 3 editorial site.
* 🟢 **v2 (Completed)**: LLM Master Prompt (`docs/schema.md`) & AI Agent skill (`add-to-portfolio`) for 1-command manifest generation.
* 🟢 **v3 (Completed)**: **GitHub Issue Templates & Intake Automation** — Add new credentials, experience, or AI/non-repo highlights directly via GitHub Issues! Automated workflow parses issues and creates automated PRs.
* 🟡 **v4 (Active / Next)**: **AI GitHub Actions Pipeline** — Advanced natural-language issue parsing and automated verification via LLM adapters.

---

## Philosophy & Contributing

Your portfolio shouldn't become another side project.  
The work you're already doing should keep it alive.

Ideas, discussions, and pull requests are welcome!
