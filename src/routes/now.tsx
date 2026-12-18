import { createFileRoute, Link } from "@tanstack/react-router";
import { FadeIn, PageWrap, StaggerList, StaggerItem, staggerItemVariants, WordReveal } from "@/components/Motion";
import { projects } from "@/data/projects";
import { BleedPhoto } from "@/components/Interaction";
import nowBanner from "@/assets/now-banner.jpg";
import systemDesignCourseImg from "@/assets/system-design-course.webp";
import asanaLogo from "@/assets/brands/asana.svg";
import jiraLogo from "@/assets/brands/jira.svg";
import notionLogo from "@/assets/brands/notion.svg";
import linearLogo from "@/assets/brands/linear.svg";
import hubspotLogo from "@/assets/brands/hubspot.svg";
import paperTile from "@/assets/paper-tile.webp";
import governanceImg from "@/assets/governance-seal.webp";

// The evaluation studies, highlighted as a set on Now.
const RECENT_SLUGS = [
  "llm-as-judge-reliability",
  "learning-signals-capability",
  "ai-fluency-measure",
  "socratic-vs-direct-tutoring",
];

export const Route = createFileRoute("/now")({
  head: () => ({
    meta: [
      { title: "Now | Emma Khare" },
      {
        name: "description",
        content:
          "What Emma Khare is working on, learning, and delivering right now: engagement management skills, system design, reading, and current research.",
      },
      { property: "og:title", content: "Now | Emma Khare" },
      {
        property: "og:description",
        content: "What Emma is working on, reading, and learning right now.",
      },
    ],
  }),
  component: Now,
});

const READING = [
  {
    title: "Supercommunicators",
    author: "Charles Duhigg",
    cover: "https://covers.openlibrary.org/b/id/14591638-M.jpg",
    note: "How the best communicators ask better questions and listen for what people actually mean.",
  },
  {
    title: "Never Split the Difference",
    author: "Chris Voss & Tahl Raz",
    cover: "https://covers.openlibrary.org/b/id/8365942-M.jpg",
    note: "Negotiation as listening: mirroring, labeling, and finding what the other side needs in order to say yes.",
  },
  {
    title: "The Trusted Advisor",
    author: "David H. Maister, Charles H. Green & Robert M. Galford",
    cover: "https://covers.openlibrary.org/b/id/6804076-M.jpg",
    note: "How advisors earn trust: competence, honesty, and putting the client's interest first.",
  },
  {
    title: "Flawless Consulting",
    author: "Peter Block",
    cover: "https://covers.openlibrary.org/b/id/692671-M.jpg",
    note: "A practical guide to contracts, roles, and the client conversations that happen before the work starts.",
  },
  {
    title: "Co-Intelligence",
    author: "Ethan Mollick",
    cover: "https://covers.openlibrary.org/b/id/15226155-M.jpg",
    note: "Living and working with AI: practical habits for using it well and keeping human judgment in the loop.",
  },
  {
    title: "The Coming Wave",
    author: "Mustafa Suleyman",
    cover: "https://covers.openlibrary.org/b/id/15104845-M.jpg",
    note: "On containment: how fast AI and synthetic biology spread, and what teams and institutions need to do about it.",
  },
  {
    title: "Just Research",
    author: "Erika Hall",
    cover: "https://covers.openlibrary.org/b/id/7387007-M.jpg",
    note: "A short argument for treating research as an ongoing practice.",
  },
  {
    title: "Conversational Design",
    author: "Erika Hall",
    cover: "https://covers.openlibrary.org/b/isbn/9781937557676-M.jpg",
    note: "Re-reading for how language shapes interface trust.",
  },
  {
    title: "The Design of Everyday Things",
    author: "Don Norman",
    cover: "https://covers.openlibrary.org/b/isbn/9780465050659-M.jpg",
    note: "A reminder that affordances carry ethics.",
  },
];

