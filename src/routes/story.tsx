import { createFileRoute, Link } from "@tanstack/react-router";
import {
  FadeIn,
  PageWrap,
  RuleHeading,
  StaggerList,
  StaggerItem,
  staggerItemVariants,
} from "@/components/Motion";
import archiveBand from "@/assets/archive-thread.webp";
import fieldNotes from "@/assets/fieldnotes-ireland.jpg";

export const Route = createFileRoute("/story")({
  head: () => ({
          meta: [
      { title: "Story: From Language to Delivery | Emma Khare" },
      {
        name: "description",
        content:
          "A member of the myaamia people (Miami Tribe of Oklahoma) on rebuilding myaamiaataweenki, and how that work taught her to earn trust, coordinate partners, and deliver projects end to end.",
      },
      { property: "og:title", content: "Story: From Language to Delivery | Emma Khare" },
      {
        property: "og:description",
        content: "Myaamiaataweenki, the language of the myaamia people, was declared extinct in the 1970s. Today more than a hundred people speak it. A story about language, data, and what preservation means.",
      },
    ],
  }),
  component: Story,
});

type TimelineItem = {
  when: string;
  what: string;
  slug?: string;
  href?: "/resume" | "/projects";
  /** Marks the most recent role with a garnet frame around its date and title. */
  current?: boolean;
};

const TIMELINE: TimelineItem[] = [
  { when: "Oct 2026 – Present", what: "Study Coordinator · Apple", href: "/resume", current: true },
  {
    when: "Jan – Oct 2026",
    what: "Research Moderator · Apple",
    slug: "apple-conversational-ai",
  },
  {
    when: "Jan 2024 – Sept 2025",
    what: "UXR · CA startups",
    slug: "woaf-meow-smart-ring",
  },
  {
    when: "Apr 2024 – Aug 2025",
    what: "Education Specialist · NICE",
    slug: "indigenous-education-omaha",
  },
  {
    when: "Aug – Dec 2022",
    what: "Project Coordinator · Ireland",
    slug: "indigeneity-identity-ireland",
  },
  {
    when: "Jun – Aug 2022",
    what: "NSF REU · Language",
    slug: "nsf-reu-linguistics",
  },
  {
    when: "2021 – 2022",
    what: "Myaamia language work",
    slug: "myaamia-allophones",
  },
];

/** One node on the axis: dot on the line, dotted stem, date and title on alternating sides. */
function TimelineNode({ t, above }: { t: TimelineItem; above: boolean }) {
  const body = (
    <>
      <span
        aria-hidden
        className="absolute left-1/2 top-1/2 z-10 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-pink-ink bg-background transition-colors duration-300 group-hover:bg-[var(--gx-gold)]"
      />
      <span
        aria-hidden
        className={`absolute left-1/2 h-10 border-l border-dotted border-foreground/30 ${
          above ? "bottom-1/2" : "top-1/2"
        }`}
      />
      <span
        className={`absolute text-center ${
          t.current
            ? "inset-x-0 rounded-[8px] border border-pink-ink bg-[#fbf5ef]/95 px-2 py-2 shadow-[0_10px_24px_-18px_rgba(88,24,34,0.55)]"
            : "inset-x-1"
        } ${
          above
            ? t.current
              ? "bottom-[calc(50%+46px)]"
              : "bottom-[calc(50%+48px)]"
            : t.current
              ? "top-[calc(50%+46px)]"
              : "top-[calc(50%+48px)]"
        }`}
      >
        <span className="block text-balance font-mono text-[10px] uppercase leading-tight tracking-[0.14em] text-pink-ink">
          {t.when}
        </span>
        <span className="mt-1.5 block font-display text-sm md:text-base leading-tight text-foreground text-balance transition-colors group-hover:text-pink-ink">
          {t.what}
        </span>
      </span>
    </>
  );
  const cls = "group absolute inset-0 block rounded-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-ink";

  return t.slug ? (
    <Link to="/projects/$slug" params={{ slug: t.slug }} className={cls}>
      {body}
    </Link>
  ) : t.href === "/resume" ? (
    <Link to="/resume" className={cls}>
      {body}
    </Link>
  ) : (
    <Link to="/projects" className={cls}>
      {body}
    </Link>
  );
}

