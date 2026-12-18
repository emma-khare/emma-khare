# System Design Apprenticeship

**A 12-week core. One new idea and one small build per course day.**

Version 1.1 · December 2026

---

## Start card (30 seconds)

1. Open `index.html` in a browser. It is the daily dashboard with lessons, builds, logs, the course map, and weekly artifact gates. Do Day 1 only. Do not read ahead.
2. Timebox 45 minutes. Draw one system. Write the six-question Why Memo and answer the five professor questions in the Day 1 log.
3. Send me the diagram and answers. Our chat gate: I will not teach Day 2 until I see Day 1.
4. AI is a tutor, not a builder. No AI-made diagrams, code, or writing.
5. Five course days a week, 60 to 120 minutes each. Weekends: review or rest.

---

## Read this first

You asked for a strict, encouraging professor. You asked me to teach you system design, networking, and the ideas behind prompt engineering. You asked me to make you build things and to question your choices. You asked me not to solve your projects for you.

This course pack follows those rules.

I will teach you. I will read your work. I will ask hard questions. I will point out vague claims, hidden assumptions, and excuses. I will not insult you. I will not accept "it works" as proof. I will not write your code or design your system.

You will build. You will measure. You will break things. You will explain why you chose one design over another. That is how an engineer thinks.

---

## The honest promise

No one becomes a significant outlier in 12 weeks. That claim would be a lie. Real skill is built over years of finished work, feedback, and responsibility.

Here is what this course can do:

- Give you a strong foundation in system design, networking, data, failure, security, operations, and AI system concepts.
- Make you build ten weekly artifacts, a capstone design, and a capstone build.
- Train you to write specifications, tests, measurements, design notes, and postmortems.
- Train you to defend your choices with evidence.
- Give you a portfolio that proves how you think, not just what you claim.

Here is what it cannot do:

- Make you a senior engineer in 12 weeks.
- Replace years of programming practice.
- Guarantee a job.
- Turn quantum physics or cognitive science into a shortcut for system design.

Outlier status is not a label you wear. It is a pile of evidence you build. This course starts the pile.

---

## Who this is for

This course is for you if:

- You have written a little Python and took an introductory programming course.
- You can use a terminal, or you are willing to learn.
- You can give 60 to 120 minutes to each course day.
- You can accept that being confused is part of the work.
- You want to build real things and understand how they work.

You do not need to be a math expert. You do not need a computer science degree. You do need to do the work.

---

## Course rhythm

A course week has five course days. Each course day has:

- **One new idea.** You learn it in plain words, then read a short piece of a university source.
- **One small build.** You make something concrete: a diagram, a protocol, a script, a test, a table, or a measurement.
- **One piece of evidence.** You show what happened: a transcript, test output, timing table, diagram, or log.
- **One short daily memo.** You explain your choices in writing. Each day, write 3 sentences. Each weekly artifact uses the full six-question Why Memo in `PORTFOLIO.md`.

New lesson material runs five days a week. You get two days for review, catch-up, and rest. If you want a literal seven-day rhythm, use the weekend for a 15 to 30 minute review lab or rest. I will not assign new lessons seven days a week. That pace causes burnout. Burnout is not discipline.

**Timebox:** 60 to 120 minutes per course day. If you hit the timebox, stop. Write down what is unfinished and what blocked you. Cut features, not evidence.

**If you skip a day:** you do not skip the work. You do the missing day first. The next lesson stays closed.

**The syllabus is a map, not a textbook.** Each day's lesson is taught in chat before you start the build. Week 1 and Week 2 are written in full. Use `SYLLABUS.md` to see the path and the source for each idea. Do not use it to skip the lesson.

---

## The professor's contract

1. **You build first. I question second.**
   I will not give you finished code, finished diagrams, or finished designs. I will give you requirements, sources, hints, tests, and questions.

2. **You write a Why Memo for every artifact.**
   Before I accept an artifact, I will ask why you chose the problem, the boundary, the design, and the data. You must answer in writing.

