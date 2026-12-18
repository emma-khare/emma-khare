# Week 2 — Code, Data, and State

**Goal:** Learn how a running program differs from code on disk, how to store data so it survives a restart, how a relational database enforces rules, why an index is a tradeoff, and how tests turn claims into evidence. Build the data layer of the Notes Service.

**Time:** 60 to 120 minutes per day. Five course days.

**Weekly artifact:** Data-backed Notes Service v0.

**Sources for this week:**

- [UC Berkeley CS 162: Operating Systems](https://www2.eecs.berkeley.edu/Courses/CS162) — processes, memory, file systems, resource allocation.
- [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) — virtualization, concurrency, and persistence. Read the introduction and the file-system chapters you need; the chapter PDFs are free on the site.
- [Harvard CS50P](https://cs50.harvard.edu/python/) — files, exceptions, and tests in Python.
- [MIT 6.031: Software Construction](https://web.mit.edu/6.031/www/sp21/) — testing and specifications.
- [UC Berkeley CS 186: Database Systems](https://www2.eecs.berkeley.edu/Courses/CS186) — data models, query languages, integrity, and transactions.
- [Designing Data-Intensive Applications](https://dataintensive.net/) — Chapter 1 for reliability and scalability, Chapter 2 for data models, and the indexing discussions in Chapter 3.

**Contract:** Read `SPINE-CONTRACT.md` before Day 7. It defines the fields, constraints, and final API. Today you build only the pieces your lesson names.

**Rule:** No AI-written code. Do not copy a finished solution. You may ask for an explanation or a hint after you show your attempt. Keep the AI use log.

---

# Day 6 — A Program Is Not a Process

## The one new idea

**A program is code sitting on disk. A process is a running copy of a program. The operating system gives each process memory, an identity, and a turn on the CPU. When the process dies, its memory is gone. Files remain.**

Think of a recipe and a cooking session. The recipe is the program. The cooking session is the process. Two cooks can follow the same recipe at the same time. They are two processes. They share the recipe, but they have separate counters, separate bowls, and separate messes.

The operating system, or OS, is the manager. It decides which process runs next, gives each process a slice of memory, and cleans up when a process exits. Berkeley CS 162 covers processes, memory, scheduling, and protection. You do not need the whole course today. You need the basic boundary: **the OS protects processes from each other, and the process loses its memory when it ends.**

Useful terms:

- **PID:** process ID. A number the OS uses to name a running process.
- **State:** whether the process is running, sleeping, or waiting.
- **Memory:** the process's workspace. It includes code, data, and the stack.
- **Kill:** ask the OS to stop a process. Unsaved memory is lost.

## Day 6 project: Process detective

**Timebox:** 45 minutes.

### What to do

1. Write a small Python script named `process_probe.py`. It should:
   - Print its own PID.
   - Print a start message.
   - Sleep for 30 seconds.
   - Print an end message.
2. Run it in one terminal.
3. In a second terminal, inspect it with your OS tool. On macOS or Linux, try `ps -p <PID> -o pid,stat,%cpu,%mem,command`. On Windows, use Task Manager or `tasklist`.
4. Record 5 things: PID, state, CPU, memory, and the command.
5. Wait 5 seconds. Inspect it again. Record whether the numbers changed.
6. Let it finish, or stop it with Ctrl+C. Run it again and record the new PID.
7. Write 3 sentences: what the program is, what the process is, and what the OS managed.

### Minimum pass

- The script runs and prints its PID.
- You record 3 process fields while it runs.
- You stop it and restart it. You note the new PID.

### Stretch

Run two copies at the same time. Compare their PIDs and memory. Explain why they do not share the same variables.

### Evidence

A process log table with time, PID, state, CPU, memory, and command. A 3-sentence explanation.

### Professor questions

1. What is the difference between the program file and the process?
2. What does the OS manage for the process? Name three things.
3. You stop the process. What is lost, and what remains?
4. A PID is not a permanent name. Why not?
5. Why should you care about processes when you design a server?

---

# Day 7 — Persistence: Files Outlive Processes

## The one new idea

**State is data the system must remember. A process's memory disappears when it ends. A file or database persists. But a write can fail halfway. Good persistence design chooses a simple format and a recovery rule.**

A **file** is a named block of data on disk. The OS lets a process open it, read it, write it, and close it. A **persistent** store keeps data after the process exits. Memory does not.

One simple format is **JSONL**: JSON Lines. Each line is one complete JSON object. A notes file might look like this:

```text
{"id": 1, "title": "Buy milk", "body": "", "created_at": "2026-12-15T09:00:00Z"}
{"id": 2, "title": "Call Sam", "body": "", "created_at": "2026-12-15T09:05:00Z"}
```

JSONL is easy to append. You add one line for one new note. But a crash during a write can leave a half-written line. That line is no longer valid JSON. Your reader must decide what to do. In this lab, the rule is:

- If a line is valid JSON with the required fields, use it.
- If a line is empty, skip it.
- If a line is invalid, skip it, warn on stderr, and continue.
- Never rewrite the whole file just to add one note. Appending one line is simpler and less risky for this lab.

This does not make the file fully crash-proof. It makes the failure visible and survivable. Real databases add write-ahead logs, checksums, and transactions. You will meet those later.

Useful terms:

- **JSON:** a text format for objects, lists, strings, numbers, booleans, and null.
- **JSONL:** one JSON value per line.
- **stderr:** the error output stream. It is separate from normal output, so warnings do not mix with data.
- **ISO-8601:** a standard date and time format, such as `2026-12-15T09:00:00Z`. The `Z` means UTC.

## Day 7 project: Notes CLI v0 with JSONL

**Timebox:** 60 to 90 minutes.

Build `labs/notes_jsonl.py` using only the Python standard library. This is a prototype. In Day 8, the real Notes Service moves to SQLite. Keep this lab as evidence.

### Required commands

- `python labs/notes_jsonl.py add "Title" "Body"`:
  - Trim the title. Reject an empty title or a title longer than 120 characters with a clear message and a nonzero exit code.
  - Assign the next integer id. Use the highest valid id in the file plus 1. If the file has no valid rows, start at 1.
  - Store `id`, `title`, `body`, and `created_at` as one JSON object on one new line.
  - Print the new id.
- `python labs/notes_jsonl.py list`:
  - Print `id | title` for each valid note, one per line.
  - If the file is missing or empty, print nothing and exit successfully.
- Wrong arguments or unknown commands:
  - Print a short usage message to stderr and exit nonzero.

### Minimum pass

- Add 2 notes.
- List them.
- Stop the program. Run `list` again. The notes are still there.
- The JSONL file has one valid JSON object per line.

### Stretch

- Add a broken line to a copy of the file. Run `list`. The program skips the bad line, prints a warning to stderr, and lists the valid notes.
- Delete the file. Run `list`. It handles the missing file cleanly.

### Evidence

A terminal transcript with add, list, restart, and list again. Three failure cases you thought about: partial line, empty title, missing file. For each, say what your code does.

### Professor questions

1. Why store one JSON object per line instead of one big JSON array?
2. What happens if the process is killed after writing half a line?
3. What happens if two copies of the CLI add a note at the same time? Which ids might collide?
4. What does "persistent" promise here, and what does it not promise?

---

# Day 8 — SQLite: Ask for Data, Do Not Walk It

## The one new idea

**A relational database stores data in tables with rows, columns, keys, and constraints. SQL lets you describe the data you want. The database enforces the rules. You no longer write loops to find and check every row.**

SQLite is a small relational database stored in one local file. Python includes a `sqlite3` module, so you can use it without installing a server. That makes it a good learning tool.

Useful terms:

- **Table:** a set of rows with named columns. `notes` is a table.
- **Primary key:** the column or columns that uniquely identify a row. `notes.id` is a primary key.
- **Foreign key:** a column that points to a row in another table. `note_tags.note_id` points to `notes.id`.
- **Constraint:** a rule the database enforces, such as "title must not be empty."
- **Join:** a query that combines rows from two tables using a key.
- **Declarative:** you say what you want, not every step to get it. SQL is declarative.
- **Foreign key enforcement:** SQLite can check foreign keys, but you must enable it on each connection. Do not skip this.

Read `SPINE-CONTRACT.md` for the fields and rules of `notes`, `tags`, and `note_tags`. Write the schema yourself. Do not copy a schema from a tutorial without checking it against the contract.

## Day 8 project: SQLite schema and five queries

**Timebox:** 60 to 90 minutes.

1. Create `notes.db` and the three core tables from `SPINE-CONTRACT.md`. Put the SQL in `schema.sql`.
2. Enable foreign key enforcement in your connection. Add the constraints from the contract: required fields, title length, body length, unique tag name, primary keys, and foreign keys.
3. Insert at least 3 notes and 3 tags. Link tags to notes with `note_tags`.
4. Write and run 5 queries in `queries.sql`:
   - All notes, newest first by `created_at`, then by `id` descending.
   - All notes that have the tag `work`. Use a join.
   - Count how many notes each tag has. Include tags with zero notes.
   - All notes with no tags.
   - A constraint test: try to insert a note with an empty title, and separately try to insert a duplicate tag name. Show that the database rejects both.
5. Save the query results in a text file or Markdown table.

### Minimum pass

- The three tables exist with primary keys, foreign keys, and at least 4 constraints.
- Insert 3 notes and link at least one tag.
- Queries 1, 2, and 3 return the expected rows.

### Stretch

- Complete queries 4 and 5.
- Delete a note and show that its `note_tags` rows are removed when foreign key enforcement is on.
- Move the `add` and `list` commands of the CLI to SQLite. Keep the JSONL lab in `labs/`.

### Evidence

`schema.sql`, `queries.sql`, and a results table. A 3-sentence explanation of one constraint the database enforced for you.

### Professor questions

1. Why are tags in a separate table instead of a comma-separated text field?
2. What does the foreign key protect? What breaks if you do not enable enforcement?
3. What does "declarative" mean in SQL?
4. Which of your five queries is most likely to be slow with 100,000 notes? Why do you think so?
5. Why keep the JSONL lab after you move to SQLite?

---

# Day 9 — Indexes: Pay Now or Pay Later

## The one new idea

**An index is a lookup structure that helps the database find rows without scanning the whole table. It speeds some reads. It costs space and makes writes slower. Measure before you add one.**

Think of a textbook. The glossary or index at the back helps you find a topic without reading every page. But someone had to build the index. If you add pages, you must update the index. A database index works the same way.

The query planner is the part of the database that chooses how to run a query. It may use your index, or it may decide a full table scan is cheaper. `EXPLAIN QUERY PLAN` shows the plan SQLite chose.

Useful terms:

- **Full table scan:** reading every row to find the ones you need.
- **Index on `created_at`:** a sorted lookup by creation time. It can help `ORDER BY created_at DESC LIMIT 20`.
- **Write cost:** each insert, update, or delete must also update the index.
- **Median:** the middle value when sorted. It is less affected by one extreme result than the average.

## Day 9 project: Index experiment

**Timebox:** 60 minutes.

1. With a copy of `notes.db`, insert 10,000 notes. Use a loop in a Python script. Vary `created_at` so the order is meaningful. Do not use AI to write the script.
2. Run this timing query at least 20 times, with no index on `created_at`:

   `SELECT id, title FROM notes ORDER BY created_at DESC LIMIT 20`

   Measure each run in seconds with `time.perf_counter()` or SQLite's timer. Record the median and the slowest run.
3. Add an index on `notes(created_at)`. Run the same 20 measurements. Record the median and the slowest run.
4. Run `EXPLAIN QUERY PLAN` before and after. Save both outputs.
5. Write a short table: condition, median time, slowest time, and plan summary.
6. Write 5 sentences: Did the index help? How much? What did it cost? Would you add it to the real Notes Service? Why?

Do not throw away the measurements. This is portfolio evidence.

### Minimum pass

- 10,000 rows inserted.
- At least 20 timing runs before and after the index.
- A table with median and slowest time for both cases.
- One sentence stating whether the index helped.

### Stretch

- Measure the insert time for 10,000 rows with and without the index. What is the write cost?
- Test a query that filters on `title` with and without an index on `title`. Which query shapes benefit?

### Evidence

The timing table, the two query plans, and the 5-sentence explanation.

### Professor questions

1. Did your measurement match your prediction? If not, why?
2. Why might an index make the whole system slower?
3. The query planner can ignore an index. Why would it do that?
4. If you could add only one index, which query would you optimize first? What evidence supports that choice?
5. Why is "we should index everything" a bad design rule?

---

# Day 10 — Tests: Executable Claims

## The one new idea

**A test is an executable claim about behavior. A good test checks one clear behavior, uses a known input, and states the expected result. Tests cover normal, edge, and failure cases. A test that fails after a change protects the contract.**

A test has three parts:

- **Arrange:** set up the data or objects.
- **Act:** run the behavior under test.
- **Assert:** check the result.

A **regression test** is a test that stays in the suite so a fixed bug cannot quietly return. A **unit test** checks a small part, such as one storage function. A **failure test** checks what happens when the input or environment is wrong.

MIT 6.031 teaches test-first programming: write the specification, then write tests that exercise it, then write the code. You have a specification in `SPINE-CONTRACT.md`. Use it.

## Day 10 project: Test harness for the storage layer

**Timebox:** 60 minutes.

Use Python's `unittest` from the standard library, or `pytest` if it is already installed. If you have to choose, choose `unittest`. Do not use AI to write the tests.

Write at least these tests against a temporary SQLite database file. Each test must start with a fresh temporary database and must not depend on your real `notes.db`.

1. **Normal insert:** adding a valid note returns a positive id, and reading that id returns the same title and body.
2. **Normal list:** listing notes after two inserts returns the newest note first.
3. **Empty state:** listing notes on an empty database returns an empty list.
4. **Failure:** adding a note with an empty title is rejected. The database still has no note.
5. **Failure:** reading an id that does not exist returns `None` or raises a clear "not found" error. Pick one behavior and test it.

Keep the tests fast and deterministic. Do not use the current time as an expected value. If a test depends on time, freeze or pass the time as an argument.

After the tests pass, break one line of your storage code on purpose. Run the suite. Confirm that at least one test fails for the right reason. Fix the code and run the suite again.

### Minimum pass

- 3 tests pass: one normal, one empty, one failure.
- You break one line and see a test fail.
- You restore the code and the tests pass again.

### Stretch

- Write all 5 tests.
- Add a test that checks that the tags for a note are returned in a stable order.
- Make the test suite runnable with one command and document it in the README.

### Evidence

Test output for the passing run. Test output for the deliberate failure. A 3-sentence bug note: what you broke, which test caught it, and why that matters.

### Professor questions

1. What is the difference between "I ran it and it worked" and "a test passed"?
2. Which test would catch a change that breaks the contract but still "looks fine"?
3. Why must each test use a fresh temporary database?
4. What is one behavior you did not test? Why did you leave it out?
5. A passing test is not proof that the program is correct. What is it proof of?

---

## Week 2 artifact: Data-backed Notes Service v0

Put the work in a folder named `notes-service/`.

```text
notes-service/
  labs/notes_jsonl.py
  schema.sql
  queries.sql
  notes.py               (the SQLite-backed add/list CLI)
  tests/test_notes.py
  index_experiment.py
  README.md
  WHY.md
  AI_USE_LOG.md
```

### Required contents

1. **SQLite-backed CLI:** `notes.py add "Title" "Body"` and `notes.py list` work against `notes.db`. It must survive restarts.
2. **Schema and queries:** `schema.sql` and `queries.sql` match `SPINE-CONTRACT.md`.
3. **Index experiment:** timing table, query plans, and a recommendation.
4. **Tests:** at least 3 tests passing, including one failure test. Include the deliberate failure evidence.
5. **README:** how to run the CLI and tests, what works, 3 limitations, and 1 thing you still do not understand.
6. **Why Memo (six questions):** use the template in `PORTFOLIO.md`. Focus on why SQLite, why the schema is shaped this way, and why you did or did not add an index.
7. **Daily memos:** one 3-sentence memo for each day, or a single section with five entries.

### Artifact gate

You may start Week 3 when:

- The SQLite CLI passes the restart test.
- At least 3 tests pass, and one deliberate failure was caught.
- The schema enforces the contract's main constraints.
- The index experiment has real measurements, not a guess.
- The README is honest about limits.
- The six-question Why Memo is complete.
- The AI use log is complete, even if it says "none."

Then we begin Week 3. You will turn this data layer into a service with specifications, interfaces, version history, and a review process.