const ENGAGEMENT_TOOLS = [
  { name: "Asana", logo: asanaLogo },
  { name: "Jira", logo: jiraLogo },
  { name: "Notion", logo: notionLogo },
  { name: "Linear", logo: linearLogo },
  { name: "HubSpot", logo: hubspotLogo },
];

const LEARNING: {
  skill: string;
  context: string;
  link?: { href: string; label: string };
  brands?: { name: string; logo: string }[];
  image?: { src: string; alt: string };
}[] = [
  {
    skill: "System design",
    context:
      "Working through a self-built 12-week, 60-day course drawn from MIT, Stanford, Berkeley, and Harvard classes. One idea and one small build each day: networks, storage, APIs, failure, security, and operations, working toward a Notes Service and a capstone.",
    image: {
      src: systemDesignCourseImg,
      alt: "Screenshot of the System Design Apprenticeship dashboard showing Day 2 of 60: Protocols, Promises in Motion",
    },
    link: { href: "/system-design/index.html", label: "See my progress" },
  },
  {
    skill: "Engagement management tooling",
    context:
      "Hands-on with Asana, Jira, Notion, and Linear for planning and tracking, plus CRM basics in HubSpot and Salesforce.",
    brands: ENGAGEMENT_TOOLS,
  },
  {
    skill: "Client onboarding & change management",
    context:
      "How a team moves from kickoff to adoption: onboarding plans, training schedules, success measures, and handoff docs.",
  },
  {
    skill: "Facilitation & readouts",
    context:
      "Running kickoffs, status meetings, and workshops that end with clear owners, dates, and next steps.",
  },
  {
    skill: "Evaluation rubric design",
    context:
      "Writing criteria precise enough that a second rater could apply them without me in the room.",
  },
  {
    skill: "AI governance frameworks",
    context:
      "Indigenous data sovereignty, consent, and where engagement work sits inside a wider governance story.",
  },
];

const TOOLS = [
  "System design (learning)",
  "Asana · Jira · Notion (learning)",
  "Miro / FigJam (learning)",
  "HubSpot · Salesforce basics (learning)",
  "Project plans & status trackers",
  "Python (stdlib, NLTK)",
  "Evaluation rubrics & scorecards",
  "Qualitative coding",
  "UserTesting",
  "Spreadsheets & readouts",
  "Claude (API-based scoring)",
];

const FOCUS = [
  {
    label: "Learning",
    text: "I'm building the skills an engagement manager uses daily: project planning, client tracking, onboarding playbooks, change management, and clear reporting. Alongside that, I'm doing a 12-week system design course built from university classes and industry sources, one idea and one small build a day, toward a Notes Service and a capstone. The goal is to understand how services, teams, and tools fit together so I can walk into an engagement and keep the work moving from kickoff to handoff.",
  },
  {
    label: "Work",
    text: "Coordinating studies at Apple: I plan the schedule, keep stakeholder teams aligned, and run sessions end to end. I also study how people talk to AI in practice: pauses, repairs, and the moments trust breaks.",
  },
  {
    label: "Side project",
    text: "Studying AI governance and the Indigenous Data Sovereignty movement, and writing an essay on what those frameworks offer anyone navigating digital rights.",
  },
];

// Concluded project, kept in prior work as a tile.
const PAST_AUDIT = {
  year: "2026",
  role: "Independent · Rubric-based audit",
  title: "Auditing a Course Claude Built",
  tagline:
    "A concluded audit of an AI-built course: wrote the rubric, sampled lessons, exercises, and assessment items, checked agreement between raters, then summarized.",
};

const JUMP_LINKS = [
  { href: "#focus", label: "Current focus" },
  { href: "#learning", label: "Learning" },
  { href: "#tools", label: "Tools" },
  { href: "#reading", label: "Reading" },
  { href: "#research", label: "Research" },
];

