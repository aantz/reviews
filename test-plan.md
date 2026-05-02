# Test Plan — SWT Todo List App

## 1. Document info
- Project: SWT Todo List Application
- Version: 1.0
- Date: 2025-12-16
- Author: Luca
- Test environment: Local Docker Compose (production-like), plus CI via GitHub Actions

## 2. Purpose and goals
This test plan describes how the SWT Todo List web application will be tested for the course project. The primary goal is to provide confidence that the core user-facing features work reliably (authentication, todo list and item management, sharing), and that the most important backend API endpoints behave correctly.

Secondary goals:
- Identify and document severe functional/usability issues through manual testing.
- Build a maintainable automated test suite (E2E + API) that can run in CI/CD.
- Provide a practical testing schedule and clearly define what is in scope vs out of scope.

## 3. System under test (SUT) overview
The application consists of:
- Frontend web UI (browser-based)
- Backend REST API (FastAPI)
- PostgreSQL database + migration service

Key features:
- User authentication (register, login, logout)
- CRUD todo lists
- CRUD todo items in a list
- Clone todo lists
- Share todo lists with other users
- Live updates (websockets) for shared lists

## 4. Testing approach and strategy

### 4.1 Test levels and types
1) **Manual exploratory testing (UI)**
   - Goal: find functional/usability issues that automated tests might miss.
   - Outcome: at least three reproducible bug reports for merits.

2) **Automated End-to-End tests (UI)**
   - Goal: verify key user stories through browser automation.
   - Approach: mostly “happy path”, plus at least one negative/alternative path where applicable.
   - Coverage target (merits): all listed user stories.

3) **Automated API tests**
   - Goal: validate backend endpoints independently of the UI.
   - Coverage target (merits): at least 7 endpoints.
   - Include both positive and negative cases (e.g., unauthorized access, invalid inputs).

4) **Non-functional automated tests (for merits via CI)**
   - At least one of:
     - Dependency vulnerability scanning (e.g., pip-audit / npm audit)
     - Static analysis (e.g., bandit for backend)
     - Light performance smoke check (e.g., k6 against a small set of endpoints)

### 4.2 Tooling decisions
- **E2E framework**: Playwright (TypeScript)
  - Reason: stable browser automation, good CI support, strong locator API (role/label/text).
- **API test framework**: Pytest + HTTPX (Python)
  - Reason: aligns well with FastAPI backend, concise tests, easy CI.
- **CI**: GitHub Actions
  - Runs smoke E2E on each push, full E2E nightly, API tests on push, plus one non-functional step.

### 4.3 Test data strategy
- Prefer creating dedicated test users during test setup (unique usernames per run).
- Keep tests independent:
  - Each E2E test should create its own data (list/item) or use fixtures that reset state.
- Cleanup:
  - Either delete created entities via UI/API after tests, or reset DB between suites.
- Sharing tests require at least two users (owner + recipient).

### 4.4 Environment and configuration
- Run application via Docker Compose.
- Verify backend API docs available at `http://localhost:4322/docs` (or the port defined by the project).
- Verify frontend available at `http://localhost` (or the port defined by the compose file).
- Use a clean environment for reproducing bugs:
  - `docker compose down --remove-orphans -v` when needed to reset state.

## 5. In scope

### 5.1 Manual testing (UI)
- Authentication flows: registration, login, logout.
- Todo list lifecycle: create, view, rename/edit description, delete.
- Todo item lifecycle: create, view, edit description, delete.
- Sharing: share a list with another user, verify recipient can access.
- Clone: clone a todo list, verify items are copied.
- Live updates: basic verification with two sessions (owner + recipient) that updates appear (at least one scenario).

### 5.2 Automated E2E tests (UI) — user stories coverage (merits target: all)
Happy path:
- Register a new user
- Login
- Logout
- Create and delete todo lists
- Modify todo list name and description
- Create and delete todo items
- Edit a todo item description
- Share todo list with another user
- View a shared todo list as the recipient (including items)

Alternative/negative paths (at least one where applicable):
- Login with wrong password -> error message shown and user not logged in
- Attempt to access a protected page without login -> redirected to login (if applicable)
- Prevent creating an empty list/title or empty item description (if validations exist)

