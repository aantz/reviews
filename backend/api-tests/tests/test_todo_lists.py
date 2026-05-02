from utils import pick_id, pick

def test_create_list_and_get_it_happy_path(client, auth_headers):
    payload = {"name": "list-test", "description": "Initial description"}
    r = client.post("/api/todo-lists/", json=payload, headers=auth_headers)
    assert r.status_code == 200, r.text
    created = r.json()

    assert created["name"] == payload["name"]
    todo_list_id = pick_id(created)

    r = client.get(f"/api/todo-lists/{todo_list_id}", headers=auth_headers)
    assert r.status_code == 200, r.text
    fetched = r.json()
    assert pick_id(fetched) == todo_list_id


def test_update_list_name_and_description_happy_path(client, auth_headers):
    r = client.post("/api/todo-lists/", json={"name": "list-a", "description": "desc"}, headers=auth_headers)
    assert r.status_code == 200, r.text
    todo_list_id = pick_id(r.json())

    update_payload = {"name": "list-a-updated", "description": "desc-updated"}
    r = client.put(f"/api/todo-lists/{todo_list_id}", json=update_payload, headers=auth_headers)
    assert r.status_code == 200, r.text
    updated = r.json()

    assert updated["name"] == update_payload["name"]
    assert updated["description"] == update_payload["description"]


def test_delete_list_happy_path(client, auth_headers):
    r = client.post("/api/todo-lists/", json={"name": "list-del", "description": "x"}, headers=auth_headers)
    assert r.status_code == 200, r.text
    todo_list_id = pick_id(r.json())

    r = client.delete(f"/api/todo-lists/{todo_list_id}", headers=auth_headers)
    assert r.status_code == 200, r.text
    assert r.json() is True

    # now should be 404
    r = client.get(f"/api/todo-lists/{todo_list_id}", headers=auth_headers)
    assert r.status_code == 404


def test_create_list_unauthorized_negative(client):
    r = client.post("/api/todo-lists/", json={"name": "x", "description": "y"})
    assert r.status_code in (401, 403), r.text
