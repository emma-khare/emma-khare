#!/usr/bin/env bun
/**
 * build-resume-pdf.mjs — regenerate public/emma-khare-resume.pdf
 *
 * The résumé page mirrors /resume, so both have to move together. This lays the
 * same content out as a two-page Letter PDF with Chrome's print engine: no
 * extra dependencies, selectable text, and real page breaks.
 *
 *   bun scripts/build-resume-pdf.mjs
 */
import { execFile } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";

const run = promisify(execFile);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public/emma-khare-resume.pdf");

const CHROME =
  process.env.CHROME_PATH ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const NAME = "Emma Khare";
const DISCIPLINE = "Client Engagement Manager · Onboarding, Training &amp; Project Delivery";
const CONTACT = [
  "San Jose, CA",
  "(402) 889-7712",
  "emmakhare24@gmail.com",
  "linkedin.com/in/emma-khare",
  "github.com/emma-khare",
];

const SUMMARY =
  "Client-facing project lead with 3 years of experience onboarding people to new products and processes. At Apple, I run large-scale projects from kickoff to final handoff, train moderators, and write the step-by-step guides they use. I led outreach for a 90+ family program and helped raise retention 20% and engagement 30%. I explain complex steps in plain language and keep 5+ teams on one plan.";

const HIGHLIGHTS = [
  "Trained 2 moderators and oversaw a parallel setup. The team doubled session output with no protocol drift.",
  "Led outreach, scheduling, and ongoing communication for a 90+ family program, contributing to a 20% retention increase and a 30% engagement gain.",
  "Presented findings to the CEO, CFO, and product managers at a conversational-AI company.",
  "Found a US and China team communication breakdown and escalated it with a recommended fix.",
  "Wrote the playbook global teams adopted across 5+ locales and languages. It became the template for a 1,000-participant study.",
  "Led hundreds of collection sessions on schedule and kept 5+ teams aligned on timelines, blockers, and risks in one shared tracker.",
];

const EXPERIENCE = [
  {
    role: "Study Coordinator",
    org: "Apple (contract via Akkodis)",
    meta: "Cupertino, CA · Oct 2026 – Present",
    bullets: [
      "Own large-scale collection projects from kickoff to final handoff. Track timelines and milestones across hundreds of sessions, and report progress, blockers, and risks to engineering and operations partners in one shared tracker.",
      "Support onsite moderators and partner teams each phase. Share status and clear blockers early.",
      "Train moderators and partner teams on each new study. Write the setup, teardown, and troubleshooting guides they use, so people with different technical skill levels run the process the same way.",
      "Diagnose hardware and software problems during live sessions. Turn each root cause into a documented fix and a process update that stops a repeat.",
    ],
  },
  {
    role: "UX Researcher / Study Moderator",
    org: "Apple (contract via INSPYR Solutions)",
    meta: "Cupertino, CA · Jan 2026 – Oct 2026",
    bullets: [
      "Managed 4+ end-to-end study projects across iPhone, iPad, Mac, Vision Pro, and AirPods. Turned open questions into clear plans and repeatable protocols.",
      "Moderated 50+ one-hour sessions and tracked 100+ participants. Trained 2 moderators and oversaw a parallel setup; the team doubled output without protocol drift.",
      "Wrote the playbook global teams adopted across 5+ locales and languages. It became the template for later phases, including a 1,000-participant study.",
      "Brought 5+ teams with competing needs onto one plan, then reported findings in plain summaries that shaped product decisions.",
    ],
  },
  {
    role: "User Experience Designer",
    org: "Luv Health Inc.",
    meta: "Los Angeles, CA (Remote) · Dec 2025 – Jan 2026",
    bullets: [
      "Worked directly with the CEO and CFO at an early-stage healthcare company. Onboarded engineers to develop its first product iterations.",
      "Researched fast-care companies such as ZocDoc and designed questionnaires and interface prototypes.",
    ],
  },
  {
    role: "Education Specialist, Program Evaluation",
    org: "Omaha Public Schools",
    meta: "Omaha, NE · Apr 2024 – Aug 2025",
    bullets: [
      "Managed outreach, scheduling, and ongoing communication for a 90+ family program. Contributed to a 20% retention increase and a 30% engagement gain.",
      "Built and ran a mixed-methods evaluation (surveys, interviews, program data) and presented findings to district staff and funders in plain language.",
      "Won $35K+ in program funding through grant writing and partner coordination.",
    ],
  },
  {
    role: "UX Research Intern",
    org: "Woaf Meow (conversational AI, US and China markets)",
    meta: "Remote · Jan 2024 – Sep 2025",
    bullets: [
      "Ran usability sessions for a conversational-AI pet-care app and a companion wearable concept with US and China cohorts. Found differences in onboarding and navigation and shared them with product teams.",
      "Designed and analyzed surveys, then turned findings into personas, journey maps, and reports that guided market-expansion priorities.",
      "Presented findings to the CEO, CFO, and product managers. Found a communication breakdown between US and China teams in study data and escalated it with a recommended fix.",
    ],
  },
];