function Story() {
  return (
    <PageWrap>
      {/* TIMELINE */}
      <section className="mx-auto max-w-6xl px-6 lg:px-12 pt-24 pb-14 lg:pt-32">
        <FadeIn className="mb-8">
          <p className="label-mono">Timeline</p>
          <h2 className="mt-4 font-display text-3xl md:text-5xl tracking-tight text-balance max-w-[24ch]">
            From language work <span className="gradient-ink">to delivery.</span>
          </h2>
        </FadeIn>
        <div className="overflow-x-auto px-1.5 pt-2 pb-1">
          <div className="relative min-w-[980px]">
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-1/2 border-t border-dotted border-foreground/30"
            />
            <ol className="relative grid grid-cols-7">
              {TIMELINE.map((t, i) => (
                <li key={t.what} className="relative h-[342px]">
                  <TimelineNode t={t} above={i % 2 === 0} />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* HERO */}
      <section className="mx-auto max-w-4xl px-6 lg:px-12 pt-14 pb-10 border-t border-hairline">
        <FadeIn>
          <p className="label-mono mb-6">Story · From language to delivery</p>
          <h1 className="font-display text-5xl md:text-7xl tracking-tight text-balance leading-[1.02]">
            Language taught me how to <span className="gradient-ink">earn trust and deliver.</span>
          </h1>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="mt-8 text-xl md:text-2xl leading-relaxed text-pretty max-w-[58ch]">
            I'm a member of the <strong className="font-medium">myaamia</strong> people, the{" "}
            <strong className="font-medium">Miami Tribe of Oklahoma</strong>. Our language,{" "}
            <em className="gradient-ink not-italic">myaamiaataweenki</em>, is being brought back
            into daily use, and we have a phrase for that work: breathing new life into language.
            Rebuilding it from archives taught me how to earn trust, coordinate partners, and finish
            a project that spans decades. I bring that same care to every engagement: scope the
            work, keep people informed, train the team, and hand off something that lasts.
          </p>
        </FadeIn>
      </section>

      {/* ARCHIVE BAND — full-bleed texture that fades into the page */}
      <div aria-hidden className="relative my-8 h-52 w-full overflow-clip md:h-72">
        <img
          src={archiveBand}
          alt=""
          loading="lazy"
          style={{ objectPosition: "center 64%" }}
          className="band-blend h-full w-full object-cover"
        />
      </div>

      {/* THE ARC */}
      <section className="mx-auto max-w-4xl px-6 lg:px-12 py-12 border-t border-hairline">
        <FadeIn className="mb-8">
          <p className="label-mono">Reawakening what was asleep</p>
        </FadeIn>
        <div className="space-y-6 text-lg md:text-xl leading-relaxed text-foreground/85 text-pretty max-w-[62ch]">
          <FadeIn>
            <p>
              In the 1970s, myaamiaataweenki was classified{" "}
              <strong className="font-medium text-foreground">extinct</strong>. By the 1990s, every
              fluent speaker had passed away. Daryl Baldwin and David Costa rebuilt it from 250 years
              of archival records, and the{" "}
              <strong className="font-medium text-foreground">Myaamia Center</strong> has carried the
              work since.
            </p>
          </FadeIn>
          <FadeIn delay={0.1} className="space-y-3 pt-2">
            <p className="font-flow text-[1.6rem] md:text-[2.1rem] leading-[1.25] text-pink text-pretty">
              What we think is dead can wake. What comes next follows a legacy built{" "}
              <span className="not-italic font-bold">holistically</span>.
            </p>
            <p className="font-flow text-lg md:text-xl leading-[1.4] text-foreground/60 text-pretty">
              Rebuilding a language took decades of{" "}
              <span className="not-italic font-bold text-foreground/85">checking sources</span>{" "}
              against each other. I run engagements the same way: check the facts, keep the right
              people in the room, and finish what I start.
            </p>
          </FadeIn>
        </div>

        <FadeIn>
          <p className="label-mono mt-10 leading-relaxed">
            Sources:{" "}
            <a
              href="https://aacimotaatiiyankwi.org/2025/11/05/how-we-revitalize-the-myaamia-language/"
              target="_blank"
              rel="noreferrer"
              className="link-underline"
            >
              How We Revitalize the Myaamia Language
            </a>{" "}
            and{" "}
            <a
              href="https://aacimotaatiiyankwi.org/2024/10/22/the-miami-awakening-a-linguists-perspective/"
              target="_blank"
              rel="noreferrer"
              className="link-underline"
            >
              The Miami Awakening: A Linguist's Perspective
            </a>
            , Aacimotaatiiyankwi (Myaamia Center).
          </p>
        </FadeIn>
      </section>

      {/* ORIGIN: HERITAGE, LANGUAGE WORK, AND THE MOVE INTO RESEARCH */}
      <section className="mx-auto max-w-4xl px-6 lg:px-12 py-12 border-t border-hairline">
        <div className="grid gap-8 md:grid-cols-12">
          <FadeIn className="md:col-span-4">
            <p className="label-mono">How I learned to run the work</p>
          </FadeIn>
          <FadeIn delay={0.1} className="md:col-span-8 space-y-6">
            <p className="text-lg md:text-xl leading-relaxed text-foreground/85 text-pretty">
              <RuleHeading>Archive.</RuleHeading>
              Through the{" "}
              <a
                href="https://miamioh.edu/miami-tribe-relations/myaamia-students/myaamia-heritage-award-program.html"
                target="_blank"
                rel="noreferrer"
                className="link-underline text-pink-ink"
              >
                Myaamia Heritage Award Program
              </a>{" "}
              I built the Tribe's first storymaps of culturally significant sites, then made{" "}
              <Link
                to="/projects/$slug"
                params={{ slug: "indigenous-climate-documentary" }}
                className="link-underline text-pink-ink"
              >
                Seven Generations Forward
              </Link>
              , a documentary in myaamiaataweenki. That work gave me the habit of checking a source
              before trusting it, and of finishing a long project with partners who depend on me.
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-foreground/85 text-pretty">
              <RuleHeading delay={0.05}>Method.</RuleHeading>
              My{" "}
              <Link to="/projects/$slug" params={{ slug: "myaamia-allophones" }} className="link-underline text-pink-ink">
                allophone study
              </Link>{" "}
              applies comparative linguistics to Myaamia and Ojibwe. In Oregon I worked inside the{" "}
              <a
                href="https://endangeredlanguages.com/resource/indigenous-languages-digital-archive-ilda"
                target="_blank"
                rel="noreferrer"
                className="link-underline text-pink-ink"
              >
                Indigenous Languages Digital Archive
              </a>{" "}
              while communities decided how their own material would be protected. Who owns a dataset
              is now a question I ask before every engagement. I apply it to the{" "}
              <Link
                to="/projects/$slug"
                params={{ slug: "llm-as-judge-reliability" }}
                className="link-underline text-pink-ink"
              >
                LLM judge
              </Link>{" "}
              and{" "}
              <Link
                to="/projects/$slug"
                params={{ slug: "learning-signals-capability" }}
                className="link-underline text-pink-ink"
              >
                learning signals
              </Link>{" "}
              studies, and to how I brief teams, train moderators, and hand off findings.
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-foreground/85 text-pretty">
              <RuleHeading delay={0.05}>Technical.</RuleHeading>
              In school I built a{" "}
              <Link
                to="/projects/$slug"
                params={{ slug: "ai-gender-romantic-fiction" }}
                className="link-underline text-pink-ink"
              >
                Python sentiment analysis of romance fiction
              </Link>
              , my first encounter with machine learning. It is why I keep the sociocultural and the
              technical together. That mix serves client work: I can read the data myself, explain
              how it was produced, and make the case in plain words.
            </p>
            <div className="border-l-2 border-pink-ink pl-5 pt-2 md:pl-6">
              <p className="font-display text-[1.75rem] md:text-[2.5rem] leading-[1.14] text-balance text-pink">
                Your team already has the data. I'm the one who turns it into a decision.
              </p>
              <Link
                to="/contact"
                className="mt-5 inline-flex items-center gap-2 label-mono link-underline"
              >
                Tell me what your team is working on →
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* MEASUREMENT PLATE — the same page, now under a ruler */}
      <div aria-hidden className="mx-auto my-10 w-full max-w-4xl px-6 lg:px-12">
        <img src={fieldNotes} alt="" loading="lazy" className="band-blend w-full" />
      </div>

      {/* THESIS: the language work applied to technology */}
      <section className="mx-auto max-w-4xl px-6 lg:px-12 py-16 border-t border-hairline">
        <FadeIn>
          <p className="label-mono mb-6">The same habit, applied to client work</p>
          <p className="font-display text-4xl md:text-6xl tracking-tight text-balance leading-[1.05] max-w-[24ch]">
            I don't hand off work I <span className="gradient-ink">can't stand behind.</span>
          </p>
        </FadeIn>
        <div className="mt-10 max-w-[62ch] space-y-6">
          <FadeIn>
            <p className="text-lg md:text-xl leading-relaxed text-foreground/85 text-pretty">
              I bring the same care to client work: scope the problem, keep the team informed, train
              the people who carry it, and stay close through the handoff.
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-lg md:text-xl leading-relaxed text-foreground/85 text-pretty">
              In practice that means{" "}
              <Link
                to="/projects/$slug"
                params={{ slug: "llm-as-judge-reliability" }}
                className="link-underline text-pink-ink"
              >
                LLM judge
              </Link>{" "}
              reliability, a validated{" "}
              <Link
                to="/projects/$slug"
                params={{ slug: "ai-fluency-measure" }}
                className="link-underline text-pink-ink"
              >
                AI fluency
              </Link>{" "}
              rubric, and a course audit. That work keeps my judgment sharp: check the claims,
              explain the tradeoffs in plain words, and say clearly what the evidence does and does
              not support.
            </p>
          </FadeIn>
          <FadeIn delay={0.15}>
            <StaggerList className="flex flex-wrap gap-4 pt-2">
              <StaggerItem variants={staggerItemVariants}>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium hover:scale-[1.02] transition-transform"
                >
                  Test me →
                </Link>
              </StaggerItem>
              <StaggerItem variants={staggerItemVariants}>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-full border border-foreground/80 px-6 py-3 text-sm font-medium hover:bg-foreground hover:text-background transition-colors"
                >
                  See the case studies
                </Link>
              </StaggerItem>
            </StaggerList>
          </FadeIn>
        </div>
      </section>
    </PageWrap>
  );
}
