# Online Store Inventory System — REST API (SWE Lab Mid-Exam)

> **Course:** CSE 3422 — Software Engineering Lab (Department of CSE, United International University)  
> **Assessment:** Mid-Exam (Set A) · **Time:** 90 minutes · **Full Marks:** 20  
> **Submission ID:** `0112410540` · **Date:** December 19, 2026

This folder archives my exact, unmodified Mid-Exam solution for building, securing, version-controlling, and testing a **Product Inventory REST API** using Python's standard library (`http.server`, `json`, `urllib.parse`), JSON-file persistence, API-key authentication, Postman, and Git.

---

## Preservation Notice

All original exam artifacts are preserved **byte-for-byte with zero edits**:

| File | Description | Status |
| :--- | :--- | :--- |
| [SE-MID-SET-A.pdf](./SE-MID-SET-A.pdf) | Official Mid-Exam question paper (Set A) | Exact unmodified copy |
| [app.py](./app.py) | Product Inventory REST API server (Python stdlib, zero external dependencies) | Exact unmodified copy |
| [db.json](./db.json) | File-based JSON datastore containing the product inventory after exam testing | Exact unmodified copy |
| [Git.txt](./Git.txt) | Log of Git commands recorded during the exam | Exact unmodified copy |
| [dot-git-backup.zip](./dot-git-backup.zip) | Complete archive of the original `.git/` directory (36 files: objects, refs, logs, hooks, HEAD, index) | Exact unmodified archive |
| [README.md](./README.md) | This documentation summarizing the task, implementation, testing, Git workflow, and learnings | Added post-exam |

> **Why is `.git/` stored as `dot-git-backup.zip`?**  
> Git does not allow committing the contents of a nested `.git/` directory inside another Git repository—it treats it as an embedded repository pointer (gitlink) and omits all internal files when pushed to GitHub. Packaging `.git/` into `dot-git-backup.zip` keeps the entire exam repository history intact and downloadable.
>
> To restore the original nested Git repository locally in a copy of this folder:
>
> ```powershell
> # PowerShell (run inside a separate copy of this folder, not directly inside the parent repo)
> Expand-Archive -Path .\dot-git-backup.zip -DestinationPath . -Force
> git status
> git log --all --graph --decorate --stat
> ```
>
> ```bash
> # Bash / macOS / Linux
> unzip dot-git-backup.zip
> git status
> git log --all --graph --decorate --stat
> ```

---

## Exam Task Summary

Source: [SE-MID-SET-A.pdf](./SE-MID-SET-A.pdf)

You are acting as a backend developer for an **Online Store Inventory System** and must deliver a REST API to manage products and stock information.

### Part A — Git Workflow
1. Create a Git repository named `product-inventory-api`.
2. Create a branch named `feature/product-crud` from the `main` branch.
3. Switch to the `feature/product-crud` branch.
4. Implement the API on this branch.
5. Make at least **2 meaningful commits** during development.
6. Merge `feature/product-crud` back into `main`.

### Part B — CRUD API
- Required product fields: `id`, `name`, `category`, `price`, `stock`.
- Required operations (all endpoints protected with authentication):
  1. **Create a New Product** — `POST /api/products/`
  2. **Retrieve All Products** — `GET /api/products/`
  3. **Update a Product** — `PUT` / `PATCH /api/products/<id>/`
- Storage options: in-memory list/dict, JSON file, file-based storage, or any simple database.
- General requirements: accept and return JSON, implement full CRUD, handle missing products gracefully, return proper HTTP status codes, enforce authentication on all endpoints, and verify all endpoints in Postman (or an equivalent API testing tool).
- Submission: include the complete repository (with `.git` directory) and a `.txt` file listing all Git commands, zipped as `<StudentID>-<SET>.zip` and uploaded to ELMS.

---

## How I Built It

### Architecture & Request Flow

Rather than relying on external frameworks (e.g., Flask or Django), the API uses only Python's built-in standard library (`http.server.BaseHTTPRequestHandler`, `HTTPServer`, `json`, `urllib.parse`) and persists records to [db.json](./db.json).