### 5.3 Automated API tests (merits target: >= 7 endpoints)
Candidate endpoints (final selection based on backend controllers and `/docs`):
- Register user
- Login / obtain token (if token-based)
- Get current user / session validation (if exists)
- Create todo list
- Update todo list
- Delete todo list
- Share todo list / invite user
- Create todo item
- Update todo item
- Delete todo item
At least seven will be implemented, including authorization checks (401/403) and invalid input cases (400/422) where applicable.

### 5.4 CI/CD scope
- Workflow 1: E2E smoke tests on every push to main.
- Workflow 2: Full E2E suite scheduled nightly.
- Workflow 3: API tests on every push to main.
- Non-functional step included in at least one workflow (e.g., vulnerability scan).

## 6. Out of scope (and what production-grade testing would include)

### 6.1 Out of scope for this course project
- Cross-browser matrix beyond one primary browser engine (e.g., only Chromium in CI).
- Mobile device testing and responsive layout verification.
- Full accessibility audit (WCAG) beyond basic manual checks.
- Deep security testing (penetration testing, SAST/DAST beyond a simple scan step).
- Large-scale performance/load testing with realistic concurrency.
- Disaster recovery, backups, multi-region deployment concerns.
- Long-term reliability testing for websocket connections.

### 6.2 What production-grade testing should include
- Broader browser/device coverage (Chromium, Firefox, WebKit; mobile).
- Comprehensive accessibility testing (manual + automated, keyboard navigation, screen reader).
- Security testing plan (threat modeling, auth/session hardening checks, DAST).
- Performance SLAs and load tests (including DB capacity + websocket scalability).
- Observability tests: logging, metrics, alerting, error budgets.

### 6.3 Ideas to improve E2E/API tests (merits requirement)
- **Stable selectors**: add `data-testid` attributes for key UI elements (especially icon-only buttons).
- **Accessibility labels**: ensure icon buttons have accessible names (e.g., `label="Delete item"`), improving both UX and test reliability.
- **Better test isolation**: use deterministic DB reset per suite (test database container) or seeded fixtures.
- **Reduce flakiness**: explicit waiting strategy for websocket-driven UI updates (assertions with timeouts, avoid arbitrary sleeps).
- **Test structure**: adopt Page Object Model or component helpers to reduce duplication.
- **Parallelization**: split smoke vs full suite, run smoke fast on push, run heavy tests nightly.
- **API contract coverage**: add schema validation (OpenAPI-based) to ensure responses match contract.

## 7. Risks and mitigations
- Risk: E2E tests become flaky due to async UI updates/websockets.
  - Mitigation: use Playwright auto-waits and event-based assertions; keep websocket checks minimal in smoke.
- Risk: Non-deterministic UI selectors (icon-only buttons without labels).
  - Mitigation: prefer role/label locators; if needed propose small app changes (data-testid/labels) and document them.
- Risk: State leakage between tests due to shared DB.
  - Mitigation: create unique users per run and cleanup; reset DB for full suite.

## 8. Entry and exit criteria
Entry:
- Application runs locally via Docker Compose without errors.
- Tester can register and login manually.

Exit (course project scope):
- Test plan completed.
- At least three meaningful bug reports documented (for merits).
- Automated E2E suite covers all user stories with at least one negative/alternative path.
- Automated API tests cover at least seven endpoints with both positive/negative cases.
- CI workflows run successfully and instructions are included.

## 9. Schedule (time-boxed)
Day 1:
- Launch app, exploratory testing round 1, note candidate bugs, verify reproducibility on clean instance.

Day 2:
- Write bug reports (at least 3), and draft E2E test cases mapped to user stories.

Day 3:
- Implement Playwright E2E smoke suite (login/register + basic list/item flows).
- Add README for E2E setup and execution.

Day 4:
- Implement remaining E2E flows (sharing, clone, shared list view, logout).
- Add at least one negative path and stabilize selectors.

Day 5:
- Implement API tests for >= 7 endpoints, include authorization + invalid input cases.
- Add README for API test execution.

Day 6:
- Add GitHub Actions workflows: smoke on push, full nightly, API workflow, and one non-functional scan step.
- Final verification: clean clone run, zip packaging structure check.