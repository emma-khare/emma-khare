import { createFileRoute, Link } from "@tanstack/react-router";
import { FadeIn, PageWrap } from "@/components/Motion";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Résumé | Emma Khare" },
      {
        name: "description",
        content:
          "Emma Khare, engagement manager. Résumé: client engagement, onboarding, training, project delivery, experience, skills, education.",
      },
      { property: "og:title", content: "Résumé, Emma Khare" },
      { property: "og:description", content: "Emma Khare, engagement manager: client engagement, onboarding, training, and project delivery. Résumé." },
    ],
  }),
  component: Resume,
});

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

const SKILLS: { group: string; items: string }[] = [
  {
    group: "Client onboarding & adoption",
    items:
      "Client onboarding · product training and support · step-by-step setup and troubleshooting guides · SOPs and playbooks · partner training · rollouts across 5+ locales",
  },
  {
    group: "Project & stakeholder management",
    items:
      "End-to-end project ownership (kickoff to handoff) · timeline and milestone tracking · status, blocker, and risk reporting · logistics and escalation paths · process improvement · 5+ cross-functional teams",
  },
  {
    group: "Communication & training",
    items:
      "Day-to-day support for moderators and partner teams · plain-language presentations and visuals · gathering feedback · cross-cultural communication · facilitation and training",
  },
  {
    group: "Analytical & technical",
    items:
      "Python · Excel / Google Sheets (trackers, pivot tables) · survey design and analysis · data quality checks · Figma · currently learning system design, Asana, Jira, Notion, and CRM basics",
  },
];

const EXPERIENCE: {
  role: string;
  org: string;
  meta: string;
  bullets: string[];
}[] = [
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
    title: "Project Coordinator, Indigeneity, Identity & Ireland, Miami University (2022).",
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
  "Customer service & volunteering: Starbucks · Target · J.Crew · Madewell · Nebraska Furniture Mart · grocery stores. Volunteer at retirement homes, churches, halfway houses, Ronald McDonald House, and hospitals.",
];

