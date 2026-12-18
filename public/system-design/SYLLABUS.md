# Syllabus: 12 Weeks, 60 Course Days

**One new idea and one small build each course day.**

- **Course week:** 5 course days. Use the other two days for review, catch-up, and rest.
- **Timebox:** 60 to 120 minutes per course day. Stop at the timebox. Log what is unfinished.
- **Weekly gate:** You may start the next week only when the weekly artifact works, the six-question Why Memo answers every question, and the evidence is present. Fix the gap. Do not skip ahead.
- **AI rule:** AI is a tutor, not a builder. No AI-generated code, designs, diagrams, or writing. Keep an AI use log.
- **Safety rule:** All security and failure labs use only your own local project and your own data. Never test on a system you do not own.
- **Weekend option:** If you want a seven-day rhythm, use Saturday for a 15 to 30 minute review lab (recall, re-run tests, write one design note) and Sunday for rest. No new lesson on weekends.

Read `README.md` first. Do not read ahead as a replacement for building. Each day has one concept, one build, and one piece of evidence.

---

## Source key

| Code | Source |
|---|---|
| M1 | [MIT 6.033: Computer System Engineering](https://ocw.mit.edu/courses/6-033-computer-system-engineering-spring-2018/) |
| M2 | [MIT 6.031: Software Construction](https://web.mit.edu/6.031/www/sp21/) |
| M3 | [MIT 6.5840: Distributed Systems](https://pdos.csail.mit.edu/6.824/) |
| M4 | [MIT Missing Semester](https://missing.csail.mit.edu/2026/) |
| S1 | [Stanford CS 144: Introduction to Computer Networking](https://cs144.stanford.edu/) |
| B1 | [UC Berkeley CS 168](https://www2.eecs.berkeley.edu/Courses/CS168) and [textbook](https://textbook.cs168.io/) |
| B2 | [UC Berkeley CS 162: Operating Systems](https://www2.eecs.berkeley.edu/Courses/CS162) |
| B3 | [UC Berkeley CS 186: Database Systems](https://www2.eecs.berkeley.edu/Courses/CS186) |
| H1 | [Harvard CS50P: Python](https://cs50.harvard.edu/python/) |
| U1 | [University of Washington: Calling Bullshit](https://callingbullshit.org/syllabus.html) |
| P1 | [Stanford CS 224G prompt engineering lecture](https://web.stanford.edu/class/cs224g/2025/lectures/Prompts.pdf) |
| P2 | [Carnegie Mellon 17-630: Prompt Engineering](https://www.cs.cmu.edu/~breaux/prompting/syllabus.html) |
| D1 | Kleppmann, [Designing Data-Intensive Applications](https://dataintensive.net/) |
| O1 | [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) |
| SR | [Google Site Reliability Engineering](https://sre.google/sre-book/table-of-contents/) |
| OW | [OWASP Top 10:2025](https://owasp.org/Top10/2025/) |

---

## How to use this map

This file is the map, not the full textbook. Each day's lesson is taught in chat before that day opens. Week 1 and Week 2 are written in full in `WEEK-01.md` and `WEEK-02.md`. Weeks 3 to 12 are taught one day at a time in the same format: a plain-language idea, a build with a minimum pass and a stretch, and professor questions. If you are working alone, use the linked source and the glossary at the end of this file, and write your own questions.

**Four questions for every day:** When we work together, I add questions specific to your build. Until then, answer these four in writing: Why this choice? What is the evidence? What breaks first? What would change your mind? Add a fifth: Who is harmed if it fails?

**Spine project:** The Notes Service contract lives in `SPINE-CONTRACT.md`. Days 7, 8, 12, 18, 22, 33, and 37 add pieces defined there. If you change the contract, record why in an ADR using the template in `PORTFOLIO.md`.

## Heavy-day minimum pass

Some days are heavier. Do the minimum pass first. Add the stretch only after the minimum is finished and checked.

| Day | Minimum pass | Stretch |
|---:|---|---|
| 17 | Encode and decode one complete message. One normal test passes. | Test a split buffer and two messages in one buffer. |
| 18 | `GET /notes` and `POST /notes` work on valid JSON. | Return 400 for bad JSON, 404 for unknown paths, and 405 for wrong methods. |
| 19 | Send 10 concurrent `POST` requests and log the results. | Fix the race or blocking point and rerun the test. |
| 32 | Add a timeout and retries to a flaky call. Log 3 attempts. | Show a duplicate side effect, then add an idempotency key. |
| 33 | Same idempotency key twice creates one note. | Same key with a different body returns 409. |
| 56 | One end-to-end capstone path works: input to storage to visible output. | Add one failure path and show the recovery. |
| 57 | 3 automated tests plus p50 and p95 latency. | 5 tests, 1 capacity check, and one more failure case. |
| 58 | A written 3-minute demo script. | Record the demo with one failure and the recovery. |
| 59 | Update the living design doc with results. Maximum 6 pages. | Add an appendix with extra measurements. |
| 60 | Portfolio page with 4 artifacts and 10 defense answers. | Get an outside critique and revise one section. |

---

# Week 1 — Systems and Networks: The World Is Made of Promises

**Goal:** Define a system. Draw its boundary. Explain a protocol, DNS, TCP, and HTTP. Build a tiny HTTP server.

**Sources:** M1 Lecture 1; S1; B1; M4.

**Portfolio artifact:** Network Field Notebook.

| Day | One new idea | Daily build | Evidence |
|---:|---|---|---|
| 1 | A system is parts plus boundaries plus interfaces plus a purpose. Complexity is the main enemy. Modularity and abstraction are the main tools. (M1 Lecture 1) | Map one system you used today: 5-8 parts, 2+ boundaries, inputs and outputs, one failure. | Diagram plus the 6-question Why Memo |
| 2 | A protocol is an agreed set of messages, order, and rules. Ambiguity causes failure. (B1) | Write a paper protocol for a new handoff. Do not reuse the lesson example. Include 2 roles, 5-7 messages, 2 error cases, 3 states, and a success rule. | Message table, success rule, plus 2 ambiguities |
| 3 | Names are not addresses. DNS maps names to IP addresses. Ports pick a program. (S1, B1) | Trace a GET request to one public site: DNS name, IP address, port, HTTP status, and path drawing. | Terminal or DevTools log plus 5-sentence explanation |
| 4 | TCP turns an unreliable network into an in-order byte stream with sequence numbers, acknowledgments, and retransmission. UDP does not. (S1, M1) | Derive an 8-panel storyboard for the new scenario in `WEEK-01.md`: lost packet, delayed ACK, duplicate, and out-of-order arrival. | Storyboard plus "what TCP does not promise" |
| 5 | HTTP is a request/response protocol. A server is a program that listens on a port. (S1, B1) | Build a tiny HTTP server with raw Python sockets. Serve `/`, return `404`, send `Content-Length`, log requests. | README plus `curl` transcripts |

**Friday Bullshit Check #1:** Find one claim about "the cloud" or "the internet." Write the claim, the evidence, and what is missing. (U1)

---

# Week 2 — Code, Data, and State

**Goal:** Explain processes, persistence, SQL, indexes, and tests. Build a data-backed Notes Service.

**Sources:** B2; O1; H1; M4; M2; B3; D1.

**Portfolio artifact:** Data-backed Notes Service v0.

| Day | One new idea | Daily build | Evidence |
|---:|---|---|---|
| 6 | A program is code on disk. A process is a running program with memory and an identity. The operating system schedules it. (B2, O1) | Process detective: run a small Python script that prints its PID and sleeps. Inspect it, kill it, restart it. | Process log with PID, state, and memory |
| 7 | Persistent state outlives a process. A file write can fail halfway. Choose a simple format and a recovery rule. (O1) | Notes CLI v0: add and list notes in a local JSONL file. Handle an empty file and one bad line. | Transcript plus 3 failure cases |
| 8 | A relational database stores data in tables with keys and constraints. SQL lets you ask for data instead of walking loops. (B3) | Create a SQLite schema for notes, tags, and note-tags. Write 5 queries, including one join and one constraint test. | Schema plus query results |
| 9 | An index is a lookup structure. It speeds reads and costs writes and space. Measure before you believe. (B3, D1) | Insert 10,000 notes. Time a filtered query before and after adding an index. | Timing table plus explanation |
| 10 | A test is an executable claim about behavior. Test normal, edge, and failure cases. (M2) | Write at least 3 tests for your Notes storage (stretch: 5). Break one line on purpose. Show that a test fails. | Test output plus bug note |

**Friday Bullshit Check #2:** Find a performance claim. Is it a benchmark, a vibe, or a measurement? Write three sentences. (U1)

---

# Week 3 — Software Design and Promises

**Goal:** Write specifications. Design interfaces. Use Git. Review code.

**Sources:** M2; M4; M1 Design Project.

**Portfolio artifact:** Spec and Interface Pack.

| Day | One new idea | Daily build | Evidence |
|---:|---|---|---|
| 11 | A specification is a promise: preconditions, postconditions, and invariants. A wish is not a specification. (M2) | Write spec cards for 3 Notes operations. List preconditions, postconditions, invariants, and 5 edge cases. | Spec cards |
| 12 | An interface hides implementation. A good boundary lets one side change without breaking the other. (M1, M2) | Refactor behind a storage interface. Separate the interface from the SQLite implementation. Keep behavior unchanged. | Diff, before/after diagram, and tests |
| 13 | Git records small claims. Commits are save points. Branches are experiments. (M4) | Make 5 focused commits on a branch. Try a risky change, then revert it. Write a plain-English commit log. | Git log plus note |
| 14 | An API is a contract for other programs: inputs, outputs, errors, and guarantees. (M2) | Write an API contract for Notes: 4 operations, JSON shapes, error cases, and 2 non-functional guarantees. | Contract table |
| 15 | Code review checks behavior, clarity, and hidden assumptions. Tests are part of the argument. (M2) | Review your own code first. Find 3 issues. Then get one human or AI critique. Fix one issue and add a regression test. | Review before/after plus test |

**Friday Bullshit Check #3:** Find an AI answer or README claim. What is the claim? What evidence supports it? What would falsify it? (U1)

---

# Week 4 — Networked Service

**Goal:** Connect the data-backed service to HTTP. Learn framing, concurrency, and trust.

**Sources:** S1; B1; M1 networking; M2.

**Portfolio artifact:** Networked Notes API v1.

| Day | One new idea | Daily build | Evidence |
|---:|---|---|---|
| 16 | Layering and encapsulation: each layer adds a header and hides details. A request becomes packets and then becomes a request again. (S1, B1) | Draw an encapsulation diagram for one HTTPS request. Label application, transport, network, and link. | Diagram plus 5-sentence explanation |
| 17 | TCP is a byte stream, not a message stream. Your program must define message boundaries. (S1) | Framing lab: write an encoder and decoder for messages with a 4-byte length prefix and UTF-8 text. Test a split buffer and two messages in one buffer. | Tests including a partial read |
| 18 | HTTP has methods, paths, headers, bodies, and status codes. Each part means something. (S1, B1) | Build HTTP Notes API v1 with Python's `http.server` and SQLite: `GET /notes`, `POST /notes`, JSON, `Content-Type`, `Content-Length`, bad JSON returns 400. | `curl` transcripts for success and 2 errors |
| 19 | Concurrent clients share state. Without coordination, updates can be lost or blocked. (B2, M1) | Send 10 simultaneous `POST` requests. Log the results. Find a race or a blocking point. Add one fix and rerun. | Before/after logs |
| 20 | TLS encrypts the path. Certificates bind a name to a key. Encryption does not fix bad application logic. (B1, S1) | Trust chain card: inspect a public site's certificate. List what the browser checks and 3 things it does not guarantee. | Notes plus 3 limits |

**Friday Bullshit Check #4:** Find one claim about "secure" or "encrypted." What threat does it stop? What threat does it not stop? (U1)

---

# Week 5 — Performance and Scale

**Goal:** Measure performance. Cache. Queue. Estimate capacity. Find the first bottleneck.

**Sources:** M1; B2; D1; SR.

**Portfolio artifact:** Capacity and Performance Report.

| Day | One new idea | Daily build | Evidence |
|---:|---|---|---|
| 21 | Latency is time per request. Throughput is requests per time. Averages hide slow outliers. Use percentiles. (SR, B2) | Measure 100 local requests. Compute p50, p95, and max latency. Draw a histogram. | Numbers, chart, and 3-sentence reading |
| 22 | A cache is a copy plus an invalidation rule. It speeds reads and risks stale data. (D1, B2) | Add an in-memory cache for `GET /notes/{id}`. Show a hit, a miss, and a stale read after an update. Choose a TTL or invalidation rule. | Timing table plus stale-read demo |
| 23 | A queue buffers work between a producer and a consumer. It absorbs bursts and adds delay. (D1, SR) | Build a queue simulator: arrivals, service time, queue length, average wait. Test a normal load and an overload. | Table plus explanation |
| 24 | A load balancer spreads requests across servers. Stateful sessions make that harder. (SR, M1) | Paper load-balancer design: two server copies. Compare shared database with local sessions. Trace 6 requests. Add one health check. | Diagram plus request trace |
| 25 | Capacity estimates start with assumptions: users, actions, peak factor, bytes. Little's Law is L = λ × W. (SR, M1) | Build a capacity calculator in a spreadsheet or a Python script. Output QPS, bandwidth, one-year storage, and average concurrent requests. | Calculator plus 3 scenarios |

**Friday Bullshit Check #5:** Find a "scalable" claim. Scalable to what load? At what cost? What breaks first? (U1)

---

# Week 6 — Data at Scale

**Goal:** Explain transactions, replication, partitioning, consistency, and quorums.

**Sources:** B3; D1; M3; M1.

**Portfolio artifact:** Data Design Memo.

| Day | One new idea | Daily build | Evidence |
|---:|---|---|---|
| 26 | A transaction makes a group of writes all-or-nothing. ACID is a set of promises. (B3, D1) | Broken transfer: two accounts in SQLite. Force an error between debit and credit. Show the lost money without a transaction and the rollback with one. | Outputs plus 5-sentence explanation |
| 27 | Replication keeps copies. Asynchronous replicas can lag and show stale reads. (D1, M3) | Two-database replication: copy the main database to a replica after each write with a 2-second delay. Show the stale read. Write one consistency rule. | Transcript plus rule |
| 28 | Sharding splits data by a key. Hashing balances load. Resharding moves keys. Hot keys hurt. (D1) | Shard simulator: assign 1,000 keys to 4 shards. Report balance. Add a 5th shard and count moved keys. Test one hot key. | Table plus explanation |
| 29 | Consistency is not one thing. Strong, eventual, read-your-writes, and monotonic reads are different promises. (D1) | Write 6 user stories. Label the consistency each needs and its cost. Choose one for Notes. | Table plus decision |
| 30 | A quorum uses R + W > N so reads and writes overlap. Consensus orders decisions. (M1, M3) | Quorum table and partition drill: compute R/W/N cases. Show what works and what fails when nodes split. Write one page on why consensus is hard. | Table plus one-page explanation |

**Friday Bullshit Check #6:** Find a "real-time" or "consistent" claim. What does it guarantee? What can a user see? (U1)

---

# Week 7 — Failure and Distribution

**Goal:** Plan for faults. Handle retries, idempotency, ordering, and observability.

**Sources:** M1 Lecture 14; M3; D1; SR.

**Portfolio artifact:** Reliability Review.

| Day | One new idea | Daily build | Evidence |
|---:|---|---|---|
| 31 | A fault is a part that stops working. A failure is the system not meeting its promise. Faults are expected. (M1 Lecture 14) | FMEA: for 5 components, list a possible fault, detection, containment, recovery, and user impact. | Table |
| 32 | Timeouts are guesses. Retries can duplicate work. Backoff and jitter reduce pileups. (M3, SR) | Flaky-call lab: wrap a function that fails one in three calls. Add a timeout and retries. Show the duplicate side effect without idempotency. | Transcript |
| 33 | Idempotency means repeating the same request has the same effect as doing it once. (M3, D1) | Add an idempotency key to create-note requests. Send the same request twice. Ensure one note. Test same key with a different body. | Test output |
| 34 | Clocks lie. Ordering needs sequence numbers, logical time, or one sequencer. (M3, D1) | Edit-conflict story: two clients edit the same note. Compare last-write-wins, server sequence, and version check. Pick one and justify it. | 3-case table plus ADR |
| 35 | Observability uses logs, metrics, and traces. Measure symptoms and causes. (SR) | Add structured logs for 3 events and counters for requests, errors, and latency. Run 10 requests. Show one summary trace. | Log sample plus metric table |

**Friday Bullshit Check #7:** Find an outage post or incident story. What failed? What was the first symptom? What was the root cause? (U1)

---

# Week 8 — Security and Privacy

**Goal:** Model threats. Design authentication and authorization. Test for injection. Reduce data collection.

**Sources:** M1 security; OW; U1.

**Portfolio artifact:** Security and Privacy Pack.

| Day | One new idea | Daily build | Evidence |
|---:|---|---|---|
| 36 | Security starts with assets, actors, trust boundaries, and assumptions. (M1 Week 11) | Threat model v1: 3 assets, 3 actors, 3 trust boundaries, 5 threats, and 5 controls. | Diagram plus table |
| 37 | Authentication proves who you are. Authorization decides what you may do. (M1, OW) | API-key check: write 3 tests (missing key, wrong key, valid key). Implement the smallest check that passes them. No user database yet. | Design plus test output |
| 38 | Encryption protects data in transit and at rest. Passwords need salt and a slow hash. Never invent crypto. (M1, OW) | Data protection table: password, note text, email, logs, backups, and keys. How is each stored? Who can read it? How long do you keep it? | Table plus 3 rules |
| 39 | Injection happens when data becomes code. Parameterized queries separate data from code. (OW) | Injection lab on your local database: write one unsafe query with string formatting. Try 2 inputs. Fix it with a parameterized query and add a test. | Before/after outputs plus test |
| 40 | Privacy is a design choice: collect less, keep less, limit access, log access. (U1, OW) | Privacy data map: every field you collect, purpose, retention, and access. Cut 3 fields. Write a privacy note. | Map plus cut list |

**Friday Bullshit Check #8:** Find a privacy policy or security claim. What data is collected? Who can see it? What is not said? (U1)

---

# Week 9 — Operations

**Goal:** Run the service. Observe it. Break it. Recover it. Write down what happened.

**Sources:** SR; M2 debugging; M4; M1 Lecture 14.

**Portfolio artifact:** Operations Pack.

| Day | One new idea | Daily build | Evidence |
|---:|---|---|---|
| 41 | An SLI is a measured signal. An SLO is a target. An error budget is the allowed failure. (SR) | SLO card: 2 user journeys, 2 SLIs, 2 SLOs, an error budget, and a measurement plan. | Card |
| 42 | Logs, metrics, traces, and alerts answer different questions. (SR) | Mini dashboard: collect 3 metrics and logs under load. Present a text or spreadsheet dashboard. Write one alert rule with a threshold and a reason. | Dashboard plus alert rule |
| 43 | Incidents need a timeline and a blameless postmortem. Systems cause errors, not villains. (SR) | Incident drill on your local service: kill the process, use a wrong path, or lock the database. Record detect, respond, recover, and 3 action items. | Timeline plus postmortem |
| 44 | A release is a change. Make it reversible with versions, config, a runbook, and a rollback. (SR, M4) | Release v1 and v2. Package the app. Make one small change. Write a runbook. Roll back. Verify. | Runbook plus versions |
| 45 | Debugging method: reproduce, reduce, hypothesize, test, fix, prevent. (M2, M4) | Bug hunt: plant 3 bugs in a copy of your app. Write a failing test for each. Fix 2. Add regression tests. | Debug log plus tests |

**Friday Bullshit Check #9:** Find an "AI-powered" or "automated" claim. What is measured? What still needs a human? What fails silently? (U1)

---

# Week 10 — AI Systems: Prompt Engineering Concepts Only

**Goal:** Design around LLM behavior. Evaluation, retrieval, injection, and cost. No prompt-writing project.

**Sources:** P1; P2; U1. Read `PROMPT-ENGINEERING.md` this week.

**Portfolio artifact:** AI Feature Design Pack.

| Day | One new idea | Daily build | Evidence |
|---:|---|---|---|
| 46 | An LLM predicts tokens from context. It can sound sure and be wrong. It is non-deterministic. (P1) | LLM feature map for "summarize my notes": user, prompt assembly, model, retrieval, output check, human fallback, logs, and 3 failure modes. No prompt writing. | Diagram plus failure table |
| 47 | Evaluation is the center of prompt engineering. Define cases, metrics, and a threshold before testing. (P2) | Eval rubric: choose a feature. Write 10 test cases with expected behavior. Pick 4 metrics: correctness, groundedness, latency, and cost. Set a pass threshold. No prompts. | Rubric |
| 48 | Retrieval-augmented generation grounds answers in documents. Retrieval quality and permissions decide success. (P1, P2) | RAG data flow for "ask my notes": chunking, indexing, retrieval, citations, updates, deletes, and permission checks. List 5 failure cases. | Diagram plus table |
| 49 | Prompt injection happens when untrusted text becomes instructions. Treat model output as untrusted input. (P1, P2) | AI threat model: 5 attacks (hidden instruction, data leak, tool abuse, hallucinated action, overreach) and 5 controls. | Table |
| 50 | LLM cost and latency scale with tokens, context, calls, and retries. Cache and route. (P1) | Token cost calculator: daily requests, input and output tokens, price per million tokens, and retries. Output monthly cost and peak cost for 3 scenarios. | Calculator plus 3 scenarios |

**Friday Bullshit Check #10:** Find an AI product claim. What is the task? What is the error rate? What happens when it is wrong? (U1)

**Note:** Days 46 to 50 are system design projects. They do not ask you to write prompts. This is intentional.

---

# Week 11 — Design Studio

**Goal:** Write and defend the capstone design before building the whole thing.

**Sources:** M1 Design Project; M2; U1.

**Portfolio artifact:** Capstone Design Doc v1.

| Day | One new idea | Daily build | Evidence |
|---:|---|---|---|
| 51 | Requirements include goals, non-goals, constraints, and a success metric. (M1 Design Project) | Capstone brief: problem, user, 3 goals, 3 non-goals, 5 requirements, constraints, success metric, and why. | One-page brief |
| 52 | Architecture is components, boundaries, data flow, interfaces, and failure domains. (M1) | Architecture diagram: context, containers, and components. Mark trust boundaries, data stores, and protocols on every arrow. | Diagram plus legend |
| 53 | Capacity and bottlenecks: estimate load, storage, and bandwidth. Find the first limit. (SR) | Capacity model v1: assumptions, peak factor, QPS, storage per year, bandwidth, and bottleneck. Add 2x and 10x cases. | Model plus table |
| 54 | Tradeoff analysis compares alternatives against criteria and consequences. Write an ADR. (M1) | ADR #1: choose a data store, queue, sync model, or protocol. Compare 3 options on 4 criteria. State the decision, consequences, and revisit trigger. | ADR |
| 55 | A pre-mortem assumes failure and looks backward. A test plan turns risks into experiments. (SR, U1) | Pre-mortem plus test plan: top 5 reasons the capstone fails. 5 tests: normal, edge, failure, load, and security. | Table |

**Friday Bullshit Check #11:** Find one claim in your own design doc. What is the evidence? What would prove you wrong? (U1)

---

# Week 12 — Build and Defend

**Goal:** Build the smallest complete capstone. Test it. Demo it. Finish the living design document. Publish the portfolio.

**Sources:** M1 Design Project; M2; M4; SR.

**Portfolio artifact:** Capstone, demo, design document, and portfolio page.

| Day | One new idea | Daily build | Evidence |
|---:|---|---|---|
| 56 | An MVP is the smallest end-to-end slice that proves the risky part. (M1, M2) | MVP slice: one path from input to stored result to visible output. Run it. Record what is mocked or missing. | Working demo plus run instructions |
| 57 | Tests and measurements turn a demo into evidence. (M2, SR) | Minimum: 3 automated tests plus p50 and p95 latency. Stretch: 5 tests, 1 capacity check, 1 more failure case. | Test output plus numbers |
| 58 | A demo tells a causal story: problem, normal case, failure, recovery, next. | Write a 3-minute demo script. Stretch: record it with one failure and the recovery. | Script plus recording if recorded |
| 59 | A living design document ties claims to evidence and names limitations. (M1 Design Project) | Update the design doc with what was built, what changed, what failed, measured results, and next steps. Maximum 6 pages. This replaces a separate final report. | Design doc plus evidence links |
| 60 | A portfolio is an argument, not a folder. | Publish a simple portfolio page with 4 best artifacts and the capstone. Answer 10 defense questions. Ask one person for a hard critique. | Portfolio link plus defense notes |

**Friday Bullshit Check #12:** Ask someone to attack your portfolio. Write the strongest criticism and your response. (U1)

---

## What comes after Day 60

The 12-week core ends. The work does not.

**Next 30 days:**

1. Fix the two weakest items from your Day 60 critique.
2. Read `PROMPT-ENGINEERING.md` again. Write a one-page summary from memory.
3. Do one small open-source contribution: a documentation fix, a test, or a bug reproduction.
4. Write one design note about a failure you actually had.

**Next 90 days:**

1. Finish Harvard CS50P if you have gaps.
2. Do selected Stanford CS 144 lectures and labs 0 to 3.
3. Read MIT 6.033 weeks 1, 5 to 8, and 11.
4. Build a second small system. Choose a different constraint from your capstone.
5. Talk to five working engineers. Ask what they look for in a junior portfolio.
6. Apply for small roles, apprenticeships, or contract work. Expect rejection. Ask for one specific improvement each time.

**The frontier seminar:** After Day 60, you may add a separate reading track:

- **Rationality:** Continue with *Calling Bullshit*. Read one chapter of *Superforecasting* by Philip Tetlock and Dan Gardner. Practice one forecast per week with a confidence number.
- **Cognitive science:** Read *The Design of Everyday Things* by Don Norman and *Thinking, Fast and Slow* by Daniel Kahneman. Apply one idea per week to an interface or incident you observed.
- **Quantum physics:** Take MIT OpenCourseWare 8.04 *Quantum Physics I*. Keep it separate from system design. If you want to connect it later, do it through mathematics and physics, not metaphor.

The goal is not to collect impressive topics. The goal is to become a person who can test claims, build systems, and explain what is real.

---

## Plain-language glossary for the map

Use this when a word in the map is new. The day's lesson will explain the idea in more depth.

| Term | Plain meaning |
|---|---|
| Abstraction | Hiding details behind a simple promise, like a menu hides how the kitchen works. |
| Modularity | Splitting a system into parts that can change and fail separately. |
| Fate-sharing | Parts that fail together because they depend on the same thing. |
| Protocol | Agreed messages, order, and rules for two parties to communicate. |
| DNS | The phone book that turns a name into an IP address. |
| IP address | The address the network uses to reach a machine or interface. |
| Port | The number that picks which program on a machine gets the data. |
| TCP | A transport protocol that gives an in-order stream of bytes and retransmits lost data. |
| UDP | A transport protocol that sends datagrams without TCP's ordering or retransmission. |
| HTTP | The request/response protocol used by the Web. |
| Encapsulation | Each network layer adds its own header and hides the layers below. |
| Framing | A rule that tells the receiver where one message ends and the next begins in a byte stream. |
| Race condition | A bug where the result depends on the timing of two or more workers. |
| Cache | A copy of data kept for faster access. It can become stale. |
| Queue | A waiting line of work between a producer and a consumer. |
| Latency | Time for one request. |
| Throughput | Requests or work per unit of time. |
| Percentile | A value below which a given percentage of measurements fall. p95 is the slow end, not the average. |
| Index | A lookup structure that speeds reads and costs writes and space. |
| Transaction | A group of writes that happen all-or-nothing. |
| ACID | Four promises for transactions: atomicity, consistency, isolation, durability. |
| Replication | Keeping copies of data on more than one node. |
| Sharding | Splitting data across nodes by a key. |
| Consistency | The promise about which version of the data a reader can see. |
| Quorum | A minimum number of nodes that must agree for a read or write to count. |
| Consensus | A protocol that helps nodes agree on one ordered decision. |
| Fault | A part stops working correctly. |
| Failure | The whole system stops meeting its promise. |
| FMEA | Failure Mode and Effects Analysis: a table of what can fail, how you detect it, and how you respond. |
| Timeout | A waiting limit. If no answer arrives, the caller stops waiting and decides what to do. |
| Retry | Sending the same request again after a failure. |
| Backoff | Waiting longer between retries so a failing service is not flooded. |
| Jitter | A small random delay added to retries so many clients do not retry at the same instant. |
| Idempotency | Repeating the same request has the same effect as doing it once. |
| Observability | Logs, metrics, and traces that help you understand what the system is doing. |
| SLI | Service Level Indicator: a measured signal, such as request latency or error rate. |
| SLO | Service Level Objective: a target for an SLI. |
| Error budget | The amount of failure an SLO allows. |
| Threat model | A structured list of assets, actors, trust boundaries, threats, and controls. |
| Authentication | Proving who you are. |
| Authorization | Deciding what you are allowed to do. |
| Injection | A bug where data is treated as code. |
| RAG | Retrieval-augmented generation: retrieve documents, then ask a model to answer from them. |
| Token | A piece of text a model reads or writes. A token can be a word, part of a word, or a punctuation mark. |
| Prompt injection | Untrusted text in a model's context tries to change the model's instructions. |
| ADR | Architecture Decision Record: a short note that records a design choice, alternatives, consequences, and what would make you revisit it. |
