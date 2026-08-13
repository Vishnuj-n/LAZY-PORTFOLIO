# ⚡ Architecture & How It Works — Simple Guide

Welcome to **The Lazy Portfolio**! This document explains how the entire project works in plain, simple English—no complex jargon required.

---

## 🎯 The Main Idea in 30 Seconds

Normally, every time you build a new project or earn a certificate, you have to manually open your portfolio's code, add new HTML/CSS components, and redeploy. 

**The Lazy Portfolio changes that:**
1. You add a small text file called `PORTFOLIO.json` inside your project's GitHub repository.
2. This portfolio site **automatically fetches** that information from GitHub.
3. The website **updates itself** with your latest work without you touching any frontend code!

---

## 🔄 How the System Works (3 Simple Steps)

```mermaid
flowchart LR
    A["1️⃣ Your GitHub Repos<br><i>(With PORTFOLIO.json)</i>"] -->|"Fetch Data"| B["2️⃣ Automated Pipeline<br><i>(scripts/fetch-projects.js)</i>"]
    B -->|"Build & Render"| C["3️⃣ Vue 3 Website<br><i>(Your Live Portfolio)</i>"]
```

### Step 1: Data Ingestion (Fetching your work)
* A script ([`scripts/fetch-projects.js`](./scripts/fetch-projects.js)) connects to the GitHub API.
* It looks for repositories with a `PORTFOLIO.json` file.
* It checks all project images and videos to make sure no links are broken ([`scripts/verify-assets.js`](./scripts/verify-assets.js)).
* It saves all clean data into [`src/data/projects.json`](./src/data/projects.json).

### Step 2: Intake via GitHub Issues (Non-code achievements)
* Got a new job, certificate, or non-code achievement?
* Submit a simple GitHub Issue!
* An automated action runs [`scripts/parse-issue.js`](./scripts/parse-issue.js) to parse your issue and open a Pull Request automatically.

### Step 3: Display (The Website)
* The Vue 3 frontend reads the generated data files in `src/data/`.
* It displays your featured projects, skills, education, and work experience in a modern dark-themed layout.

---

## 🗺️ Visual Architecture Overview

Here is how all the pieces connect together:

```mermaid
graph TD
    subgraph "1. Sources (Where Data Comes From)"
        GH_REPOS["GitHub Repositories<br><code>PORTFOLIO.json</code>"]
        GH_ISSUES["GitHub Issues<br><i>(Certificates & Jobs)</i>"]
        LOCAL_FILES["Local JSON Files<br><code>src/data/*.json</code>"]
    end

    subgraph "2. Pipeline (Processing the Data)"
        FETCH["fetch-projects.js"]
        VERIFY["verify-assets.js"]
        PARSE["parse-issue.js"]
        FINAL_JSON["src/data/projects.json"]
    end

    subgraph "3. Frontend (What Visitors See)"
        SITE["Vue 3 Web App"]
        HOME["Home Page<br><i>(Projects, Skills, Experience)</i>"]
        DETAIL["Project Details Page<br><i>(Deep dive into 1 project)</i>"]
    end

    GH_REPOS --> FETCH
    LOCAL_FILES --> FETCH
    FETCH --> VERIFY
    VERIFY --> FINAL_JSON

    GH_ISSUES --> PARSE
    PARSE --> LOCAL_FILES

    FINAL_JSON --> SITE
    SITE --> HOME
    SITE --> DETAIL
```

---

## 📂 Project Structure Made Easy

Here is what each important directory does:

* 📁 [**`scripts/`**](./scripts): Automations that fetch, validate, and verify project data.
* 📁 [**`src/components/`**](./src/components): UI components like project cards, tech stack pills, and experience timelines.
* 📁 [**`src/views/`**](./src/views): The two main screens ([`HomeView.vue`](./src/views/HomeView.vue) and [`ProjectDetail.vue`](./src/views/ProjectDetail.vue)).
* 📁 [**`src/data/`**](./src/data): JSON files storing profile, education, experience, and project data.
* 📁 [**`docs/`**](./docs): Detailed guides for setup, design system tokens, and schemas.

---

## 🛠️ Handy Commands Cheat Sheet

| Command | What it does |
|---|---|
| `npm run prepare-data` | Downloads the latest projects from GitHub and verifies media links |
| `npm run dev` | Starts the website locally on your computer for previewing |
| `npm run build` | Bundles the website into production-ready static files |
| `npm run test` | Runs test suites to make sure everything works properly |

---

> 💡 **Summary**: You build cool stuff and upload it to GitHub. The Lazy Portfolio automatically ingests it and keeps your portfolio fresh with zero manual upkeep!