const EARLIER = [
  {
    title: "Project Coordinator, Indigeneity, Identity &amp; Ireland, Miami University (2022).",
    text: "Coordinated interviews, consent, IRB, and travel logistics with Foras na Gaeilge and Údarás na Gaeltachta.",
  },
  {
    title: "NSF REU Fellow, University of Oregon (2022).",
    text: "Built the research database (40% lift in use) and presented to 200+ stakeholders.",
  },
  {
    title: "Teaching Assistant, Elkhorn Public Schools (Jan 2024 – Apr 2024).",
    text: "Built and adapted materials for students from different cultural and language backgrounds. Coordinated with teachers across subjects to design lessons.",
  },
];

const SERVICE = [
  "Presentations: UNMC High School Alliance, education materials; Miami Tribe of Oklahoma, social media research.",
  "Customer service &amp; volunteering: Starbucks · Target · J.Crew · Madewell · Nebraska Furniture Mart · grocery stores. Volunteer at retirement homes, churches, halfway houses, Ronald McDonald House, and hospitals.",
];

const PROJECTS = [
  {
    title: "Can We Trust an LLM Judge?",
    meta: "LLM judge reliability · Independent · 2026",
    bullets: [
      "Repeated an LLM judge eight times per item and measured reliability with Cohen's kappa and bootstrap confidence intervals.",
      "Found reliability of 0.85 on clear cases and 0.10 on ambiguous ones; a single call agreed with a human annotator at kappa 0.67, a majority of eight at 0.89.",
    ],
  },
  {
    title: "Measuring AI Fluency: Building &amp; Validating an Instrument",
    meta: "Instrument design · construct validity · Independent · 2026",
    bullets: [
      "Wrote an AI fluency rubric, then validated it against human judgment: Spearman's rho 0.96, within one level 100% of the time, Krippendorff's alpha 0.90.",
      "Reported the validation evidence alongside the scale so the rubric's limits travel with it.",
    ],
  },
  {
    title: "Learning Signals: Capability vs. Engagement",
    meta: "Measurement · learning sciences · Independent · 2026",
    bullets: [
      "Built a tool that reads a tutoring transcript and scores evidence of skill building rather than session activity.",
      "Separated capability from engagement so an active session cannot pass as learning.",
    ],
  },
  {
    title: "Socratic vs. Direct Tutoring: An A/B Experiment",
    meta: "Experimental design · statistical power · Independent · 2026",
    bullets: [
      "Ran a known-truth A/B validation that detected a real effect (d = 0.59, p &lt; 0.001) and returned null when there was none (p = 0.91).",
      "Showed a real effect being missed 70% of the time at small samples, and reported the power needed to detect it.",
    ],
  },
];

const SKILLS = [
  {
    group: "Client onboarding &amp; adoption",
    items:
      "Client onboarding · product training and support · step-by-step setup and troubleshooting guides · SOPs and playbooks · partner training · rollouts across 5+ locales",
  },
  {
    group: "Project &amp; stakeholder management",
    items:
      "End-to-end project ownership (kickoff to handoff) · timeline and milestone tracking · status, blocker, and risk reporting · logistics and escalation paths · process improvement · 5+ cross-functional teams",
  },
  {
    group: "Communication &amp; training",
    items:
      "Day-to-day support for moderators and partner teams · plain-language presentations and visuals · gathering feedback · cross-cultural communication · facilitation and training",
  },
  {
    group: "Analytical &amp; technical",
    items:
      "Python · Excel / Google Sheets (trackers, pivot tables) · survey design and analysis · data quality checks · Figma · currently learning system design, Asana, Jira, Notion, and CRM basics",
  },
];