```mermaid
flowchart LR
    Client["Postman / HTTP Client"] --> Server["SimpleAPI (127.0.0.1:5000)"]
    Server --> Route{"Path == /api/products/?"}
    Route -- No --> E404["404 Route not found"]
    Route -- Yes --> Auth{"X-API-Key == abc123xyz?"}
    Auth -- No --> E401["401 Unauthorized"]
    Auth -- Yes --> Handler["do_POST / do_GET / do_PUT / do_PATCH / do_DELETE"]
    Handler --> Validate["Validate id query param & JSON body"]
    Validate -- Invalid --> E400["400 Bad Request"]
    Validate -- Valid --> DB[("db.json")]
    DB --> Resp["200 / 201 / 404 / 409 JSON Response"]
```

### Key Implementation Components ([app.py](./app.py))

- **Persistence Helpers**
  - `load_database()` reads and parses `db.json`.
  - `save_database(data)` writes formatted JSON (`indent=4`) back to `db.json`.
- **Reusable Request/Response Helpers**
  - `check_api_key()` verifies the `X-API-Key` HTTP header against `API_KEY` (`abc123xyz`, used strictly as a local exam credential).
  - `send_json(status, data)` serializes Python dicts to UTF-8 JSON with `Content-Type: application/json` and accurate `Content-Length`.
  - `send_error_json(status, message)` standardizes all errors as `{"success": false, "error": "<message>"}`.
  - `read_json_body()` reads `Content-Length` bytes and safely handles missing or malformed JSON (`ValueError`, `json.JSONDecodeError`).
  - `get_id_param(params)` parses the `id` query parameter and ensures numeric input via `.isdigit()`.
- **Shared Update Logic**
  - `do_PUT()` calls `update_product(partial=False)` — requires every mutable field (`name`, `category`, `price`, `stocks`).
  - `do_PATCH()` calls `update_product(partial=True)` — updates only the fields provided in the request body.
  - Both protect `id` from modification.
- **Extra CRUD Coverage Beyond the Minimum Numbered Spec**
  - `GET /api/products/?id=<id>` to retrieve a single product by ID.
  - `DELETE /api/products/?id=<id>` to remove a product by ID, completing full Create/Read/Update/Delete coverage.

### Current Data Snapshot ([db.json](./db.json))

```json
{
    "products": [
        {
            "id": 1,
            "name": "Noodles",
            "category": "Food",
            "price": 800,
            "stocks": 3.75
        },
        {
            "id": 2,
            "name": "Cake",
            "category": "Food",
            "price": 650,
            "stocks": 1.75
        },
        {
            "id": 3,
            "name": "Noodles Korean",
            "category": "Food",
            "price": 2000,
            "stocks": 34.75
        }
    ]
}
```

---

## API Reference

**Base URL:** `http://127.0.0.1:5000`  
**Required Header on All Endpoints:** `X-API-Key: abc123xyz`  
**Content Type (for requests with a body):** `Content-Type: application/json`  
**Exact Route Path:** `/api/products/` (note the trailing slash)  
**Product Schema Fields:** `id`, `name`, `category`, `price`, `stocks`

| Operation | Method | Endpoint | Success Status | Possible Error Statuses |
| :--- | :---: | :--- | :---: | :--- |
| Create a product | `POST` | `/api/products/` | `201 Created` | `400`, `401`, `404`, `409` |
| List all products | `GET` | `/api/products/` | `200 OK` | `401`, `404` |
| Get single product | `GET` | `/api/products/?id=<id>` | `200 OK` | `400`, `401`, `404` |
| Full update | `PUT` | `/api/products/?id=<id>` | `200 OK` | `400`, `401`, `404` |
| Partial update | `PATCH` | `/api/products/?id=<id>` | `200 OK` | `400`, `401`, `404` |
| Delete a product | `DELETE` | `/api/products/?id=<id>` | `200 OK` | `400`, `401`, `404` |

### HTTP Status Codes Used

