from utils import pick

def test_register_user_happy_path(client, new_user_credentials):
    r = client.post("/api/users/", json=new_user_credentials)
    assert r.status_code in (200, 201), r.text
    data = r.json()

    assert data["username"] == new_user_credentials["username"]
    assert "userId" in data
    assert pick(data, "accessToken")  # token presente già in register


def test_login_user_happy_path(client, new_user_credentials):
    r = client.post("/api/users/", json=new_user_credentials)
    assert r.status_code in (200, 201), r.text

    r = client.post("/api/users/login", json=new_user_credentials)
    assert r.status_code == 200, r.text
    data = r.json()

    assert pick(data, "accessToken")
    assert data["username"] == new_user_credentials["username"]
    assert "userId" in data


def test_login_wrong_password_negative(client, new_user_credentials):
    # register ok
    r = client.post("/api/users/", json=new_user_credentials)
    assert r.status_code in (200, 201), r.text

    # wrong pass
    bad = {"username": new_user_credentials["username"], "password": "WRONG"}
    r = client.post("/api/users/login", json=bad)
    assert r.status_code == 401