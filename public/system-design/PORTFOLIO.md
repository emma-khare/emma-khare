# Portfolio Standard: Proof, Not Potential

**Your portfolio should make a stranger trust your judgment. It should not be a folder of tutorials.**

You said you do not want a curriculum that boxes you into "UX Researcher." Good. This portfolio does not sell a past identity. It shows what you can build, measure, explain, and defend now.

You do not need permission to call yourself an emerging systems engineer. You do need evidence.

---

## The four layers of proof

A strong portfolio has four layers. Most beginners have only the first.

| Layer | What it answers | Example |
|---|---|---|
| 1. Working artifact | Can you make a real thing work? | A Notes API that stores and returns notes |
| 2. Evidence | How do you know it works? | Test output, p95 latency, a failure transcript |
| 3. Reasoning | Why did you choose this design? | A Why Memo and an Architecture Decision Record |
| 4. Communication | Can you explain it to another person? | A 3-minute demo and a clear README |

A project with no evidence is a demo. A project with evidence but no reasoning is a recipe. A project with reasoning but no working artifact is a story. You need all four.

---

## The memos: daily and artifact

Every course day ends with a **3-sentence daily memo**: (1) What I built and why. (2) What I traded away. (3) What evidence would change my mind.

Every weekly artifact and the capstone uses the full **six-question Why Memo** below. Keep it to one page.

1. **Why this problem?**
   Who has the need? Why does it matter? What happens if it is not solved?
2. **Why this design?**
   What are the main parts and boundaries? What promise does each interface make?
3. **Why not the simpler option?**
   What is the smallest design that could work? Why did you add complexity?
4. **What is the evidence?**
   Which tests, measurements, logs, or sources support your choices?
5. **What would change your mind?**
   What result would prove your design wrong? What would make you choose a different approach?
6. **Who is harmed if it fails?**
   Name the person or group. "Users" is not specific enough.

If you cannot answer question 3, your design is probably too big. If you cannot answer question 5, you are not thinking like an engineer yet.

---

## Artifact template

Use this for every weekly artifact and for the capstone.

```text
# Title
One sentence: what this is and who it is for.

## 1. Why Memo
The six questions above.

## 2. Requirements and constraints
Functional requirements:
Non-functional requirements:
Out of scope:

## 3. Design
Parts:
Boundaries and trust boundaries:
Interfaces and promises:
Data flow:
Diagram:

## 4. Failure
Top three failure modes:
How I tested them:
What happened:

## 5. Evidence
Tests and results:
Measurements:
Links to code, logs, or transcripts:

## 6. Tradeoffs
What I gave up:
What alternatives I rejected, and why:

## 7. What I would change next
Two concrete changes and the evidence that would justify them.
```

No artifact is complete without the Why Memo and the evidence section.

---

## Architecture Decision Record (ADR) template

Use an ADR when a choice is hard to reverse or affects more than one part. Days 34 and 54 use this template. One page is enough.

```text
# ADR-001: [short decision title]

## Context
What problem forces a decision? What constraints matter?

## Options
1. Option A
2. Option B
3. Option C

## Criteria
What will you compare? Example: cost, complexity, failure behavior, latency, privacy.

## Decision
Which option did you choose? One paragraph.

## Consequences
What becomes easier? What becomes harder? What new failure can this create?

## Revisit trigger
What evidence or event would make you reopen this decision?
```

---

## The capstone

Weeks 11 and 12 are for a larger project. Start thinking about it in Week 9. Do not choose it because it sounds impressive. Choose it because you can name the user, the failure that matters, and the constraint you are working under.

**No hardware is required.** SMS gateways, phones, and sensors can be simulated locally. A small simulator that sends fake requests or readings is enough. The design is the point, not the purchase.

### Option A: Relay — local request router

A mutual-aid group receives requests for help by web form and by text message. Volunteers claim requests. Some requests are duplicates. Some volunteers lose signal. Some information is private.

**Design focus:** queues, idempotency, a request state machine, offline sync, privacy, audit logs, trust boundaries.

**Why it is hard:** the same request can arrive twice by different paths. A volunteer can claim it while another volunteer is offline. A public list must not expose private details.

### Option B: Pulse — community sensor network

A neighborhood group places low-cost air-quality sensors. Sensors send readings over unreliable links. Some readings arrive late or twice. The group wants a public dashboard and an alert when readings stay dangerous.

**Design focus:** idempotent ingest, time-series data, partitioning, backpressure, retention, alert rules, sensor identity, privacy.

**Why it is hard:** time matters. A late reading can change an alert. A faulty sensor can poison the average. A public dashboard can reveal a private home's location.

### Option C: Loom — offline-first knowledge service

A person captures notes, links, and highlights on a phone and a laptop, often without internet. Later, the devices sync. Search must work on each device.

**Design focus:** local storage, sync protocol, ordering, conflict resolution, indexing, permissions, data deletion.

**Why it is hard:** two devices can edit the same note at the same time. "Last write wins" is simple, but it loses data. Merging is complex, but it has costs.

### Option D: Propose your own

Your proposal must answer:

1. Who is the user, specifically?
2. What task must the system do?
3. What failure would hurt the user most?
4. What real constraint makes this a design problem: load, privacy, offline use, cost, trust, latency, or something else?
5. Why is this better than a simple spreadsheet or a simple script?

I will reject a proposal that cannot answer these questions.

### Capstone minimum bar

