# Bug Report: Todo List Rename Fails Silently When Name Exceeds 255 Characters

## Severity
High – Data is not saved and the user receives no feedback, leading to confusion and potential data loss.

## Summary
When renaming a todo list with a name longer than 255 characters, the operation fails without any error message shown in the UI. The backend responds with an error due to a database constraint, but this error is not handled or displayed by the frontend.

## Environment
- Application: Shared Todo List App
- Deployment: Local Docker Compose setup
- Frontend: Web UI
- Backend: REST API
- Browser: any

## Preconditions
- User is registered and logged in
- At least one todo list exists

## Steps to Reproduce
1. Log in to the application.
2. Create a new todo list or open an existing one.
3. Click on the option to edit or rename the todo list.
4. Enter a name longer than 255 characters (e.g. paste a very long string).
5. Click the **Save** button.

## Expected Result
- The application should prevent the user from entering a name longer than the allowed limit **or**
- An informative validation error should be displayed (e.g. “Todo list name must be 255 characters or less”).

## Actual Result
- No error message is shown in the UI.
- The todo list name is not updated.
- The user receives no feedback that the operation failed.

## Technical Details
- Inspecting the Network tab in the browser developer tools shows that the backend responds with the following error:
  ```json
  {"detail":"value too long for type character varying(255)"}