| Status | Meaning in This API | Example Response Body |
| :---: | :--- | :--- |
| `200` | Request succeeded (`GET`, `PUT`, `PATCH`, `DELETE`) | `{"success": true, "data": ...}` or `{"success": true, "message": "product deleted successfully"}` |
| `201` | New product created (`POST`) | `{"success": true, "data": { ... }}` |
| `400` | Invalid JSON, missing required fields, missing `id`, or non-numeric `id` | `{"success": false, "error": "Missing fields: price, stocks"}` |
| `401` | Missing or incorrect `X-API-Key` header | `{"success": false, "error": "Unauthorized"}` |
| `404` | Unknown route path or product `id` not found | `{"success": false, "error": "Product not found"}` |
| `409` | Duplicate `id` on product creation (`POST`) | `{"success": false, "error": "Product with this id already exists"}` |

> **Note:** Route matching (`404 Route not found`) is evaluated before authentication (`401 Unauthorized`) in each handler.

---

## Running & Testing with Postman

### 1. Start the Local Server

Run from this directory (or copy `app.py` and `db.json` to a scratch folder if you want to keep the archived `db.json` unchanged):

```bash
python app.py
```

Expected output:

```text
Server running on http://127.0.0.1:5000
```

### 2. Configure Postman Headers

For every authenticated request, open the **Headers** tab and add:

| Key | Value |
| :--- | :--- |
| `X-API-Key` | `abc123xyz` |
| `Content-Type` | `application/json` *(for `POST`, `PUT`, and `PATCH`)* |

### 3. Positive CRUD Test Cases

1. **POST — Create a New Product**
   - URL: `http://127.0.0.1:5000/api/products/`
   - Body (`raw` → `JSON`):
     ```json
     {
       "id": 4,
       "name": "Green Tea",
       "category": "Beverage",
       "price": 320,
       "stocks": 12.5
     }
     ```
   - Expected: `201 Created` returning `{"success": true, "data": { ... }}`.

2. **GET — Retrieve All Products**
   - URL: `http://127.0.0.1:5000/api/products/`
   - Expected: `200 OK` with the full `products` array inside `data`.

3. **GET — Retrieve a Single Product**
   - URL: `http://127.0.0.1:5000/api/products/?id=3`
   - Expected: `200 OK` returning product `3` (`"Noodles Korean"`).

4. **PUT — Full Product Update** *(all fields except `id` required)*
   - URL: `http://127.0.0.1:5000/api/products/?id=3`
   - Body (`raw` → `JSON`):
     ```json
     {
       "name": "Noodles Korean",
       "category": "Food",
       "price": 2000,
       "stocks": 34.75
     }
     ```
   - Expected: `200 OK` with the updated product object.

5. **PATCH — Partial Product Update** *(only changed fields required)*
   - URL: `http://127.0.0.1:5000/api/products/?id=3`
   - Body (`raw` → `JSON`):
     ```json
     {
       "name": "Noodles Korean"
     }
     ```
   - Expected: `200 OK` with only `name` updated and all other fields preserved.

6. **DELETE — Remove a Product**
   - URL: `http://127.0.0.1:5000/api/products/?id=4`
   - Expected: `200 OK` returning `{"success": true, "message": "product deleted successfully"}`.

### 4. Negative & Validation Test Cases

| Scenario | Request | Expected Status & Error |
| :--- | :--- | :--- |
| Missing or wrong API key | `GET /api/products/` (no `X-API-Key`) | `401` — `Unauthorized` |
| Unknown route / missing trailing slash | `GET /api/products` | `404` — `Route not found` |
| Duplicate product ID | `POST /api/products/` with `"id": 1` | `409` — `Product with this id already exists` |
| Missing fields on `POST` or `PUT` | `PUT /api/products/?id=1` with `{"price": 900}` | `400` — `Missing fields: name, category, stocks` |
| Non-numeric ID | `GET /api/products/?id=abc` | `400` — `id must be a number` |
| Missing `id` on update/delete | `PATCH /api/products/` | `400` — `id query parameter is required` |
| Malformed JSON body | `POST /api/products/` with `{bad json` | `400` — `Valid JSON body required` |
| Non-existent product ID | `DELETE /api/products/?id=999` | `404` — `Product not found` |

---

## Git Workflow Maintained