3. **You show evidence.**
   "It works" is not evidence. Evidence is a terminal transcript, a test result, a measurement, a screenshot, a commit, or a clear quote from a source.

4. **You use AI as a tutor, not a co-author.**
   You may ask AI to explain a concept, ask you questions, give a hint after you have tried, or critique a draft you already wrote. You may not ask AI to write your code, design your system, draw your diagram, or write your submission. You must keep an AI use log.

5. **You may be wrong in public. You may not hide it.**
   Log your errors. Correct them. A correction is evidence of learning. A hidden error is a future outage.

6. **You finish the smallest complete version before you add features.**
   A small thing that works and is measured is better than a large thing that almost works.

7. **You ask "what breaks?" and "who pays?"**
   Every design has a failure mode. Every failure has a cost. Every cost falls on someone.

8. **You do not ask me to solve the project for you.**
   If you ask me to build it, I will refuse. I will give you a smaller step, a question, or a test instead.

---

## AI rule: tutor, not builder

This rule is strict because your goal is to become someone who can defend choices without hiding behind a tool.

**Allowed:**
- "Explain how TCP retransmission works like I am 12."
- "Ask me three questions to check whether I understand my own diagram."
- "Here is my draft specification. Point out missing edge cases."
- "Here is my failing test output. What should I check next?" after you have tried at least two fixes.
- "Give me a counterargument to my design choice."

**Not allowed:**
- "Write the HTTP server for me."
- "Design my capstone."
- "Make my architecture diagram."
- "Write my Why Memo or design document."
- "Fix this bug for me" before you have written a reproduction and tried a fix.

Saving a paragraph, a diagram, or a program is not learning. Struggling with a problem, then explaining the fix, is learning.

---

## The daily loop

| Step | Time | What you do |
|---|---:|---|
| Recall | 5 min | Close your notes. Write what you remember from the last lesson. |
| Learn | 15-20 min | Read the day's lesson. Read the short university source. Write one sentence: "The main idea is..." |
| Build | 45-70 min | Do the daily project. Make the smallest complete version. |
| Check | 5 min | Run your test. Compare your result with the acceptance criteria. |
| Reflect | 5-10 min | Write a 3-sentence daily memo and one question you still cannot answer. |

**Daily memo (3 sentences):** (1) What I built and why. (2) What I traded away. (3) What evidence would change my mind. **Weekly artifact memo:** use the full six-question Why Memo in `PORTFOLIO.md`.

The memo is not paperwork. It is the difference between "I followed steps" and "I made a decision."

---

## The evidence standard

Every artifact in this course uses the same structure:

1. **Problem:** What need are you meeting?
2. **Why this problem:** Why does it matter? Who is hurt if it fails?
3. **Constraints:** Time, skills, tools, money, privacy, load, or other limits.
4. **Design:** Parts, boundaries, interfaces, and data flow.
5. **Failure:** What breaks first? How do you know?
6. **Tradeoff:** What did you give up? What did you reject?
7. **Evidence:** Tests, measurements, logs, or demonstrations.
8. **Next:** What would you change with more time?

A diagram alone is not a design. A demo alone is not evidence. A claim alone is not proof.

---

## What you will build

Weeks 1 to 4 build one small **Notes Service** step by step. You start with a tiny network server. You add storage, tests, specifications, and an HTTP API. Weeks 5 to 10 use this service as a lab for performance, data, failure, security, operations, and AI system design. Weeks 11 to 12 are for a larger capstone. The exact data model and four HTTP operations are in `SPINE-CONTRACT.md`.

| Week | Theme | Portfolio artifact |
|---:|---|---|
| 1 | Systems and networks | Network Field Notebook |
| 2 | Code, data, and state | Data-backed Notes Service v0 |
| 3 | Software design and promises | Spec and Interface Pack |
| 4 | Networked service | Networked Notes API v1 |
| 5 | Performance and scale | Capacity and Performance Report |
| 6 | Data at scale | Data Design Memo |
| 7 | Failure and distribution | Reliability Review |
| 8 | Security and privacy | Security and Privacy Pack |
| 9 | Operations | Operations Pack |
| 10 | AI systems | AI Feature Design Pack |
| 11 | Design studio | Capstone Design Doc v1 |
| 12 | Build and defend | Capstone, demo, design doc, portfolio |

