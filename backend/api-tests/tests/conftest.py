import os
import uuid
import time
import pytest
import httpx

DEFAULT_BASE_URL = "http://localhost:4322"


def _base_url() -> str:
    return os.getenv("BASE_URL", DEFAULT_BASE_URL).rstrip("/")


def _unique(prefix: str) -> str:
    return f"{prefix}-{uuid.uuid4().hex[:10]}"


def _extract_access_token(data: dict) -> str | None:
    # Support both snake_case and camelCase responses
    return data.get("access_token") or data.get("accessToken") or data.get("token")


def _wait_for_backend(c: httpx.Client, timeout_s: float = 20.0) -> None:
    """
    Wait until backend is reachable. Uses /docs because it's mentioned in the assignment,
    but falls back to root if needed.
    """
    deadline = time.time() + timeout_s
    last_err: str | None = None

    while time.time() < deadline:
        try:
            # /docs should exist when backend is up
            r = c.get("/docs")
            if r.status_code < 500:
                return
        except Exception as e:
            last_err = repr(e)

        time.sleep(0.5)

    raise RuntimeError(
        f"Backend not reachable at {c.base_url!s} after {timeout_s}s"
        + (f" (last error: {last_err})" if last_err else "")
    )


@pytest.fixture(scope="session")
def base_url() -> str:
    return _base_url()


@pytest.fixture(scope="session")
def client(base_url: str) -> httpx.Client:
    # follow_redirects=True to avoid noisy 302/307
    # timeout a bit higher to reduce flakiness in docker startup
    with httpx.Client(base_url=base_url, timeout=20.0, follow_redirects=True) as c:
        _wait_for_backend(c, timeout_s=25.0)
        yield c


@pytest.fixture()
def new_user_credentials() -> dict:
    # Matches CredentialsRequest in user_controller.py: {username, password}
    return {"username": _unique("user"), "password": "Passw0rd!123"}


def register_user(client: httpx.Client, creds: dict) -> httpx.Response:
    return client.post("/api/users/", json=creds)


def login_user(client: httpx.Client, creds: dict) -> httpx.Response:
    return client.post("/api/users/login", json=creds)


@pytest.fixture()
def auth_headers(client: httpx.Client, new_user_credentials: dict) -> dict:
    # Register then login to obtain a bearer token
    r = register_user(client, new_user_credentials)
    assert r.status_code in (200, 201), f"Register failed: {r.status_code} {r.text}"

    r = login_user(client, new_user_credentials)
    assert r.status_code == 200, f"Login failed: {r.status_code} {r.text}"

    data = r.json()
    token = _extract_access_token(data)
    assert token, f"Missing access token in response JSON: {data}"

    return {"Authorization": f"Bearer {token}"}