### Commands Recorded in [Git.txt](./Git.txt)

```bash
mkdir product-inventory-api
git init
git add .
git commit -m "Initial project setup"
git push origin master
git switch -c feature/product-crud
git switch feature/product-crud
git add .
git commit -m "Added git commands as txt file"
git add .
git commit -m "Added api and database file"
git switch master
git merge "feature/product-crud"
```

### Actual History Preserved in `dot-git-backup.zip`

Inspecting the archived `.git/` repository shows two recorded commits:

```text
* 0485421 (HEAD -> master)         Sat Dec 19 12:59:15 2026 +0600  Edited Put Patch operations
|   Git.txt (+8/-2), app.py (migrated /info/ & students -> /api/products/ & products), db.json (+24/-5)
|
* 1740868 (feature/product-crud)   Sat Dec 19 11:51:28 2026 +0600  Initial project setup
    Git.txt (+7), app.py (+195), db.json (+11)
```

Uncommitted working-tree state captured right at submission time:
- `db.json` — product `id: 3` updated from `"Noodles5"` to `"Noodles Korean"` during live API update testing.
- `Git.txt` — two `git add .` lines appended.
- `SE-MID-SET-A.pdf` — untracked copy of the exam question paper.

---

## What I Learned & Post-Exam Self-Review

### Core Takeaways
1. **Building REST APIs from first principles** — Writing CRUD handlers directly on `BaseHTTPRequestHandler` made HTTP mechanics transparent: URL parsing (`urlparse` / `parse_qs`), reading raw bytes via `Content-Length`, setting `Content-Type` and `Content-Length` headers, and serializing JSON responses cleanly.
2. **Enforcing HTTP semantics & status codes** — Using distinct, accurate status codes (`200`, `201`, `400`, `401`, `404`, `409`) and separating full replacement (`PUT`) from partial updates (`PATCH`) with a single shared `update_product(partial=...)` helper kept the API predictable and DRY.
3. **API authentication & defensive validation** — Protecting endpoints with an `X-API-Key` check and validating malformed JSON, missing fields, non-numeric IDs, duplicate IDs, and missing records prevented silent crashes.
4. **Structured Postman testing** — Verifying both happy paths and failure cases (missing key, duplicate ID, wrong route, bad JSON, missing fields, non-existent ID) caught issues immediately and produced observable state changes in `db.json`.
5. **Real-world Git discipline** — Practicing `git init`, branching (`git switch -c feature/product-crud`), commits, and merging clarified the difference between intended workflow commands and what actually lands in the commit graph (`git log --all --graph`).

### Honest Gaps Spotted Against the Exam Spec (Future Improvements)
Since the original exam files are intentionally frozen as submitted, these points are documented here as lessons for future projects:

| Area | Exam Spec | Submitted Code | Production Improvement |
| :--- | :--- | :--- | :--- |
| Field name | `stock` (singular) | `stocks` (plural) in `app.py` and `db.json` | Double-check exact schema names before implementing & testing |
| Resource URL style | `/api/products/<id>/` (path parameter) | `/api/products/?id=<id>` (query parameter) | Parse path segments (e.g., `/api/products/(\d+)/`) for RESTful resource URIs |
| Branch name | `main` | `master` (Git default branch) | Run `git branch -M main` immediately after `git init` |
| Commit placement | Commits on `feature/product-crud`, then merged into `main` | Commit `0485421` was created directly on `master`; `feature/product-crud` stayed at `1740868` | Check `git branch` before committing and commit all feature work before merging |
| Clean working tree | All updates committed and tracked | Final `db.json` & `Git.txt` edits remained uncommitted after testing | Run `git status` and commit final tested state before zipping |
| Secret management | Authentication mechanism required | `API_KEY` hardcoded directly in `app.py` | Load secrets from environment variables (e.g., `os.environ.get("API_KEY")`) and use constant-time comparison (`hmac.compare_digest`) |
| Numeric type validation | Valid product data | `id` uniqueness/type in `POST` JSON and numeric bounds on `price`/`stocks` are not strictly type-checked | Validate types (`int`/`float`) and reject negative `price`/`stocks` |