const PROJECTS: { title: string; meta: string; bullets: string[] }[] = [
  {
    title: "Can We Trust an LLM Judge?",
    meta: "LLM judge reliability · Independent · 2026",
    bullets: [
      "Repeated an LLM judge eight times per item and measured reliability with Cohen's kappa and bootstrap confidence intervals.",
      "Found reliability of 0.85 on clear cases and 0.10 on ambiguous ones; a single call agreed with a human annotator at kappa 0.67, a majority of eight at 0.89.",
    ],
  },
  {
    title: "Measuring AI Fluency: Building & Validating an Instrument",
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
      "Ran a known-truth A/B validation that detected a real effect (d = 0.59, p < 0.001) and returned null when there was none (p = 0.91).",
      "Showed a real effect being missed 70% of the time at small samples, and reported the power needed to detect it.",
    ],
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

function Row({
  label,
  children,
  prominent = false,
}: {
  label: string;
  children: React.ReactNode;
  /** Renders the label as a section heading instead of an eyebrow. */
  prominent?: boolean;
}) {
  return (
    <section className="mx-auto max-w-5xl px-6 lg:px-12 py-12 border-t border-hairline">
      <div className="grid gap-8 md:grid-cols-12">
        <FadeIn className="md:col-span-4">
          {prominent ? (
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight">{label}</h2>
          ) : (
            <p className="label-mono">{label}</p>
          )}
        </FadeIn>
        <div className="md:col-span-8">{children}</div>
      </div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map((b, i) => (
        <li key={i} className="flex gap-3 text-foreground/85 text-pretty leading-relaxed">
          <span className="text-pink-ink select-none" aria-hidden="true">—</span>
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

function Resume() {
  return (
    <PageWrap>
      {/* Header */}
      <section className="mx-auto max-w-5xl px-6 lg:px-12 pt-24 pb-10 lg:pt-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <FadeIn>
            <p className="label-mono mb-6">Résumé</p>
            <h1 className="font-display text-5xl md:text-7xl tracking-tight max-w-[16ch] text-balance">
              The <span className="gradient-ink">long form</span>.
            </h1>
            <p className="mt-5 text-lg text-foreground/80">
              Client Engagement Manager · Onboarding, Training &amp; Project Delivery
            </p>
            <p className="mt-2 label-mono max-w-full break-words">
              San Jose, CA ·{" "}
              <a href="tel:+14028897712" className="link-underline">(402) 889-7712</a>{" "}
              ·{" "}
              <a href="mailto:emmakhare24@gmail.com" className="link-underline">emmakhare24@gmail.com</a>{" "}
              ·{" "}
              <a href="https://www.linkedin.com/in/emma-khare/" target="_blank" rel="noreferrer" className="link-underline">
                LinkedIn ↗
              </a>{" "}
              ·{" "}
              <a href="https://github.com/emma-khare" target="_blank" rel="noreferrer" className="link-underline">
                GitHub ↗
              </a>
            </p>
          </FadeIn>
          <FadeIn delay={0.2} className="flex gap-3">
            <a
              href="/emma-khare-resume.pdf"
              download
              className="rounded-full bg-foreground text-background px-5 py-2.5 text-sm font-medium hover:scale-[1.02] transition-transform"
            >
              Download PDF ↓
            </a>
            <a
              href="/emma-khare-resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-foreground/80 px-5 py-2.5 text-sm font-medium hover:bg-foreground hover:text-background transition-colors"
            >
              Open in tab ↗
            </a>
          </FadeIn>
        </div>

        <FadeIn delay={0.1}>
          <p className="mt-10 font-display text-2xl md:text-3xl leading-snug text-balance max-w-[46ch]">
            {SUMMARY}
          </p>
        </FadeIn>
        <FadeIn delay={0.15} className="mt-8">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-5 py-2.5 text-sm font-medium hover:scale-[1.02] transition-transform"
          >
            Hiring for this? Start an email →
          </Link>
        </FadeIn>
      </section>

      {/* Client engagement highlights */}
      <Row label="Client engagement highlights">
        <ul className="space-y-3">
          {HIGHLIGHTS.map((h) => (
            <li key={h} className="flex gap-3 text-foreground/85 text-pretty leading-relaxed">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pink-ink" aria-hidden="true" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </Row>

      {/* Experience */}
      <Row label="Experience">
        <div className="space-y-10">
          {EXPERIENCE.map((job) => (
            <FadeIn key={job.role + job.org}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-xl md:text-2xl tracking-tight">
                  {job.role}{" "}
                  <span className="text-foreground/55">· {job.org}</span>
                </h3>
                <p className="label-mono min-w-0">{job.meta}</p>
              </div>
              <Bullets items={job.bullets} />
            </FadeIn>
          ))}
        </div>
      </Row>

      {/* Earlier experience & service */}
      <Row label="Earlier experience & service">
        <div className="space-y-4">
          {EARLIER.map((e) => (
            <p key={e.title} className="text-foreground/85 leading-relaxed text-pretty">
              <strong className="font-medium text-foreground">{e.title}</strong> {e.text}
            </p>
          ))}
          {SERVICE.map((s) => (
            <p key={s} className="text-sm text-foreground/70 leading-relaxed text-pretty">{s}</p>
          ))}
        </div>
      </Row>

      {/* Selected projects */}
      <Row label="Selected projects">
        <div className="space-y-10">
          {PROJECTS.map((p) => (
            <FadeIn key={p.title}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-xl md:text-2xl tracking-tight">{p.title}</h3>
                <p className="label-mono min-w-0">{p.meta}</p>
              </div>
              <Bullets items={p.bullets} />
            </FadeIn>
          ))}
        </div>
      </Row>

      {/* Skills */}
      <Row label="Core skills" prominent>
        <div className="divide-y divide-hairline">
          {SKILLS.map((s) => (
            <div key={s.group} className="grid md:grid-cols-12 gap-2 md:gap-4 py-4">
              <p className="md:col-span-4 label-mono pt-1">{s.group}</p>
              <p className="md:col-span-8 text-foreground/85 text-pretty leading-relaxed">{s.items}</p>
            </div>
          ))}
        </div>
      </Row>

      {/* Education */}
      <Row label="Education">
        <FadeIn>
          <h3 className="font-display text-xl md:text-2xl tracking-tight">
            B.A. Anthropology <span className="text-foreground/55">· Miami University, Oxford, OH</span>
          </h3>
          <p className="label-mono mt-1">Dec 2022</p>
          <p className="mt-3 text-foreground/85 text-pretty leading-relaxed">
            Summa Cum Laude · GPA 3.98/4.00 · Minor: Linguistics · Study abroad: MUDEC,
            Luxembourg (Fall 2022).
          </p>
        </FadeIn>
      </Row>

      {/* Certifications + Languages */}
      <Row label="Certifications">
        <ul className="space-y-2">
          {CERTS.map((c) => (
            <li key={c} className="text-foreground/85 leading-relaxed">{c}</li>
          ))}
        </ul>
      </Row>

      <Row label="Languages">
        <ul className="space-y-2">
          {LANGUAGES.map((l) => (
            <li key={l} className="text-foreground/85 leading-relaxed">{l}</li>
          ))}
        </ul>
      </Row>
    </PageWrap>
  );
}