function Now() {
  return (
    <PageWrap>
      {/* BANNER */}
      <section className="hero-archival relative overflow-hidden border-b border-hairline">
        <div aria-hidden className="section-ground ground-paper opacity-70">
          <img src={paperTile} alt="" />
        </div>
        <div className="blob blob-peach h-[420px] w-[420px] -top-20 -right-20" />
        <div className="blob blob-blue h-[320px] w-[320px] top-60 -left-24" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-12 pt-20 pb-24 lg:pt-28 lg:pb-28">
          <div className="grid gap-16 md:grid-cols-12 items-center">
            <div className="md:col-span-7">
              <FadeIn>
                <p className="ha-label mb-7 flex flex-wrap items-center gap-3">
                  <span>Now · December 2026</span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#c39a3c]/60 bg-background/70 px-3 py-1 text-[10px] text-foreground/75">
                    <span className="h-1.5 w-1.5 rounded-full bg-pink-ink" aria-hidden />
                    Study Coordinator · Apple
                  </span>
                </p>
              </FadeIn>
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tight max-w-[15ch] text-balance">
                <WordReveal text="What I'm working on right now." highlight="now" />
              </h1>
              <FadeIn delay={0.25}>
                <p className="ha-muted mt-8 max-w-xl text-lg leading-relaxed text-pretty">
                  I update this page when something changes: a new book, a new tool, a new question.
                  Right now I'm working through a{" "}
                  <a
                    href="/system-design/index.html"
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline text-pink-ink"
                  >
                    12-week system design course
                  </a>{" "}
                  I built from university classes, learning the tools an engagement manager uses daily, and
                  reading about communication, client work, and where AI is heading. If any of it
                  overlaps with a problem your team is stuck on,{" "}
                  <Link to="/contact" className="link-underline text-pink-ink">
                    tell me about it
                  </Link>
                  .
                </p>
              </FadeIn>
              <FadeIn delay={0.3}>
                <nav aria-label="On this page" className="mt-9 flex flex-wrap gap-2.5">
                  {JUMP_LINKS.map((j) => (
                    <a
                      key={j.href}
                      href={j.href}
                      className="rounded-full border border-foreground/25 bg-background/70 px-4 py-2 text-sm text-foreground/80 transition-colors hover:border-foreground hover:text-foreground"
                    >
                      {j.label} ↓
                    </a>
                  ))}
                  <a
                    href="/system-design/index.html"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-[#c39a3c] bg-[#c39a3c]/10 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-[#c39a3c] hover:text-white"
                  >
                    Open the course ↗
                  </a>
                </nav>
              </FadeIn>
            </div>

            {/* Banner collage */}
            <FadeIn delay={0.2} className="md:col-span-5">
              <div className="mx-auto max-w-md">
                <p className="label-mono no-rule mb-4 flex items-center gap-3 text-pink-ink">
                  <span aria-hidden className="h-px w-6 bg-[#c39a3c]" />
                  Currently learning · System design
                </p>
                <div className="relative pb-12 pl-3 pr-2">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -inset-2 rounded-[28px] border border-[#c39a3c]/45"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-3 -top-3 h-16 w-16 rounded-full border border-[#c39a3c]/70"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-0.5 top-0.5 h-7 w-7 rounded-full bg-[#c39a3c]/30"
                  />
                  <div className="relative aspect-[5/4] rotate-[1.5deg] overflow-hidden rounded-[4px] border border-[#c39a3c]/60 bg-[#fbf5ef] shadow-[0_26px_60px_-32px_rgba(58,28,37,0.6)]">
                    <img
                      src={nowBanner}
                      alt="Desk in progress: a hand-sketched system diagram with blank boxes, arrows, garnet and gold watercolor, index cards, and a ruler"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="absolute bottom-0 left-0 z-10 w-60 -rotate-[2deg] rounded-[4px] border border-[#c39a3c]/55 bg-[#fbf5ef] p-4 shadow-[0_18px_36px_-20px_rgba(58,28,37,0.7)]">
                    <p className="label-mono mb-2.5 flex items-center gap-2 text-pink-ink">
                      <span aria-hidden className="h-px w-5 bg-[#c39a3c]" />
                      On my desk
                    </p>
                    <ul className="space-y-1.5 text-sm text-foreground">
                      <li className="flex gap-2">
                        <span className="font-mono text-[11px] text-foreground/50">01</span>
                        System design
                      </li>
                      <li className="flex gap-2">
                        <span className="font-mono text-[11px] text-foreground/50">02</span>
                        Engagement tooling
                      </li>
                      <li className="flex gap-2">
                        <span className="font-mono text-[11px] text-foreground/50">03</span>
                        Client onboarding
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.35}>
            <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#c39a3c]/35 pt-6">
              <p className="label-mono no-rule text-foreground/70">Open to Engagement Manager roles</p>
              <span aria-hidden className="hidden h-4 w-px bg-foreground/20 sm:block" />
              <p className="label-mono no-rule text-foreground/70">Learning in public</p>
              <span aria-hidden className="hidden h-4 w-px bg-foreground/20 sm:block" />
              <p className="label-mono no-rule text-foreground/70">
                <Link to="/resume" className="link-underline">
                  Résumé →
                </Link>
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Focus */}
      <section id="focus" className="mx-auto max-w-7xl px-6 lg:px-12 py-16 scroll-mt-24">
        <div className="grid gap-12 md:grid-cols-12">
          <FadeIn className="md:col-span-4">
            <p className="label-mono mb-3">01</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
              Current focus
            </h2>
          </FadeIn>
          <StaggerList className="md:col-span-8 divide-y divide-hairline">
            {FOCUS.map((f) => (
              <StaggerItem key={f.label} variants={staggerItemVariants} className="py-6">
                <p className="label-mono mb-2">{f.label}</p>
                <p className="text-lg text-foreground/85 leading-relaxed text-pretty">{f.text}</p>
              </StaggerItem>
            ))}
          </StaggerList>
        </div>
      </section>

      {/* Learning — moved up for recruiters */}
      <section id="learning" className="mx-auto max-w-7xl px-6 lg:px-12 py-16 border-t border-hairline scroll-mt-24">
        <div className="grid gap-12 md:grid-cols-12">
          <FadeIn className="md:col-span-4 md:sticky md:top-24 md:self-start">
            <p className="label-mono mb-3">02 · Learning now</p>
            <h2 className="font-display text-3xl md:text-4xl">
              Skills <span className="gradient-ink">in progress.</span>
            </h2>
            <p className="mt-5 text-foreground/70 leading-relaxed text-pretty max-w-[34ch]">
              The skills and tools I'm building for engagement management, alongside the technical
              ones I already use.
            </p>
          </FadeIn>
          <StaggerList className="md:col-span-8 divide-y divide-hairline">
            {LEARNING.map((l) => (
              <StaggerItem key={l.skill} variants={staggerItemVariants} className="py-6">
                <p className="text-lg font-medium text-foreground">{l.skill}</p>
                {l.image ? (
                  <a
                    href={l.link?.href ?? "/system-design/index.html"}
                    target="_blank"
                    rel="noreferrer"
                    className="group mt-4 block w-full overflow-hidden rounded-xl border border-[#c39a3c]/55 bg-background shadow-[0_18px_40px_-26px_rgba(58,28,37,0.55)] transition-all hover:-translate-y-0.5 hover:border-pink-ink/50"
                  >
                    <img
                      src={l.image.src}
                      alt={l.image.alt}
                      loading="lazy"
                      className="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
                    />
                  </a>
                ) : null}
                <p className="mt-3 text-foreground/70 text-pretty">{l.context}</p>
                {l.brands ? (
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {l.brands.map((b) => (
                      <span
                        key={b.name}
                        className="inline-flex items-center gap-2 rounded-full border border-hairline bg-background px-4 py-2 text-sm font-medium text-foreground shadow-[0_1px_0_rgba(58,28,37,0.04)]"
                      >
                        <img src={b.logo} alt="" aria-hidden="true" className="h-4 w-4 shrink-0" />
                        {b.name}
                      </span>
                    ))}
                  </div>
                ) : null}
                {l.link ? (
                  <a
                    href={l.link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 label-mono link-underline text-pink-ink"
                  >
                    {l.link.label} ↗
                  </a>
                ) : null}
              </StaggerItem>
            ))}
          </StaggerList>
        </div>
      </section>

      {/* Tools — moved up for recruiters */}
      <section id="tools" className="mx-auto max-w-7xl px-6 lg:px-12 py-16 border-t border-hairline scroll-mt-24">
        <div className="grid gap-12 md:grid-cols-12">
          <FadeIn className="md:col-span-4">
            <p className="label-mono mb-3">03 · Tools</p>
            <h2 className="font-display text-3xl md:text-4xl">
              The <span className="gradient-ink">stack.</span>
            </h2>
            <p className="mt-5 text-foreground/70 leading-relaxed text-pretty max-w-[34ch]">
              What I use today, and what I'm learning now.
            </p>
          </FadeIn>
          <StaggerList className="md:col-span-8 flex flex-wrap gap-2 content-start">
            {TOOLS.map((t) => (
              <StaggerItem
                key={t}
                variants={staggerItemVariants}
                className="rounded-full border border-foreground/80 px-4 py-2 text-sm"
              >
                {t}
              </StaggerItem>
            ))}
          </StaggerList>
        </div>
      </section>

      {/* Reading — moved up */}
      <section id="reading" className="mx-auto max-w-7xl px-6 lg:px-12 py-16 border-t border-hairline scroll-mt-24">
        <div className="grid gap-12 md:grid-cols-12">
          <FadeIn className="md:col-span-4">
            <p className="label-mono mb-3">04 · Reading</p>
            <h2 className="mt-1 font-display text-3xl md:text-4xl">
              Books that are <span className="gradient-ink">shaping my thinking.</span>
            </h2>
            <p className="mt-5 text-foreground/70 leading-relaxed text-pretty max-w-[34ch]">
              On communication, client relationships, and where AI is going.
            </p>
          </FadeIn>
          <StaggerList className="md:col-span-8 divide-y divide-hairline">
            {READING.map((b) => (
              <StaggerItem key={b.title} variants={staggerItemVariants} className="py-6">
                <div className="flex gap-4 items-start">
                  <div className="relative shrink-0 w-14 aspect-[2/3] overflow-hidden rounded-[3px] border border-hairline bg-foreground/[0.06] shadow-[0_6px_14px_-8px_rgba(58,28,37,0.5)]">
                    <span className="absolute inset-0 flex items-center justify-center font-display text-xl text-foreground/35">
                      {b.title.charAt(0)}
                    </span>
                    {b.cover ? (
                      <img
                        src={b.cover}
                        alt={`${b.title} cover`}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    ) : null}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <p className="text-lg font-medium text-foreground">{b.title}</p>
                      <p className="text-sm text-muted-foreground">by {b.author}</p>
                    </div>
                    <p className="mt-2 text-foreground/70 text-pretty">{b.note}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerList>
        </div>
      </section>

      {/* Recent work — the evaluation studies */}
      <section className="mx-auto max-w-7xl px-6 lg:px-12 py-16 border-t border-hairline">
        <FadeIn>
          <p className="label-mono mb-4">Recent work · Evaluation</p>
          <h2 className="font-display text-3xl md:text-5xl tracking-tight max-w-[22ch] text-balance">
            Four studies on whether{" "}
            <span className="gradient-ink">a number can be trusted.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-foreground/80 leading-relaxed text-pretty">
            Self-directed work on measurement: a judge that scores AI output, a rubric for AI
            fluency, a capability score read from a tutoring transcript, and an experiment tested
            against known ground truth. Each one asks the same question about a different
            instrument.
          </p>
        </FadeIn>
        <StaggerList className="mt-10 grid gap-6 md:grid-cols-2">
          {RECENT_SLUGS.map((slug) => projects.find((p) => p.slug === slug))
            .filter((p): p is NonNullable<typeof p> => Boolean(p))
            .map((p) => (
              <StaggerItem key={p.slug} variants={staggerItemVariants}>
                <Link
                  to="/projects/$slug"
                  params={{ slug: p.slug }}
                  className="group block h-full rounded-2xl border border-hairline p-6 transition-colors hover:bg-foreground/[0.03]"
                >
                  <p className="label-mono mb-3">{p.tags[0]}</p>
                  <h3 className="font-display text-xl tracking-tight text-balance">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm text-foreground/70 text-pretty">
                    {p.tagline}
                  </p>
                  <span className="mt-5 inline-block text-foreground/60 transition-transform group-hover:translate-x-1">
                    Read case study ↗
                  </span>
                </Link>
              </StaggerItem>
            ))}
        </StaggerList>
      </section>

      {/* Previous work */}
      <section className="mx-auto max-w-7xl px-6 lg:px-12 py-16 border-t border-hairline">
        <FadeIn>
          <p className="label-mono mb-4">Previous research</p>
          <h2 className="font-display text-3xl md:text-4xl max-w-[20ch]">
            Case studies <span className="gradient-ink">and prior work.</span>
          </h2>
        </FadeIn>
        <StaggerList className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <StaggerItem variants={staggerItemVariants}>
            <div className="h-full rounded-2xl border border-hairline bg-foreground/[0.03] p-6">
              <p className="label-mono mb-3">{PAST_AUDIT.year} · {PAST_AUDIT.role}</p>
              <h3 className="font-display text-xl tracking-tight text-balance">
                {PAST_AUDIT.title}
              </h3>
              <p className="mt-3 text-sm text-foreground/70 text-pretty">{PAST_AUDIT.tagline}</p>
              <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#c39a3c]/70 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-foreground/75">
                Past project · Concluded
              </span>
            </div>
          </StaggerItem>
          {projects.filter((p) => !RECENT_SLUGS.includes(p.slug)).map((p) => (
            <StaggerItem key={p.slug} variants={staggerItemVariants}>
              <Link
                to="/projects/$slug"
                params={{ slug: p.slug }}
                className="group block h-full rounded-2xl border border-hairline p-6 transition-colors hover:bg-foreground/[0.03]"
              >
                <p className="label-mono mb-3">{p.year} · {p.role}</p>
                <h3 className="font-display text-xl tracking-tight text-balance">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm text-foreground/70 text-pretty">
                  {p.tagline}
                </p>
                <span className="mt-5 inline-block text-foreground/60 transition-transform group-hover:translate-x-1">
                  Read case study ↗
                </span>
              </Link>
            </StaggerItem>
          ))}
        </StaggerList>
      </section>

      {/* Current Research */}
      <section id="research" className="mx-auto max-w-7xl px-6 lg:px-12 py-16 border-t border-hairline scroll-mt-24">
        <div className="grid gap-12 md:grid-cols-12">
          <FadeIn className="md:col-span-4">
            <p className="label-mono mb-3">05 · Current research</p>
            <h2 className="mt-1 font-display text-3xl md:text-4xl">
              AI governance & <span className="gradient-ink">Indigenous data sovereignty.</span>
            </h2>
          </FadeIn>
          <div className="md:col-span-8 space-y-6">
            <FadeIn>
              <p className="text-lg text-foreground/85 leading-relaxed text-pretty">
                AI is spreading faster than the rules around it. I'm studying the Indigenous Data Sovereignty movement and the frameworks it has produced, which assert community ownership, consent, and control over material and digital data.
              </p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="text-lg text-foreground/85 leading-relaxed text-pretty">
                Shoshana Zuboff calls the wider problem "surveillance capitalism": human experience extracted as raw material for predictive products. Indigenous communities have dealt with versions of it for decades and have built frameworks that treat data sources as human, with a right to govern how their data is used.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-lg text-foreground/85 leading-relaxed text-pretty">
                They matter beyond Indigenous communities. Anyone whose photos, genetic data, and identity now sit inside digital products has something to learn from them.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Governance, edge to edge */}
      <FadeIn>
        <BleedPhoto
          src={governanceImg}
          alt="Illustration: a garnet wax seal at the centre of concentric gold rings, laid over layered parchment"
          className="h-[40vh] min-h-[220px] md:h-[52vh]"
          focus="52% 50%"
        />
      </FadeIn>

      <section className="mx-auto max-w-7xl px-6 lg:px-12 pt-10 pb-16">
        <div className="grid gap-12 md:grid-cols-12">
          <FadeIn className="md:col-span-4">
            <p className="label-mono">The essay</p>
          </FadeIn>
          <div className="md:col-span-8 space-y-6">
            <FadeIn delay={0.25}>
              <div className="mt-4 border-l-2 border-pink-ink bg-foreground/[0.03] rounded-r-lg pl-6 pr-5 py-5">
                <p className="label-mono mb-3">Coming soon · Essay</p>
                <p className="text-foreground/85 leading-relaxed text-pretty">
                  I'm turning this research into an essay. It follows a reversal: while much of the policy world
                  steps back from AI guardrails, Indigenous communities have spent decades building the consent and
                  governance frameworks the rest of us are only now reaching for.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="mt-4 rounded-2xl border border-hairline bg-foreground/[0.03] p-7">
                <p className="label-mono mb-3">Why this matters to engagement work</p>
                <p className="text-foreground/85 leading-relaxed text-pretty">
                  Data governance frameworks give me a structural view of who the work serves, who it extracts from, and how consent gets designed. That shapes participant ethics, study design, and how I work with communities and partners.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="mt-6">
                <p className="label-mono mb-3">References</p>
                <p className="text-sm text-foreground/70 leading-relaxed text-pretty">
                  Adams, M. M. (2024). Indigenous fire data sovereignty: Applying Indigenous data sovereignty principles to fire research. <em>Fire</em>, 7(7), 222.{" "}
                  <a href="https://doi.org/10.3390/fire7070222" target="_blank" rel="noreferrer" className="link-underline">https://doi.org/10.3390/fire7070222</a>
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Why I dig in */}
      <section className="mx-auto max-w-7xl px-6 lg:px-12 py-20 border-t border-hairline">
        <FadeIn>
          <p className="label-mono mb-6">Why I dig in</p>
          <blockquote className="font-display text-3xl md:text-5xl tracking-tight text-balance max-w-[26ch] leading-[1.15]">
            I keep pulling on threads until I understand the whole picture.{" "}
            <span className="font-sans font-light text-pink">
              The product, the idea, and what the people around it actually want.
            </span>
          </blockquote>
          <p className="mt-8 max-w-[58ch] text-lg text-foreground/70 leading-relaxed text-pretty">
            That curiosity is how I learn a new domain fast, earn trust on a team, and find the real
            problem a client is trying to solve. I like to know how a thing works before I help it
            work better, and I ask the same questions I'd want a partner to ask me.
          </p>
        </FadeIn>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 lg:px-12 pb-24 border-t border-hairline pt-14">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <p className="font-display text-3xl md:text-4xl tracking-tight text-balance max-w-[26ch]">
            Bring me the program that <span className="gradient-ink">needs delivering.</span>
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium hover:scale-[1.02] transition-transform">
            Tell me about it →
          </Link>
        </div>
      </section>
    </PageWrap>
  );
}