- One end-to-end path that works. A user can do one real task from input to stored result to visible output.
- Run instructions that another person can follow.
- Three automated tests, including one failure test. Stretch: five tests.
- One load measurement: median and p95 latency, plus a failure point.
- One failure drill and a short postmortem.
- One threat model with assets, actors, trust boundaries, threats, and controls.
- One living design document of up to 6 pages that follows the artifact template and includes final results. This replaces a separate final report. Stretch: an appendix with extra measurements.
- One 3-minute demo that shows a normal case, a failure, and a recovery.
- One short portfolio page that links the work.

A larger project that does not meet these is weaker than a smaller project that does.

---

## Rubric

Use this rubric to judge yourself before you send work. I use the same rubric.

| Criterion | Not yet | Competent | Strong | Defense-ready |
|---|---|---|---|---|
| **Problem and why** | The problem is vague or copied | The user and need are clear | The failure cost is specific and evidenced | You can defend the scope against a simpler alternative |
| **Correctness** | It does not work, or only works on the happy path | It works on normal inputs and some edge cases | Tests cover normal, edge, and failure cases | You can explain why the tests are sufficient and where they are not |
| **Evidence** | Claims without proof | One test or transcript | Measurements, logs, and before/after comparisons | Evidence is reproducible by another person |
| **Design reasoning** | "I used it because it is popular" | One tradeoff is named | Alternatives are compared with criteria | You can state what would change your mind |
| **Failure and security** | Not considered | A short list of risks | Concrete failure tests and controls | You have a threat model and an incident plan |
| **Communication** | The reader cannot follow | README explains how to run it | Design doc and demo are clear | You can answer hostile questions without hiding uncertainty |

**Pass rule:** no "Not yet" in problem, correctness, or evidence. A weak reasoning section can be fixed and re-reviewed. A hidden failure cannot.

---

## The defense question bank

You will hear these in an interview, a design review, or a hard conversation. Practice them out loud.

1. Why did you choose this problem?
2. What is the simplest design that could work? Why did you not use it?
3. What breaks first under load?
4. What breaks first when a component fails?
5. How do you know? Show me the evidence.
6. What is the bottleneck, and how did you measure it?
7. What happens at 10 times the current load?
8. What consistency guarantee does the user actually need?
9. Where is the trust boundary? Who can change the input?
10. What data do you not need to collect?
11. What did you reject, and why?
12. What would make you change this design?

Strong answers are short, specific, and tied to evidence. Weak answers start with "It depends" and stop there. "It depends" is the start of an answer. You must say what it depends on.

---

## AI use log

Keep this log for every project. Put it in the project folder.

```text
Date:
What I asked:
What I received:
What I changed:
What I verified:
How I would explain the idea without the AI:
```

If the answer is perfect and you cannot explain it, it does not belong in your portfolio.

---

## Portfolio page structure

Keep it simple and honest.

```text
Home
- One paragraph: who you are, what you build, what you are learning.
- Four links: Capstone, Best Design Doc, Best Evidence, About.

Projects
- Three to five projects. Each has: problem, design, evidence, what you would change.
- Link to code, tests, and design documents. Do not hide the boring parts.

Design notes
- Short posts that explain one decision, one failure, or one measurement.
- Example: "Why my first API duplicated notes, and how idempotency keys fixed it."

About
- Your real story. What you did before. Why you pivoted. How you work.
- Do not claim experience you do not have.
```

Every project page follows the artifact template. Every claim links to evidence. No stock images. No buzzword diagrams with no data behind them.

### Publishing route

Use the simplest route that works:

1. Create one public GitHub repository for the capstone. Add a README with the problem, a diagram, run instructions, tests, and a link to the design document.
2. Put the portfolio page in the same repository and enable GitHub Pages. If Pages is confusing, write one static HTML page and host it with any static host. A single clear page beats a complicated site.
3. Never publish secrets, API keys, personal data, or raw logs that contain private information. Use a `.gitignore` and check your files before you push.
4. If you are not ready to make it public, keep it private and share a PDF with one mentor. Public is stronger, but a private review is better than no review.

---

## Career plan

### The honest timeline

- **Now to Day 60:** Finish this core. Build the 10 weekly artifacts, the capstone design, and the capstone build. Learn to write and defend.
- **Month 3 to 6:** Go deeper. Finish CS50P if needed. Do selected Stanford CS 144 lectures and labs 0 to 3. Read MIT 6.033 weeks 1, 5 to 8, and 11. Build a second small system. Write six design notes. Make one open-source contribution, even a small documentation or test fix.
- **Month 6 to 18:** Apply for junior engineering, platform, infrastructure, support engineering, or apprenticeship roles. Keep building. Talk to engineers. Ask for feedback on your portfolio. Learn one database and one operating system deeply. Learn to read a stack trace and a network trace without fear.

You will not be an outlier by Day 60. You can have outlying habits by Day 60: you finish, you measure, you document, and you defend. Those habits compound.

### How to frame yourself

Say: **"I am an emerging systems engineer. I build small systems, measure them, and document the tradeoffs."**

Then show the work. Do not say "I am a UX researcher pivoting into tech." Your past is part of your story, not your ceiling. Show the technical evidence first.

### What to avoid

- **Tutorial hell:** watching more without finishing a build.
- **Certificate collecting:** certificates are not evidence of judgment.
- **AI-generated projects:** if you cannot explain or change the code, it is not yours.
- **Buzzword architecture:** "scalable, secure, AI-powered" means nothing without measurements and threat models.
- **Fake seniority:** do not call yourself senior. Show that you know what you do not know.
- **Waiting to feel ready:** readiness comes after repeated evidence, not before.

### What makes you stand out

Not a secret trick. A rare pattern:

1. You choose a real problem with a real cost.
2. You build the smallest complete version.
3. You measure it.
4. You break it.
5. You write what you learned.
6. You defend it in public.
7. You repeat.

Most people stop at step 2. The rare ones keep going.
