# Spine Project Contract: Notes Service

**This file is the single source of truth for the Notes Service you build across Weeks 2 to 9.** If a daily lesson and this contract disagree, this contract wins unless I announce a change. If you change it, record why in an ADR using the template in `PORTFOLIO.md`.

No finished SQL or Python is in this file. It is a specification: fields, rules, operations, and error behavior. You write the code.

---

## Version map

| Stage | Day | What changes |
|---|---:|---|
| JSONL lab | 7 | A throwaway CLI stores notes in one JSON object per line. Keep it in `labs/`. |
| SQLite v0 | 8 | The real data store uses SQLite with notes, tags, and note_tags. |
| Index lab | 9 | Add and measure an index. Keep the measurement. |
| Tests | 10 | Tests cover storage behavior. |
| Storage interface | 12 | Separate the interface from the SQLite implementation. |
| HTTP API v1 | 18 | Four operations over HTTP using JSON. |
| Cache | 22 | Cache `GET /notes/{id}`. Show a stale read and fix the rule. |
| Idempotency | 33 | `POST /notes` accepts `Idempotency-Key`. |
| API key | 37 | Writes require `Authorization: Bearer <key>`. Reads stay local-public. |
| Parameterized queries | 39 | Fix the deliberate injection lab. All queries use parameters. |

---

## Data model

### `notes`

| Field | Type | Rule |
|---|---|---|
| `id` | integer | Primary key. Assigned by the database. Never reused after delete. |
| `title` | text | Required. After trimming, 1 to 120 characters. |
| `body` | text | Required. May be empty. Maximum 10,000 characters. |
| `created_at` | text | Required. UTC ISO-8601, for example `2026-12-15T14:03:00Z`. |
| `updated_at` | text | Required. UTC ISO-8601. Equal to `created_at` on insert. |

### `tags`

| Field | Type | Rule |
|---|---|---|
| `id` | integer | Primary key. Assigned by the database. |
| `name` | text | Required. After trimming, 1 to 30 characters. Must be unique, case-sensitive. |

### `note_tags`

| Field | Type | Rule |
|---|---|---|
| `note_id` | integer | Required. References `notes.id`. Delete the link if the note is deleted. |
| `tag_id` | integer | Required. References `tags.id`. Delete the link if the tag is deleted. |

The pair `(note_id, tag_id)` is the primary key. A note can have the same tag only once.

Enable foreign key enforcement on every database connection. Without that, the database may accept orphan rows.

### `idempotency_keys` (from Day 33)

| Field | Type | Rule |
|---|---|---|
| `key` | text | Primary key. 1 to 128 characters. Supplied by the client. |
| `request_hash` | text | Required. Hash of the canonical request body. |
| `note_id` | integer | Required. References `notes.id`. |
| `created_at` | text | Required. UTC ISO-8601. |

### `api_keys` (from Day 37)

| Field | Type | Rule |
|---|---|---|
| `key_hash` | text | Primary key. Store a hash, never the raw key. |
| `label` | text | Required. A human label such as `local-dev`. |
| `created_at` | text | Required. UTC ISO-8601. |

This is a teaching control for a local demo. It is not a production account system.

---

## JSON shapes

A **note** object looks like this:

```json
{
  "id": 1,
  "title": "First note",
  "body": "Hello",
  "tags": ["work"],
  "created_at": "2026-12-15T14:03:00Z",
  "updated_at": "2026-12-15T14:03:00Z"
}
```

An **error** object looks like this:

```json
{"error": "title must be 1 to 120 characters after trimming"}
```

All responses use UTF-8 JSON and `Content-Type: application/json; charset=utf-8`. Do not return stack traces in the response body. Log them on the server.

---

## HTTP API v1 (from Day 18)

Base URL: `http://127.0.0.1:8000`. This is local only. Do not expose it to the public internet.

| Operation | Request | Success | Errors |
|---|---|---|---|
| List notes | `GET /notes` | `200` with `{"notes": [note, ...]}`. Newest first by `created_at`, then by `id` descending. Optional `?tag=work` returns notes with that exact tag. | `400` if `tag` is longer than 30 characters. |
| Create note | `POST /notes` | `201` with the created note and `Location: /notes/{id}`. | `400` for invalid JSON, missing title, or invalid fields. `409` for idempotency-key conflict after Day 33. `401` for missing or wrong key after Day 37. |
| Read note | `GET /notes/{id}` | `200` with the note. | `400` if `id` is not a positive integer. `404` if missing. |
| Replace note | `PUT /notes/{id}` | `200` with the updated note. Replaces `title`, `body`, and `tags`. Updates `updated_at`. Does not change `created_at` or `id`. | `400` for invalid JSON or invalid fields. `404` if missing. `401` after Day 37. |

**Create request shape:**

```json
{"title": "First note", "body": "Hello", "tags": ["work"]}
```

`body` defaults to an empty string if omitted. `tags` defaults to an empty list if omitted. Tags are trimmed, duplicates are removed, and each tag must be 1 to 30 characters. More than 10 tags is a `400`.

**Replace request shape:** same as create. All three fields must be present in the JSON body, but `body` may be empty and `tags` may be empty.

**List ordering:** newest first. If two notes share the same `created_at`, the higher `id` comes first.

**Not found:** unknown paths return `404` with the error JSON shape. Wrong methods return `405` with `Allow: GET, POST` for `/notes`, or `Allow: GET, PUT` for `/notes/{id}`. Do not return `200` for an unknown path.

**Stretch only:** `DELETE /notes/{id}` returns `204` with no body, or `404`. It is not required for the core four operations.

---

## Idempotency rules (from Day 33)

For `POST /notes`, the client sends `Idempotency-Key: <key>`.

- First time a key is seen with a request body: create the note, store the key, request hash, and note id. Return `201` with the note.
- Same key and same canonical request body again: replay the original `201` response body. Do not create a second note.
- Same key and a different request body: return `409` with an error. Do not create or change a note.
- A missing or invalid key after Day 33: return `400`.
- Define **canonical request body** yourself and write it down. Example: sort keys, strip whitespace around title and tags, and preserve body text. A stable JSON encoding is enough for this course. Record the rule in your README.

The goal is not to memorize HTTP. The goal is to prevent duplicate work when a client retries.

---

## Authentication rules (from Day 37)

- `GET /notes` and `GET /notes/{id}` remain public on `127.0.0.1`.
- `POST /notes` and `PUT /notes/{id}` require `Authorization: Bearer <api-key>`.
- Missing or wrong key returns `401` with `WWW-Authenticate: Bearer`.
- Store only a hash of each key. Never log the raw key. Never commit a key to Git.
- This is a local learning control. It is not a production login system. Do not call it "secure user authentication."

---

## Out of scope for the core

- User accounts, passwords, email, and password reset.
- Public internet deployment and HTTPS termination. TLS is studied in Week 4 and applied only if you later choose to deploy.
- Multi-region replication or real distributed consensus. Week 6 uses simulations and designs.
- Mobile apps and rich browser clients. `curl` is enough.
- File attachments, full-text search, and sharing links. You may add one as a stretch, but write an ADR first.

---

## How to use this contract

1. Read the whole contract once before Day 7. Do not try to remember every field.
2. Each day, read only the sections your lesson points to.
3. If you want to change a field or an operation, write an ADR first. State the context, options, decision, consequences, and revisit trigger.
4. Keep the contract and code in sync. A README that disagrees with the API is a bug.
