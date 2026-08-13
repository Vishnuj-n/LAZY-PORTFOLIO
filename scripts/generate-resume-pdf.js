import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const resumeMdPath = path.join(rootDir, 'master_resume.md');
const outputPdfPath = path.join(rootDir, 'public', 'resume.pdf');
const outputPdfNamedPath = path.join(rootDir, 'public', 'Vishnu_J_Narayanan_Resume.pdf');

const htmlTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Vishnu J Narayanan - Resume</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

    @page {
      size: letter;
      margin: 14mm 16mm 14mm 16mm;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      color: #1a1a1a;
      background: #ffffff;
      font-size: 9.5pt;
      line-height: 1.45;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    .header {
      border-bottom: 2px solid #111111;
      padding-bottom: 10px;
      margin-bottom: 14px;
    }

    .header h1 {
      font-size: 22pt;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: #0f172a;
      line-height: 1.1;
    }

    .header .subtitle {
      font-size: 10pt;
      font-weight: 600;
      color: #0284c7;
      margin-top: 4px;
      letter-spacing: 0.01em;
    }

    .header .contact-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      font-size: 8.5pt;
      color: #475569;
      margin-top: 8px;
    }

    .header .contact-bar a {
      color: #0f172a;
      text-decoration: none;
      font-weight: 500;
    }

    .section {
      margin-bottom: 13px;
    }

    .section-title {
      font-size: 10.5pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #0f172a;
      border-bottom: 1px solid #cbd5e1;
      padding-bottom: 3px;
      margin-bottom: 8px;
    }

    .summary-text {
      color: #334155;
      font-size: 9pt;
      line-height: 1.5;
    }

    .item {
      margin-bottom: 9px;
    }

    .item-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
    }

    .item-title {
      font-weight: 700;
      font-size: 10pt;
      color: #0f172a;
    }

    .item-subtitle {
      font-weight: 600;
      color: #0284c7;
      font-size: 9pt;
    }

    .item-date {
      font-family: 'JetBrains Mono', monospace;
      font-size: 8pt;
      color: #64748b;
      font-weight: 500;
    }

    .item-details {
      font-size: 8.5pt;
      color: #475569;
      margin-top: 1px;
      font-weight: 500;
    }

    .bullet-list {
      margin-top: 4px;
      padding-left: 14px;
    }

    .bullet-list li {
      font-size: 8.8pt;
      color: #334155;
      margin-bottom: 2.5px;
      line-height: 1.4;
    }

    .skills-grid {
      display: grid;
      grid-template-columns: auto 1fr;
      column-gap: 12px;
      row-gap: 4px;
      font-size: 8.8pt;
    }

    .skills-label {
      font-weight: 700;
      color: #0f172a;
      white-space: nowrap;
    }

    .skills-val {
      color: #334155;
    }

    .cert-list {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4px 12px;
      font-size: 8.5pt;
      color: #334155;
    }

    .cert-item {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .cert-item::before {
      content: "•";
      color: #0284c7;
      font-weight: bold;
    }
  </style>
</head>
<body>

  <div class="header">
    <h1>Vishnu J Narayanan</h1>
    <div class="subtitle">Software Engineering Student &bull; Backend Systems &bull; Go &bull; Python &bull; AI Applications</div>
    <div class="contact-bar">
      <span>📍 Bengaluru, India</span>
      <span>📧 <a href="mailto:vishnujn2005@gmail.com">vishnujn2005@gmail.com</a></span>
      <span>🔗 <a href="https://github.com/Vishnuj-n">github.com/Vishnuj-n</a></span>
      <span>💼 <a href="https://linkedin.com/in/vishnu-jn">linkedin.com/in/vishnu-jn</a></span>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Professional Summary</div>
    <p class="summary-text">
      Software engineering student focused on backend systems, local-first applications, and AI-integrated software. Experienced in designing modular architectures, REST APIs, desktop applications, and workflow-driven systems using Go, Python, PostgreSQL, SQLite, and modern backend technologies. Interested in building maintainable software with clean architecture and practical AI integration.
    </p>
  </div>

  <div class="section">
    <div class="section-title">Education</div>
    
    <div class="item">
      <div class="item-header">
        <span class="item-title">Atria Institute of Technology</span>
        <span class="item-date">Nov 2023 – Oct 2027 (Expected)</span>
      </div>
      <div class="item-subtitle">Bachelor of Engineering — Computer Science & Engineering (Data Science) &bull; CGPA: 8.76</div>
      <div class="item-details">Relevant Coursework: Data Structures & Algorithms, DBMS, Operating Systems, Networks, ML, NLP</div>
    </div>

    <div class="item" style="margin-top: 6px;">
      <div class="item-header">
        <span class="item-title">Indian Institute of Technology Mandi</span>
        <span class="item-date">Mar 2025 – Present</span>
      </div>
      <div class="item-subtitle">Minor in Artificial Intelligence</div>
      <div class="item-details">Relevant Coursework: Machine Learning, Deep Learning</div>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Work Experience</div>
    <div class="item">
      <div class="item-header">
        <div>
          <span class="item-title">Ellipsonic</span>
          <span style="color: #64748b; font-size: 8.5pt;"> — Software Developer Intern</span>
        </div>
        <span class="item-date">Mar 2026 – Jul 2026</span>
      </div>
      <ul class="bullet-list">
        <li>Engineered backend REST APIs and API testing workflows using Postman for web applications.</li>
        <li>Contributed to PostgreSQL-backed applications within an Nx monorepo and containerized with Docker.</li>
        <li>Authored unit and integration test suites ensuring backend service reliability and data integrity.</li>
      </ul>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Flagship & Core Projects</div>

    <div class="item">
      <div class="item-header">
        <span class="item-title">Study Workflow System <span style="font-weight: 500; font-size: 8.5pt; color: #0284c7;">(Flagship Desktop App)</span></span>
        <span class="item-date">Go &bull; Wails &bull; React &bull; SQLite &bull; FSRS</span>
      </div>
      <ul class="bullet-list">
        <li>Architected a local-first desktop application focused on long-term learning retention with FSRS spaced repetition.</li>
        <li>Designed reading workflows integrating AI-generated quizzes, flashcards, and modular feature boundaries.</li>
      </ul>
    </div>

    <div class="item">
      <div class="item-header">
        <span class="item-title">Voice Agent Platform</span>
        <span class="item-date">Python &bull; FastAPI &bull; PydanticAI &bull; PostgreSQL &bull; pgvector</span>
      </div>
      <ul class="bullet-list">
        <li>Spearheaded a modular voice-agent architecture with interchangeable adapters for Transport, STT, LLM, TTS, and Embeddings.</li>
        <li>Built real-time speech pipeline connecting speech recognition, RAG retrieval, streaming text, and telemetry.</li>
      </ul>
    </div>

    <div class="item">
      <div class="item-header">
        <span class="item-title">WalletOS</span>
        <span class="item-date">TypeScript &bull; Express &bull; Next.js &bull; Prisma &bull; PostgreSQL &bull; Nx</span>
      </div>
      <ul class="bullet-list">
        <li>API-first wallet management platform supporting tenant-based auth, scoped API keys, session tokens, and immutable audit logs.</li>
      </ul>
    </div>

    <div class="item">
      <div class="item-header">
        <span class="item-title">Forge CLI</span>
        <span class="item-date">Go &bull; GitHub Releases</span>
      </div>
      <ul class="bullet-list">
        <li>Automated project initialization from reusable templates orchestrating ecosystem tools (Git, Python, uv, npm).</li>
      </ul>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Technical Skills</div>
    <div class="skills-grid">
      <span class="skills-label">Languages:</span>
      <span class="skills-val">Go, Python, TypeScript, JavaScript, SQL, Java, C</span>
      
      <span class="skills-label">Backend & DBs:</span>
      <span class="skills-val">FastAPI, Express, REST APIs, Prisma, PostgreSQL, SQLite, Supabase, pgvector, MongoDB</span>
      
      <span class="skills-label">AI & ML:</span>
      <span class="skills-val">PydanticAI, LangChain, RAG, Spaced Repetition (FSRS), LLM Orchestration, Embeddings</span>
      
      <span class="skills-label">Tools & Frameworks:</span>
      <span class="skills-val">React, Next.js, Vue.js, Wails, Docker, Git, Nx, Linux, Playwright, Vitest</span>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Certifications & Honors</div>
    <div class="cert-list">
      <div class="cert-item">Oracle Cloud Infrastructure 2025 Generative AI Professional</div>
      <div class="cert-item">GitHub Foundations Certified</div>
      <div class="cert-item">Runner-up — Cryptic 3.0 Hackathon</div>
      <div class="cert-item">Postman API Fundamentals Student Expert</div>
      <div class="cert-item">NPTEL Elite: Data Structures & Algorithms in Python</div>
      <div class="cert-item">AWS Solutions Architecture Simulation (Forage)</div>
    </div>
  </div>

</body>
</html>
`;

async function generatePdf() {
  console.log('Generating PDF resume...');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  await page.setContent(htmlTemplate, { waitUntil: 'networkidle' });
  
  await page.pdf({
    path: outputPdfPath,
    format: 'Letter',
    printBackground: true,
    margin: {
      top: '12mm',
      bottom: '12mm',
      left: '14mm',
      right: '14mm'
    }
  });

  // Also write to named PDF for user convenience
  fs.copyFileSync(outputPdfPath, outputPdfNamedPath);

  await browser.close();
  console.log(`✓ Resume PDF generated at: ${outputPdfPath}`);
  console.log(`✓ Named Resume PDF generated at: ${outputPdfNamedPath}`);
}

generatePdf().catch(err => {
  console.error('Failed to generate PDF resume:', err);
  process.exit(1);
});
