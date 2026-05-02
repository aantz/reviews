
# Bug Report: Unclear and Technical Error Message When Creating a Duplicate Todo List

## Severity
Medium – The feature technically works, but the error message is not user-friendly and significantly impacts usability.

## Summary
When attempting to create a todo list with a name that already exists for the same user, the application displays a raw backend/database error message. This message is highly technical and not understandable for an inexperienced user, making it difficult to know how to resolve the issue.

## Environment
- Application: Shared Todo List App
- Deployment: Local Docker Compose setup
- Frontend: Web UI
- Backend: REST API
- Browser: Google Chrome
- OS: Linux (Ubuntu)

## Preconditions
- User is logged in
- User already has at least one todo list with a given name (e.g. `asd`)

## Steps to Reproduce
1. Log in to the application.
2. Go to **My todo lists**.
3. Click **Create a new todo list**.
4. Enter a name that is identical to an existing todo list name (e.g. `asd`).
5. Enter any description.
6. Click **Create**.

## Expected Result
- The application should show a clear, user-friendly error message such as:
  > “You already have a todo list with this name. Please choose a different name.”
- The error message should explain the problem without exposing internal or technical details.

## Actual Result
- The following technical error message is displayed in the UI: duplicate key value violates unique constraint
"todo_list_author_id_name_key"
DETAIL: Key (author_id, name)=(245, asd) already exists.


- This message appears to come directly from the database layer and is difficult to understand for non-technical users.

## Impact
- Poor user experience, especially for inexperienced or non-technical users.
- Exposes internal implementation details (database constraint names).
- Users may not understand how to fix the problem or why the action failed.

## Suggested Fix
- Catch this backend error and map it to a meaningful, human-readable frontend message.
- Implement frontend validation or backend validation with a custom error response.
- Avoid exposing raw database error messages to end users.

## Notes
- The issue is easily reproducible.
- While the backend correctly prevents duplicate list names, the error handling and messaging are inadequate from a usability perspective.