const CERTS = [
  "SAP Professional Fundamentals, SAP via Coursera · Sep 2025",
  "Foundations of UX Design, Google via Coursera · Aug 2025",
  "Coding for Beginners 1: Python, Udemy · Apr 2025",
  "A to Z Grantwriting (2.4 CEU), University of Nebraska Omaha · Apr 2024",
];

const LANGUAGES = [
  "Myaamiaataweenki (Miami-Illinois), active speaker",
  "English, native",
  "Research experience: Irish (Gaeilge), Hanis, Coos, Miluk",
];

const projects = (list) =>
  list
    .map(
      (p) => `
      <div class="job">
        <div class="job-head">
          <p class="job-title">${p.title}</p>
          <p class="job-meta">${p.meta}</p>
        </div>
        <ul class="bullets">
          ${p.bullets.map((b) => `<li>${b}</li>`).join("\n")}
        </ul>
      </div>`,
    )
    .join("\n");

const jobs = (list) =>
  list
    .map(
      (job) => `
      <div class="job">
        <div class="job-head">
          <p class="job-title">${job.role} <span class="org">· ${job.org}</span></p>
          <p class="job-meta">${job.meta}</p>
        </div>
        <ul class="bullets">
          ${job.bullets.map((b) => `<li>${b}</li>`).join("\n")}
        </ul>
      </div>`,
    )
    .join("\n");

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>${NAME}, Résumé</title>
    <style>
      @page { size: Letter; margin: 0.36in 0.52in 0.3in; }
      * { box-sizing: border-box; }
      html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      body {
        margin: 0;
        font-family: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
        font-size: 8.85pt;
        line-height: 1.22;
        color: #3a1c25;
      }
      .eyebrow {
        margin: 0 0 5pt;
        font-family: "SF Mono", "Menlo", monospace;
        font-size: 7.4pt;
        font-weight: 600;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: #98203f;
      }
      h1 {
        margin: 0;
        font-size: 25pt;
        font-weight: 600;
        letter-spacing: -0.01em;
        line-height: 1.05;
      }
      .discipline {
        margin: 4pt 0 0;
        font-size: 9.4pt;
        color: #98203f;
      }
      .contact {
        margin: 3pt 0 0;
        font-size: 8.6pt;
        color: #5d3b45;
      }
      .rule {
        height: 1px;
        background: #c39a3c;
        margin: 11pt 0 0;
      }
      .hiring {
        margin: 7pt 0 0;
        font-size: 9.1pt;
        color: #98203f;
      }
      .hiring strong { font-weight: 600; }
      .summary {
        margin: 6pt 0 0;
        font-size: 9.4pt;
        line-height: 1.35;
      }
      h2 {
        margin: 6pt 0 3pt;
        padding-bottom: 2.5pt;
        border-bottom: 1px solid #e2d3c6;
        font-family: "SF Mono", "Menlo", monospace;
        font-size: 7.6pt;
        font-weight: 600;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: #98203f;
      }
      .job { margin: 0 0 3pt; break-inside: avoid; }
      .job-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 12pt;
      }
      .job-title {
        margin: 0;
        font-size: 10.4pt;
        font-weight: 600;
      }
      .org { font-weight: 400; color: #6b4550; }
      .job-meta {
        margin: 0;
        flex: none;
        font-family: "SF Mono", Menlo, monospace;
        font-size: 7.4pt;
        letter-spacing: 0.04em;
        color: #8a616c;
        white-space: nowrap;
      }
      .bullets { margin: 2.5pt 0 0; padding: 0; list-style: none; }
      .bullets li {
        position: relative;
        margin: 0 0 0.5pt;
        padding-left: 11pt;
      }
      .bullets li::before {
        content: "";
        position: absolute;
        left: 2pt;
        top: 0.52em;
        width: 3pt;
        height: 3pt;
        border-radius: 50%;
        background: #98203f;
      }
      table.skills { width: 100%; border-collapse: collapse; }
      table.skills th {
        width: 30%;
        padding: 2.2pt 10pt 2.2pt 0;
        vertical-align: top;
        text-align: left;
        font-family: "SF Mono", Menlo, monospace;
        font-size: 7.2pt;
        font-weight: 600;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: #6b4550;
      }
      table.skills td {
        padding: 2.2pt 0;
        vertical-align: top;
        border-bottom: 1px solid #eee1d6;
      }
      table.skills tr:last-child td { border-bottom: 0; }
      .plain { margin: 0; padding: 0; list-style: none; }
      .plain li { margin: 0 0 2.5pt; }
      .earlier { margin: 0 0 2.5pt; }
      .service { margin: 0 0 2.5pt; font-size: 8.4pt; color: #6b4550; }
      .two-col { display: flex; gap: 24pt; }
      .two-col > div { flex: 1; }
      .edu-title { margin: 0; font-size: 10.4pt; font-weight: 600; }
      .edu-meta {
        margin: 1pt 0 0;
        font-family: "SF Mono", Menlo, monospace;
        font-size: 7.4pt;
        letter-spacing: 0.04em;
        color: #8a616c;
      }
      .edu-body { margin: 2pt 0 0; }
    </style>
  </head>
  <body>
    <header>
      <p class="eyebrow">Résumé</p>
      <h1>${NAME}</h1>
      <p class="discipline">${DISCIPLINE}</p>
      <p class="contact">${CONTACT.join(" · ")}</p>
      <div class="rule"></div>
      <p class="hiring"><strong>Hiring for this?</strong> Start an email: emmakhare24@gmail.com</p>
    </header>

    <p class="summary">${SUMMARY}</p>

    <h2>Client engagement highlights</h2>
    <ul class="bullets">
      ${HIGHLIGHTS.map((h) => `<li>${h}</li>`).join("\n")}
    </ul>

    <h2>Experience</h2>
    ${jobs(EXPERIENCE)}

    <h2>Earlier experience &amp; service</h2>
    ${EARLIER.map((e) => `<p class="earlier"><strong>${e.title}</strong> ${e.text}</p>`).join("\n")}
    ${SERVICE.map((s) => `<p class="service">${s}</p>`).join("\n")}

    <h2>Selected projects</h2>
    ${projects(PROJECTS)}

    <h2>Core skills</h2>
    <table class="skills">
      ${SKILLS.map((s) => `<tr><th>${s.group}</th><td>${s.items}</td></tr>`).join("\n")}
    </table>

    <h2>Education</h2>
    <p class="edu-title">B.A. Anthropology <span class="org">· Miami University, Oxford, OH</span></p>
    <p class="edu-meta">Dec 2022</p>
    <p class="edu-body">
      Summa Cum Laude · GPA 3.98/4.00 · Minor: Linguistics · Study abroad: MUDEC,
      Luxembourg (Fall 2022).
    </p>

    <div class="two-col" style="margin-top: 6pt">
      <div>
        <h2 style="margin-top: 0">Certifications</h2>
        <ul class="plain">${CERTS.map((c) => `<li>${c}</li>`).join("")}</ul>
      </div>
      <div>
        <h2 style="margin-top: 0">Languages</h2>
        <ul class="plain">${LANGUAGES.map((l) => `<li>${l}</li>`).join("")}</ul>
      </div>
    </div>
  </body>
</html>`;

const dir = await mkdtemp(path.join(tmpdir(), "resume-pdf-"));
try {
  const page = path.join(dir, "resume.html");
  await writeFile(page, html, "utf8");
  await run(CHROME, [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    `--user-data-dir=${path.join(dir, "profile")}`,
    `--print-to-pdf=${OUT}`,
    pathToFileURL(page).href,
  ]);
} finally {
  await rm(dir, { recursive: true, force: true });
}

const { size } = await stat(OUT);
console.log(`wrote public/emma-khare-resume.pdf (${Math.round(size / 1024)} KB)`);