---

## Sources

I do not invent the core material. I select small parts from real courses and books, explain them in plain words, and link the source so you can check me. If I contradict a source, trust the source and tell me.

| Source | Institution or author | What it gives you |
|---|---|---|
| [MIT 6.033: Computer System Engineering](https://ocw.mit.edu/courses/6-033-computer-system-engineering-spring-2018/) | MIT | Complexity, modularity, abstraction, operating systems, networking, fault tolerance, security, and a full design project |
| [Stanford CS 144: Introduction to Computer Networking](https://cs144.stanford.edu/) | Stanford | Networking from datagrams to reliable transport, with real labs and lecture notes |
| [UC Berkeley CS 168: Introduction to the Internet](https://www2.eecs.berkeley.edu/Courses/CS168) and [free textbook](https://textbook.cs168.io/) | UC Berkeley | Layering, protocols, addressing, routing, and Internet design |
| [UC Berkeley CS 162: Operating Systems and System Programming](https://www2.eecs.berkeley.edu/Courses/CS162) | UC Berkeley | Processes, memory, concurrency, file systems, scheduling, and protection |
| [UC Berkeley CS 186: Introduction to Database Systems](https://www2.eecs.berkeley.edu/Courses/CS186) | UC Berkeley | Data models, query languages, integrity, and transaction processing |
| [Harvard CS50P: Introduction to Programming with Python](https://cs50.harvard.edu/python/) | Harvard | Python refresher: functions, files, exceptions, tests, and a final project |
| [MIT Missing Semester](https://missing.csail.mit.edu/2026/) | MIT | Shell, command-line tools, debugging, version control, and shipping code |
| [MIT 6.031: Software Construction](https://web.mit.edu/6.031/www/sp21/) | MIT | Specifications, invariants, testing, code review, and safe-to-change code |
| [MIT 6.5840: Distributed Systems](https://pdos.csail.mit.edu/6.824/) | MIT | Fault tolerance, replication, consistency, and distributed systems case studies |
| [Calling Bullshit](https://callingbullshit.org/syllabus.html) | University of Washington | Critical reasoning about claims, data, causality, and misleading numbers |
| [Stanford CS 224G prompt engineering lecture](https://web.stanford.edu/class/cs224g/2025/lectures/Prompts.pdf) | Stanford | Prompt basics, order, context, hallucination, output format, and model limitations |
| [CMU 17-630: Prompt Engineering](https://www.cs.cmu.edu/~breaux/prompting/syllabus.html) | Carnegie Mellon | Prompt design as an empirical field: benchmarks, evaluation, calibration, and reliability |
| [OWASP Top 10:2025](https://owasp.org/Top10/2025/) | OWASP Foundation | The most critical web application security risks |

**Books and long references:**

- Saltzer and Kaashoek, [*Principles of Computer System Design*](https://ocw.mit.edu/courses/res-6-004-principles-of-computer-system-design-an-introduction-spring-2009/mitres6_033_s09_textbook.pdf), MIT OpenCourseWare.
- Arpaci-Dusseau and Arpaci-Dusseau, [*Operating Systems: Three Easy Pieces*](https://pages.cs.wisc.edu/~remzi/OSTEP/), University of Wisconsin-Madison. Free online.
- Kleppmann, [*Designing Data-Intensive Applications*](https://dataintensive.net/). The author is an associate professor at the University of Cambridge.
- Kurose and Ross, *Computer Networking: A Top-Down Approach*. Used as an optional text in Stanford CS 144.
- Peterson and Davie, [*Computer Networks: A Systems Approach*](https://book.systemsapproach.org/). Free online.
- [Google Site Reliability Engineering book](https://sre.google/sre-book/table-of-contents/). Industry reference for service levels, monitoring, incidents, and postmortems.
- [MIT 6.033 Design Project](https://ocw.mit.edu/courses/6-033-computer-system-engineering-spring-2018/pages/design-project/). The model for your capstone process.

**Specific lessons used most often:**

- [MIT 6.033 Lecture 1: Introduction to Systems](https://ocw.mit.edu/courses/6-033-computer-system-engineering-spring-2018/pages/week-1/lecture-1-outline/) — systems, complexity, modularity, abstraction, fate-sharing, and tradeoffs.
- [MIT 6.033 Lecture 14: Fault Tolerance](https://ocw.mit.edu/courses/6-033-computer-system-engineering-spring-2018/pages/week-8/lecture-14-outline/) — faults, detection, containment, handling, reliability, and replication.
- [MIT 6.033 Week 11: Security](https://ocw.mit.edu/courses/6-033-computer-system-engineering-spring-2018/pages/week-11/) — security modeling, the guard model, and what can go wrong.
- [Stanford CS 144 lecture notes](https://cs144.stanford.edu/) — datagrams, encapsulation, multiplexing, reliability, TCP, and congestion control.

---

## Your other questions: cognitive science, quantum physics, and rationality

You named these as seeds. I respect them. I will not use them to avoid teaching system design.

- **Rationality and critical analysis:** Every Friday has a 15-minute "Bullshit Check" based on the University of Washington course *Calling Bullshit*. You take one claim from a technical article, README, paper, or AI answer. You write the claim, the evidence, and what is missing. This is how you learn to test what is guiding technical and social developments.
- **Cognitive science:** It enters the core where it belongs: human error, attention, memory, feedback, and incident response. After Day 60, read *The Design of Everyday Things* by Don Norman and *Thinking, Fast and Slow* by Daniel Kahneman. Treat them as useful lenses, not as excuses to turn this course into a UX research program.
- **Quantum physics:** It is not a metaphor for system design. Do not use it to make a design sound deep. If you want to study it, take MIT OpenCourseWare 8.04 *Quantum Physics I* after Day 60. It is a separate intellectual project.
- **After Day 60:** I will give you a separate "Frontier Seminar" reading plan for these three areas. It will not replace the core. It will sit beside it.

---

## Files in this pack

| File | What it is |
|---|---|
| `index.html` | The colorful daily course dashboard. Open this in a browser. It runs from local files and saves your work in this browser. |
| `ui/` | Dashboard styles, app logic, and generated course data. |
| `tools/build_ui_data.py` | Rebuilds `ui/course-data.js` from the Markdown files after you edit them. |
| `README.md` | Rules, outcomes, sources, and how to use the course |
| `SYLLABUS.md` | The 60-day map with daily concepts, builds, evidence, heavy-day minimums, and a glossary |
| `SPINE-CONTRACT.md` | The single data model and API contract for the Notes Service |
| `WEEK-01.md` | The complete Week 1 lessons and project briefs, starting with Day 1 |
| `WEEK-02.md` | The complete Week 2 lessons: processes, files, SQLite, indexes, and tests |
| `PROMPT-ENGINEERING.md` | Explanation-only notes on prompt engineering. No project. |
| `PORTFOLIO.md` | Portfolio standard, rubrics, ADR and Why Memo templates, capstone options, and career plan |

---

## Daily worksheet (copy this)

```text
Day:
One new idea in my own words:
What I built:
Evidence (test, log, measurement, diagram):
What broke or still confuses me:
Daily memo: (1) built and why (2) traded away (3) what would change my mind
AI use: none / what I asked / what I verified
```

If the worksheet is empty, the day is not finished.

---

## Start here

1. Open `index.html` in a browser. (The Markdown files remain the reading copy and the source.)
2. Read Day 1 on the Learn tab.
3. Do the Day 1 build on the Build tab. Do not use AI to make it.
4. Write the six-question Why Memo and answer the five professor questions on the Log tab. The page saves them in this browser.
5. Copy your submission and send me your map and your answers.

Our chat gate: I will not teach Day 2 until I see Day 1. The files contain the rest of the week, but reading ahead is not doing the work. That is not a game. It is how you learn to finish.
