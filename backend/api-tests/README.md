# Backend API tests (pytest + httpx)

These tests exercise the Todo List backend API running locally.

## Prerequisites
- Python 3.10+ (3.12 recommended)
- Backend running locally (e.g. `docker compose up` from the project root)

By default the tests target:
- `http://localhost:4322`

You can override with an env var:
- `BASE_URL=http://localhost:4322`

## Setup
From **this** directory (`backend/api-tests`):

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

## Run tests
```bash
# Run all API tests
pytest -q

# Run only one module
pytest -q tests/test_todo_lists.py
```

## Notes
- The tests create their own users/todo lists/items with random identifiers to avoid collisions.
- Authentication is done via `/api/users/login` and the returned `access_token` is used as `Authorization: Bearer <token>`.
