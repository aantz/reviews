from typing import Any


def pick(d: dict, *keys: str) -> Any:
    """
    Return first existing key from dict, else raise KeyError with useful message.
    """
    for k in keys:
        if k in d:
            return d[k]
    raise KeyError(f"None of keys {keys} found in: {d}")


def pick_id(d: dict) -> int:
    # TodoListDto / TodoItem di solito usano "id"
    return int(pick(d, "id", "todo_list_id", "todoListId", "todoItemId", "todo_item_id"))