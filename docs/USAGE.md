# Developer Guide: Usage & Deployment

Welcome to the zero-maintenance portfolio developer guide! This document provides all the technical details needed to configure, run, deploy, and onboard repositories into your portfolio system.

---

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Local Setup & Configuration](#local-setup--configuration)
   - [1. Installation](#1-installation)
   - [2. Environment Setup](#2-environment-setup)
   - [3. Master Resume Setup [THE LAZY WAY]](#3-master-resume-setup-the-lazy-way)
3. [Data Ingestion Pipeline](#data-ingestion-pipeline)
4. [Onboarding Projects via `PORTFOLIO.json`](#onboarding-projects-via-portfoliojson)
   - [Option A: Automated Onboarding with `npx skills` (Recommended)](#option-a-automated-onboarding-with-npx-skills-recommended)
   - [Option B: AI Assistant Master Prompt](#option-b-ai-assistant-master-prompt)
   - [Option C: Manual Manifest Creation](#option-c-manual-manifest-creation)
5. [Automated Intake System (GitHub Issues)](#automated-intake-system-github-issues)
6. [Deployment & Automated Sync (Vercel + GitHub Actions)](#deployment--automated-sync-vercel--github-actions)

---

## Prerequisites
* **Node.js**: `v20.0.0` or newer.
* **npm**: `v9.0.0` or newer.
* **GitHub Personal Access Token (PAT)**: Classic token with `public_repo` (or full `repo` if syncing private repos) scope. This token is required to fetch repository details and avoid rate limits.

---

## Local Setup & Configuration

### 1. Installation
Clone the repository and install all dependencies:
```bash
git clone https://github.com/vishnuj-n/the-lazy-portfolio.git
cd the-lazy-portfolio
npm install
```

### 2. Environment Setup
Create a `.env` file at the root of the project:
```bash
cp .env.example .env
```

Open `.env` and set the following variables:
```env
GITHUB_USERNAME=your-github-username
GITHUB_PAT=github_pat_your_actual_token_here
```

> [!WARNING]
> Never commit your `.env` file or your GitHub PAT to public source control. The `.gitignore` file is pre-configured to exclude `.env` files.

### 3. Master Resume Setup [THE LAZY WAY]

#### Why should I bother?
Because writing things twice is a developer sin, and keeping career history in sync manually is the fastest way to let your portfolio look outdated. 

A `master_resume.md` is the single source of truth for your entire professional timeline. It is crucial for maintaining your laziness because:
1. **Zero AI Hallucinations**: It feeds your AI coding agents with actual facts. When the onboarding skill or intake script runs, they won't make up a deployment date or guess your tech stack. They copy it directly from your file.
2. **Infinite Portability**: The next time you need to write a custom cover letter, fill out a job application, or update project descriptions, you can just toss this file into ChatGPT/Gemini and say *"Write this for me using my resume"*

#### Step-by-Step Tutorial (The 1-Minute Route):
We said it was the lazy way, so you're not writing this yourself:

1. **Grab your current resume** (PDF, Word, or plain text).
2. **Open your favorite LLM** (ChatGPT, Gemini, or Claude).
3. **Feed it your resume** along with this copy-paste prompt:
   > *"You are an expert resume parser. Transform my attached resume into a clean, factual Markdown document named `master_resume.md`. Group it into sections: Professional Summary, Education, Experience, Projects (clearly marking flagship items), Technical Skills, Leadership, Awards, and Certifications. Do not embellish or add placeholders; make it direct, clean, and developer-centric."*
4. **Save the output** as `master_resume.md` in the root directory of your portfolio repo.
5. **Done.** Now your local scripts and AI agent tools have everything they need to automate updates.

---

## Data Ingestion Pipeline

The ingestion pipeline updates the projects list by fetching remote repository data and validating your configurations. 

### Ingestion Commands

| Command | Action |
|---|---|
| `npm run fetch-data` | Contacts the GitHub API, parses `PORTFOLIO.json` manifests, and updates `src/data/projects.json`. |
| `npm run verify-assets` | Checks all URLs inside the `media` block of projects to verify they return `200 OK` and are active. |
| `npm run prepare-data` | Runs `fetch-data` followed by `verify-assets` to execute a full data preparation cycle. |
| `npm test` | Runs the automated Node.js test suite to verify ingestion logic and file schemas. |
| `npm run dev` | Starts the Vite local development server. |

### Development Workflow
To run the project locally with fresh data:
```bash
# 1. Fetch and verify your data
npm run prepare-data

# 2. Run the local dev server
npm run dev
```
Open `http://localhost:5173` to view the portfolio site.

---

## Onboarding Projects via `PORTFOLIO.json`

To make any of your public repositories appear on the portfolio site, they must contain a valid `PORTFOLIO.json` manifest at their root directory.

---

### Option A: Automated Onboarding with `npx skills` (Recommended)

You can install this project's onboarding skill directly into any of your target repositories. This allows your local AI coding agent (like Claude Code, Cursor, or Copilot) to scan your project and automatically draft a valid `PORTFOLIO.json`.

#### 1. Add the Skill to Your Target Repository
Navigate to the root directory of the project you want to onboard (e.g., `my-cool-project`), and run:
```bash
npx skills add Vishnuj-n/the-lazy-portfolio
```
This fetches the `add-to-portfolio` skill definition from the portfolio repo and installs it under `.agents/skills/add-to-portfolio/` in your current project.

#### 2. Run the Skill
Ask your AI Agent (e.g., in Claude Code or Cursor chat):
> *"add this project to my portfolio"*

The agent will read the local skill instructions to:
1. Inspect your source code, configuration files, and git history.
2. Formulate a conforming `PORTFOLIO.json` manifest.
3. Validate it automatically using the local script:
   ```bash
   node .agents/skills/add-to-portfolio/scripts/validate-portfolio.js PORTFOLIO.json
   ```

#### 3. Push and Onboard
Once the agent successfully writes `PORTFOLIO.json` at the root, commit and push it:
```bash
git add PORTFOLIO.json
git commit -m "chore: add PORTFOLIO.json manifest"
git push
```
The portfolio's automated build will pull this project in during its next sync!

---

### Option B: AI Assistant Master Prompt
If you are using a general-purpose AI assistant without support for local skills:
1. Copy the [Agent Prompt from `docs/schema.md`](docs/schema.md#agent-prompt).
2. Paste it into your AI assistant workspace.
3. Commit and push the resulting `PORTFOLIO.json`.

---

### Option C: Manual Manifest Creation
Create a `PORTFOLIO.json` file in the root of your target repo manually. Refer to the [`docs/schema.md`](file:///c:/Users/vishn/PROJECT/AUTO%20PORTOFLIO/docs/schema.md) file for the required schema and validation constraints.

You can validate it locally in your portfolio workspace:
```bash
node scripts/validate-portfolio.js /path/to/your/repo/PORTFOLIO.json
```

---

## Automated Intake System (GitHub Issues)

If you have experiences, credentials, or highlights that aren't tied to a specific GitHub repository, you can submit them directly using GitHub Issues in your portfolio repo.

### Setup & Intake Templates
The portfolio contains pre-configured Issue Templates located in `.github/ISSUE_TEMPLATE/`:
* **Credential Intake** (`credential_intake.yml`): For certifications and awards.
* **Experience Intake** (`experience_intake.yml`): For professional experience or job highlights.
* **AI/Other Highlights** (`ai_intake.yml`): For non-repository projects or miscellaneous accomplishments.

### Automated Intake Workflow
1. Create a new issue in your portfolio repository using one of the templates.
2. Fill out the structured form fields (such as Organization, Role, Dates, etc.).
3. Submit the issue.
4. The GitHub Action `.github/workflows/issue-intake.yml` triggers automatically:
   - It runs `scripts/parse-issue.js` to parse the structured markdown fields.
   - It updates the relevant JSON file (e.g. `src/data/credentials.json` or `src/data/experience.json`).
   - It submits a Pull Request back to your repository containing the changes!
   - Merging the PR updates your live portfolio site.

---

## Deployment & Automated Sync (Vercel + GitHub Actions)

To keep your portfolio running automatically without manual deploys, you can set up a weekly sync:

```
[ GitHub Actions Cron ] --(Pings Deploy Hook)--> [ Vercel Build Server ] --(Fetches Repos)--> [ Live Site ]
```

### 1. Deploy the Website to Vercel
1. Log in to Vercel and import your `the-lazy-portfolio` repository.
2. Select **Vue.js** (or Vite default) as the project type.
3. Configure the following **Environment Variables**:
   * `GITHUB_USERNAME`: Your GitHub username.
   * `GITHUB_PAT`: Your GitHub Personal Access Token.
4. Run the initial deploy.

### 2. Configure Vercel Deploy Hook
1. Go to Vercel **Settings > Git > Deploy Hooks**.
2. Create a deploy hook named `GitHub-Sync` targeted at the `main` branch.
3. Copy the generated webhook URL.

### 3. Configure GitHub Action Secrets
1. Go to your repository settings on GitHub.
2. Navigate to **Settings > Secrets and variables > Actions**.
3. Create a repository secret:
   * **Name**: `VERCEL_DEPLOY_HOOK_URL`
   * **Value**: The Vercel deploy hook URL you copied.

### 4. Enable Weekly Sync
The workflow defined in `.github/workflows/portfolio-sync.yml` is scheduled to run every Sunday at midnight (UTC). This pings Vercel's deploy hook, causing Vercel to fetch your fresh GitHub repositories, validate manifests, verify media assets, and build a fresh static page.

You can also trigger a manual build anytime by navigating to the **Actions** tab of your GitHub repository, selecting **Weekly Portfolio Sync**, and clicking **Run workflow**.
