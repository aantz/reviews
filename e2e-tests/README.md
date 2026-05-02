# End-to-end tests (Playwright)

## Prerequisites
- Docker + Docker Compose
- Node.js 18+ 

## Start the application
From the repository root:

```bash
docker compose up -d --build
```
than move to the e2e root and run this:

```bash

python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install --upgrade pip
npm ci
npx playwright install --with-deps


npx playwright test --grep "@test"
```