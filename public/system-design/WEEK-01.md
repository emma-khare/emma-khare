# Week 1 — Systems and Networks: The World Is Made of Promises

**Goal:** Learn what a system is. Learn how two programs make a promise. Learn how a name becomes an address, how a packet becomes a stream, and how a request becomes a response. Build a tiny HTTP server from raw sockets.

**Time:** 60 to 120 minutes per day. Five course days.

**Weekly artifact:** Network Field Notebook. It collects Day 1 to Day 5.

**Do not skip:** Do Day 1. Send it to me. Our chat gate: I will not teach Day 2 until I see it. This file contains the rest of the week, but reading ahead is not doing the work. This is how we build the habit of finishing.

---

## Sources for this week

- [MIT 6.033 Lecture 1: Introduction to Systems](https://ocw.mit.edu/courses/6-033-computer-system-engineering-spring-2018/pages/week-1/lecture-1-outline/). The lecture covers what a system is, why complexity is bad, modularity, abstraction, enforced modularity, fate-sharing, and tradeoffs.
- [Stanford CS 144: Introduction to Computer Networking](https://cs144.stanford.edu/). Look at the course intro and the Week 2 notes on datagrams, encapsulation, multiplexing, and reliability. The course also uses Kaashoek and Saltzer's *Principles of Computer System Design*; [Part II (Chapters 7–11) is free on MIT OpenCourseWare](https://ocw.mit.edu/courses/res-6-004-principles-of-computer-system-design-an-introduction-spring-2009/pages/online-textbook/).
- [UC Berkeley CS 168 textbook: Introduction to the Internet](https://textbook.cs168.io/intro/intro.html). The first chapter explains that the Internet and the Web are not the same thing.
- [MIT Missing Semester: The Shell](https://missing.csail.mit.edu/2026/course-shell/). Use this if the terminal is new to you.

I explain the ideas in plain words. When I use a term, I define it. Check the sources when you want more depth.

---

# Day 1 — The System Is Not the Diagram

## The one new idea

**A system is a group of parts that work together to do a job. The job only works if the parts keep their promises. Good design keeps the promises clear, the parts separate, and the failures contained.**

MIT 6.033 starts with a simple observation: systems are hard to build because they are complex. Complexity limits what we can build and causes many other problems. The course names two main tools to fight complexity:

- **Modularity:** split a big job into parts that can be designed, changed, and reasoned about separately.
- **Abstraction:** hide details behind a simple interface.

An **interface** is the agreed way two parts talk. It is a promise. For example, a restaurant menu is an interface. You do not need to know how the kitchen cooks. You need to know what you can order, what it costs, and what you will get.

**Fate-sharing** is another idea from MIT 6.033. If two parts share fate, they fail together. If the kitchen and the cashier share one power strip, a power cut stops both. A good boundary reduces fate-sharing. It lets one side fail without automatically killing the other.

## A small example: the school lunch system

Imagine a school lunch service.

- **Parts:** students, a menu board, a cashier, a kitchen, a tray, and a payment account.
- **Boundary:** the kitchen is inside the food boundary. The cashier is at the order boundary. The student is outside the system.
- **Interfaces:** the menu promises what can be ordered. The order promises what the student wants. The tray promises what the student receives. The payment system promises that money moves.
- **Flows:** the order goes from the student to the cashier to the kitchen. Food goes from the kitchen to the student. Payment goes from the student's account to the school.
- **Failure:** the kitchen runs out of rice. The cashier still takes orders, so the interface failed to warn the kitchen. The student pays for a meal that does not exist.

Now ask: **What is the simplest design?** Maybe one person takes the order and cooks. That is simpler. But it does not scale to 500 students. The extra parts exist because of a constraint: many students, a short lunch period, and a fixed menu.

That is the heart of system design:

> **A design is a set of choices made under constraints. Every added part must earn its place.**

## Why a diagram is not a design

A beginner often draws:

```text
Phone -> Server -> Database
```

That is a map. It is not a design. It does not say:

- What job the system does.
- Where the boundary is.
- What promise each arrow makes.
- What happens when the server is slow.
- What happens when the database is down.
- Why there are three parts instead of one.
- Who is harmed when it fails.

A design needs requirements, boundaries, interfaces, flows, failures, and tradeoffs. A diagram can show some of them. It cannot replace the reasoning.

## The five questions

Use these five questions for every system in this course:

1. **Purpose:** What job does the system do? For whom?
2. **Boundary:** What is inside the system, and what is outside?
3. **Promise:** What does each part promise to the parts around it?
4. **Flow:** What data or material moves between parts?
5. **Failure and tradeoff:** What breaks first? What did you give up?

If you cannot answer all five, you have a sketch, not a design.

## Why I will ask "why"

Every design is a choice. A choice without a reason is a guess. You will make guesses. That is normal. But you must know which parts are guesses. You must write down what evidence would prove you wrong.

This is why every weekly artifact has a **six-question Why Memo**, and every day has a short **3-sentence daily memo**. The memo is not extra credit. It is the main work.

---

## Day 1 project: Map a system you used today

**Timebox:** 45 minutes.

### What to do

1. Pick one real task you did today. Examples: sent a message, ordered food, paid a bill, checked a grade, booked a ride, used a library catalog. Do not use the school lunch example from the lesson. Pick a system from your own day.
2. Draw the system on paper or in a simple drawing tool. Do not use AI to draw it.
3. Show 5 to 8 parts. Include at least one person or external actor.
4. Draw at least 2 boundaries. A boundary can be between a person and a service, between two services, or between a service and a data store.
5. Draw arrows for the main flows. Label each arrow with what moves and through which interface.
6. Mark one place where the system could fail. Write what the user would see.
7. Write the six-question Why Memo from `PORTFOLIO.md`. Keep it to one page. Use evidence from your map.

### Minimum acceptance criteria

- 5 to 8 parts, each with a short job label.
- At least 2 boundaries, clearly marked.
- At least 3 labeled flows.
- At least 1 failure point with a user-visible effect.
- The six-question Why Memo is complete.
- No unexplained arrows.
- No code required.

### Why Memo template (six questions)

Answer these in one page. Use the map as your evidence.

1. **Why this problem or system?** Who has the need? Why does it matter?
2. **Why this design and boundary?** What is inside, what is outside, and what promise does each interface make?
3. **Why not the simpler option?** What is the smallest design that could work? Why is your map more complex?
4. **What is the evidence?** What in your map or your own experience supports these choices?
5. **What would change your mind?** What result or observation would prove your map wrong?
6. **Who is harmed if it fails?** Name the person or group. What would they experience?

### Professor questions

Answer these in your reply, not in your head:

1. Why did you choose this system? Use a real reason, not "it was easy."
2. Why did you draw the boundary where you did? What did you leave outside, and why?
3. Which two parts share fate? What happens to one when the other fails?
4. Which interface is the most fragile? What promise does it make?
5. What is the simplest design that could meet the same need? Why is your map more complex?

### What earns a pass

- A stranger can understand your diagram without you explaining it.
- Every arrow has a label and a direction.
- The boundary is a real decision, not a random circle.
- The Why Memo names a constraint and a tradeoff.
- You answer "why" without hiding behind "best practice."

### What fails

- A diagram with boxes but no labels.
- "Phone -> Cloud -> Database" with no job, boundary, or failure.
- A Why Memo that says "I chose it because it is popular."
- An AI-generated diagram that you cannot explain.
- Skipping the questions.

### How to submit Day 1

Send me:

1. A photo or file of your diagram. If you cannot send an image, describe it in a numbered list of parts, boundaries, flows, and failures.
2. Your answers to the six Why Memo questions.
3. Your answers to the five professor questions.
4. One question you still cannot answer.

Then stop. Do not start Day 2.

---

# Day 2 — Protocols: Promises in Motion

## The one new idea

**A protocol is an agreed set of messages, rules, and order for two parties to communicate. If the rules are ambiguous, the system fails in ways that look like bad luck.**

Berkeley's CS 168 defines a protocol as a specification of the messages that communicating entities exchange, including their syntax and semantics. In plain words: who speaks, what they say, in what order, and what happens when something goes wrong.

A protocol is not a vibe. It is not "the app just figures it out." It is a contract.

## Why one message is not enough

Suppose you want to borrow a book from a neighbor.

One message: "Can I borrow your book?"

What could go wrong?

- The message is lost. You think they ignored you.
- The message arrives twice. They think you want two copies.
- They say yes, but you never receive the answer.
- You pick up the book, but they forget they lent it.
- Someone else borrows it first.

A protocol fixes these problems with roles, states, and replies. For example:

1. You: "Request to borrow ISBN 123."
2. Neighbor: "Available. Hold for 24 hours."
3. You: "I accept. I will pick up at 6 pm."
4. Neighbor: "Confirmed. Book is on hold."
5. You: "Picked up. Here is my receipt."
6. Neighbor: "Loan recorded. Due Friday."

Now add error paths:

- If no reply arrives in 24 hours, the hold expires.
- If the book is already borrowed, the neighbor says "unavailable."
- If the same request arrives twice with the same request ID, the neighbor treats it as one request.
- If the pickup does not happen, the hold expires and the book returns to the shelf.

That is a protocol. It has messages, states, and rules for failure.

## The parts of a protocol

- **Roles:** who sends and who receives.
- **Messages:** the exact content and meaning.
- **Order:** what must happen before what.
- **State:** what each side remembers between messages.
- **Failure rules:** timeout, retry, duplicate, rejection, cancellation.
- **Success rule:** what "done" means.

## Day 2 project: Paper protocol for a real handoff

**Timebox:** 45 minutes.

### What to do

1. Pick a small handoff. Examples: reserving a meeting room, returning a package, or asking a teammate for a file. Do not reuse the book-borrowing example from the lesson.
2. Write 2 roles.
3. Write 5 to 7 messages. For each message: sender, receiver, content, and what it means.
4. Write at least 3 states, such as "requested," "reserved," "confirmed," "cancelled."
5. Write 2 error paths: one lost or late reply, one duplicate request.
6. Write the success rule: what "done" means.
7. Add one failure pattern that the lesson example did not cover, such as cancellation after confirmation, partial fulfillment, or a timeout that changes state.
8. List 2 ambiguities that your protocol still does not solve.

No code. This is a paper design.

### Minimum acceptance criteria

- 2 roles.
- 5 to 7 messages.
- 3 states.
- 2 error paths.
- 2 unresolved ambiguities.
- A success rule.
- One new failure pattern that is not in the lesson example.

### Professor questions

1. Why does this protocol need more than one message?
2. What happens if message 3 is lost? Who waits? For how long?
3. How does the receiver know a duplicate request is a duplicate?
4. Which state is most dangerous to lose? Why?
5. What is one ambiguity you left in the protocol, and why?

### What earns a pass

A reader can role-play the protocol with you without asking what a message means. The error paths change the behavior, not just the wording.

---

# Day 3 — Names, Addresses, and Ports

## The one new idea

**A name tells you who you mean. An address tells the network where to go. A port tells the machine which program should receive the data. DNS is the phone book between names and addresses. Routing is the road map between networks.**

- **IP address:** a number that identifies a machine or network interface. Example: an IPv4 address like `93.184.216.34` or an IPv6 address like `2606:2800:220:1:248:1893:25c8:1946`.
- **Port:** a number that identifies a program on a machine. Well-known ports include 80 for HTTP and 443 for HTTPS.
- **DNS:** the Domain Name System. It translates a human name, such as `example.com`, into an IP address.
- **URL:** a name plus a path and a scheme. For example, `https://example.com/notes/42` uses the `https` scheme, the host `example.com`, and the path `/notes/42`.

The Internet is not the Web. Berkeley's CS 168 textbook makes this point clearly. The Internet moves data between hosts. The Web is one set of applications built on top of it. Email, games, and video calls also use the Internet.

## A simple path

When your browser opens a site:

1. It may check a cache for the IP address.
2. It asks DNS for the IP address of the name.
3. It opens a connection to that IP address on port 443 for HTTPS.
4. It sends an HTTP request.
5. The server sends an HTTP response.
6. The browser renders the result.

Each step can fail in a different way. That is why naming the steps matters.

## Day 3 project: Name-to-machine trace

**Timebox:** 45 to 60 minutes.

### What to do

1. Pick one public site that you do not own. Do not send any private data.
2. Use a DNS tool such as `nslookup` or `dig` to find the IP address for the name.
3. Use a GET request to inspect the HTTP response. Use `curl -i` and read the top of the response, or `curl -s -D - -o /dev/null <url>` to show only headers. You may also use your browser's developer tools. Do not use `curl -I` unless you note that it sends a HEAD request; HEAD can return a different status from GET.
4. Record:
   - The name you looked up.
   - The IP address or addresses returned.
   - The port and scheme used (80 for HTTP, 443 for HTTPS).
   - The HTTP status code.
   - At least 2 response headers that you can explain.
5. Draw a simple path: your machine -> DNS -> IP address and port -> server -> response.
6. Write 5 sentences explaining what DNS did, what the IP address did, what the port did, and what the server returned.

Do not send private data. Do not test a site you are not allowed to access. This is an observation, not an attack.

### Minimum acceptance criteria

- A terminal log or screenshot of the DNS result.
- A terminal log or screenshot of a GET HTTP response. If you used HEAD, say so and explain the difference.
- A table with name, IP, port, status, and 2 headers.
- A simple path drawing: your machine -> DNS -> IP address and port -> server -> response.
- A 5-sentence explanation.

### Professor questions

1. Why not use the IP address directly and skip DNS?
2. Which step fails if DNS is down? What would the user see?
3. What does the port number tell you that the IP address does not?
4. What does the HTTP status code tell you? What does it not tell you?
5. What is one thing your trace does not show? Why?

### What earns a pass

You can point to the exact line in your log that proves each claim. You do not say "the internet connects" without naming the step.

---

# Day 4 — Reliable Delivery Over an Unreliable Road

## The one new idea

**TCP creates a reliable, in-order stream of bytes on top of a network that can lose, delay, duplicate, and reorder packets. It uses sequence numbers, acknowledgments, retransmission, and a receive buffer. TCP does not give you message boundaries. It does not promise a deadline. It does not prove the application succeeded.**

Stanford CS 144 describes the core problem: datagrams can be lost, delayed, duplicated, or delivered out of order. TCP's job is to give the receiving application a complete, in-order byte stream with one copy of every byte. MIT 6.033's networking lecture covers the same themes: addressing, routing, transport, and reliability.

## The moving parts

Imagine a sender and a receiver. The sender breaks a file into numbered chunks. The number is the **sequence number**. The receiver sends back an **acknowledgment** (ACK). The ACK number means: "I have every byte before this number. I am waiting for this byte next." The receiver keeps a **receive buffer** for chunks that arrive early. The sender keeps a **retransmission timer**.

When a chunk arrives in order, the receiver can deliver it to the application. When a chunk arrives early, the receiver holds it in the buffer. When a chunk is missing, the receiver keeps asking for the missing bytes by repeating its ACK. When a timer expires, the sender sends the missing chunk again. If a duplicate arrives, the sequence number shows that the bytes are already held. The receiver discards the duplicate data and repeats the ACK.

That is the loop. The project asks you to draw it with a new set of events. Do not copy a sequence from memory. Derive each panel from the rules.

## What TCP does not promise

- It does not preserve message boundaries. If S writes 10 bytes and then 20 bytes, R may read 30 bytes in one call or 5 bytes in six calls. Your application must define framing.
- It does not promise a deadline. A packet can be retransmitted many times.
- It does not prove the application did what you wanted. The server can receive your request and still fail to save the data.
- It does not make the network reliable. It makes the stream look reliable to the application, at a cost in delay and memory.

UDP is different. It sends a datagram without TCP's connection, ordering, or retransmission. That is useful for some applications, such as live video, where a late frame is worse than a missing frame. But UDP does not give you reliability. You must build what you need, if you need it.

## Day 4 project: Reliability storyboard

**Timebox:** 45 minutes.

### What to do

The sender has four chunks: A = bytes 0-99, B = 100-199, C = 200-299, D = 300-399. The network has four problems. Use the facts below to derive an 8-panel storyboard. The facts are not in timeline order. After S learns that A arrived, S sends B, C, and D as a window. It does not wait for ACK 200 before sending C and D.

- C (bytes 200-299) is lost.
- A (bytes 0-99) is received, but ACK 100 is delayed in the network.
- D arrives at R before C is recovered. R buffers D and repeats ACK 200.
- A is retransmitted after a timeout and arrives at R as a duplicate.
- B (bytes 100-199) is received, but ACK 200 is delayed in the network.
- C is retransmitted. R now has C and the buffered D. R delivers C and D in order and sends ACK 400.
- The late ACK 100 and ACK 200 arrive at S after ACK 400.

### Steps

1. Order the facts into a timeline. Explain in one sentence why your first event must come first.
2. Draw 8 panels. Each panel shows Sender, Receiver, the network, and what is in the receiver's buffer.
3. Label every sequence number and ACK number.
4. Mark the lost packet, the delayed ACK, the duplicate packet, and the buffered out-of-order packet.
5. At each panel, write what R can deliver to the application and what S knows.
6. In the final panel, explain why the late ACKs do not cause data loss or duplicate delivery.
7. Below the storyboard, write 3 sentences: what TCP promises, what it does not promise, and one thing the application must still do.

No code.

### Minimum acceptance criteria

- 8 panels with Sender, Receiver, and network.
- Sequence numbers and ACK numbers.
- One lost packet, one delayed ACK, one duplicate packet, and one buffered out-of-order packet.
- Receiver buffer shown at least twice.
- A final explanation of why the late ACKs are harmless.
- 3 sentences on promises and limits.

**If the timebox ends first:** 6 panels that show A, B, C, the lost C, the buffered D, and the final in-order delivery. **Full pass:** all 8 panels and all four network problems. **Stretch:** add one more duplicate or delayed event and explain how the receiver handles it.

### Professor questions

1. Why does R repeat ACK 200 when D arrives before C?
2. What would happen if R delivered D to the application before C arrived?
3. How does R know the retransmitted A is a duplicate?
4. Why are the late ACK 100 and ACK 200 harmless after ACK 400?
5. Where does the application still need to do work, even with TCP?
6. What does UDP give you instead of TCP? Give one real use case where that is better.

### What earns a pass

Another student can follow the panels and explain why the receiver does not lose or reorder bytes. You correctly say that TCP does not preserve message boundaries.

---

# Day 5 — HTTP and Your First Server

## The one new idea

**HTTP is a request/response protocol. A client sends a request with a method, a path, headers, and maybe a body. A server sends a response with a status code, headers, and maybe a body. A server program listens on a port and waits for requests.**

HTTP is an application-layer protocol. It usually runs on top of TCP. HTTP/1.1 headers are text-based and easy to inspect. Bodies can be text or binary. Later versions use binary framing and more advanced features, but the basic idea is the same: a request and a response.

A **socket** is an endpoint for network communication. A server socket listens on an address and port. When a client connects, the server gets a connection it can read from and write to. The client and server speak HTTP over that connection.

## The shape of an HTTP response

A simple HTTP/1.1 response looks like this in structure:

```text
STATUS LINE
Header-Name: value
Header-Name: value

BODY
```

For example, a real response starts with `HTTP/1.1 200 OK`. Headers such as `Content-Type` and `Content-Length` tell the client what the body is and how many bytes to expect. A blank line separates headers from the body.

`Content-Length` matters. It tells the client how many bytes to read. If it is wrong, the client may hang, cut off the body, or read into the next response.

A `404 Not Found` response is also a valid HTTP response. It has a status line, headers, and a body. "Not found" is an answer, not a crash.

## Day 5 project: Tiny HTTP server v0

**Timebox:** 90 minutes.

### What to build

A small server in Python that:

- Uses only the Python standard library. No web frameworks.
- Uses raw sockets. Do not use `http.server` for this project. You will use it later.
- Binds to `127.0.0.1` on port `8000`. This is your own machine only.
- Accepts a connection, reads an HTTP request, and parses the request line: method, path, and HTTP version.
- Responds to `GET /` with:
  - Status `200 OK`
  - `Content-Type: text/html; charset=utf-8`
  - `Content-Length` with the correct byte count
  - A small valid HTML body
- Responds to any other path with:
  - Status `404 Not Found`
  - A small body
- Responds to any method other than `GET` with:
  - Status `405 Method Not Allowed`
  - `Allow: GET`
- Logs each request line to the terminal.
- Closes the connection after one request. Single-threaded is fine for v0.

You do not need CSS, JavaScript, forms, or a database today.

### Hints, not code

- Read the Python documentation for the `socket` module. Look for `socket`, `bind`, `listen`, `accept`, `recv`, `sendall`, and `close`.
- HTTP header lines end with `\r\n`. The headers end with an empty line: `\r\n\r\n`.
- The request line is the first line: `GET / HTTP/1.1`. Split it carefully.
- Encode text to bytes before sending. Measure the body's length in bytes, not characters.
- `curl` is a good test client. Use `curl -i` to see response headers.
- Start with the smallest thing: accept one connection, print the request, close. Then add the 200 response. Then add 404 and 405.

### Tests to run

Run your server in one terminal. In another terminal, run:

```bash
curl -i http://127.0.0.1:8000/
curl -i http://127.0.0.1:8000/missing
curl -i -X POST http://127.0.0.1:8000/
```

Also open `http://127.0.0.1:8000/` in a browser if you want. A blank page or an error from the browser is information. Read it.

### Minimum acceptance criteria

- Server starts from a command in your README.
- `GET /` returns a valid `200` response with a valid HTML body and correct `Content-Length`.
- Unknown path returns `404`.
- Non-GET method returns `405` with `Allow: GET`.
- Terminal logs the request line.
- No framework. No AI-written code.
- README explains how to run it, what works, 3 limitations, and 1 thing you do not understand.

### Professor questions

1. Why are we using raw sockets instead of a web framework? Use the purpose of the exercise, not "because you said so."
2. What does `Content-Length` do? What would happen if it were too small or too large?
3. What happens if the client connects and sends nothing? What does your server do?
4. What happens if two clients connect at the same time? What would you need to change?
5. What is the interface of your server? What does it promise, and what does it not promise?
6. What is one thing your server does not protect against?

### What earns a pass

- The response actually works in `curl` and a browser.
- `Content-Length` matches the body byte count.
- The request log shows the real request line.
- The README is honest about limits.
- You can explain your code line by line. If you cannot explain a line, remove it or learn it.

### What fails

- Using a framework and calling it "from scratch."
- Hard-coding a response without parsing the request path, so `/missing` also returns 200.
- Leaving out the blank line between headers and body.
- Sending text without converting it to bytes.
- Copying code you cannot explain.
- No tests, or only "it works on my machine."

---

## Week 1 artifact: Network Field Notebook

After Day 5, combine your work into one notebook. Use a Markdown file, a PDF, or a folder of images with a short summary.

It must include:

1. **Day 1:** system map, six-question Why Memo, and answers to the professor questions.
2. **Day 2:** paper protocol, states, error paths, and ambiguities.
3. **Day 3:** name-to-machine trace, table, and explanation.
4. **Day 4:** reliability storyboard and 3-sentence limit statement.
5. **Day 5:** server README, `curl` transcripts, and code link or folder.
6. **Daily memos:** one 3-sentence memo for each day, or one section with five entries.
7. **One-page summary:** What is a system? What is a protocol? How does a name become an HTTP response? What did you build? What surprised you?
8. **Self-assessment:** Score yourself with the rubric in `PORTFOLIO.md`. Name your weakest part and what you will fix.

**Why Memo for the notebook:** Write a one-page memo that answers the six questions in `PORTFOLIO.md`. Focus on why you chose your Day 1 system, why your server has its current boundaries, and what would make you change the design.

**Notebook gate:** You may start Week 2 when:

- All five days have evidence.
- The server passes the tests.
- The notebook has a one-page summary.
- You can explain every diagram and every line of code.
- The Why Memo answers all six questions.
- The AI use log is complete, even if it says "none."

Then we begin Week 2. You will turn the server from a toy into a service with data, tests, and a contract.
