from utils import pick_id


def _create_list(client, headers) -> int:
    payload = {"name": "list-for-items", "description": "List for items"}
    r = client.post("/api/todo-lists/", json=payload, headers=headers)
    assert r.status_code == 200, r.text
    return pick_id(r.json())


def test_create_item_and_list_items_happy_path(client, auth_headers):
    todo_list_id = _create_list(client, auth_headers)

    r = client.post(f"/api/todo-lists/{todo_list_id}/todos", json={"description": "task 1"}, headers=auth_headers)
    assert r.status_code == 200, r.text
    created = r.json()
    todo_item_id = pick_id(created)

    r = client.get(f"/api/todo-lists/{todo_list_id}/todos", headers=auth_headers)
    assert r.status_code == 200, r.text
    items = r.json()
    assert any(pick_id(i) == todo_item_id for i in items)


def test_update_item_description_and_completion_happy_path(client, auth_headers):
    todo_list_id = _create_list(client, auth_headers)

    r = client.post(f"/api/todo-lists/{todo_list_id}/todos", json={"description": "task"}, headers=auth_headers)
    assert r.status_code == 200, r.text
    todo_item_id = pick_id(r.json())

    update_payload = {"description": "task updated", "completed": True}
    r = client.put(f"/api/todo-lists/{todo_list_id}/todos/{todo_item_id}", json=update_payload, headers=auth_headers)
    assert r.status_code == 200, r.text
    updated = r.json()

    assert updated["description"] == "task updated"
    assert updated["completed"] is True


def test_delete_item_happy_path(client, auth_headers):
    todo_list_id = _create_list(client, auth_headers)

    r = client.post(f"/api/todo-lists/{todo_list_id}/todos", json={"description": "task"}, headers=auth_headers)
    assert r.status_code == 200, r.text
    todo_item_id = pick_id(r.json())

    r = client.delete(f"/api/todo-lists/{todo_list_id}/todos/{todo_item_id}", headers=auth_headers)
    assert r.status_code == 200, r.text
    assert r.json() is True

    # now should return null/404 depending on implementation
    r = client.get(f"/api/todo-lists/{todo_list_id}/todos/{todo_item_id}", headers=auth_headers)
    assert r.status_code in (200, 404), r.text
    if r.status_code == 200:
        assert r.json() is None


def test_create_item_missing_description_negative(client, auth_headers):
    todo_list_id = _create_list(client, auth_headers)

    r = client.post(f"/api/todo-lists/{todo_list_id}/todos", json={}, headers=auth_headers)
    assert r.status_code == 422  # FastAPI validation error
