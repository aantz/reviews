# Bug Report: No Username Length Limit Causes UI Layout to Break

## Severity
Medium–High – The application layout breaks, negatively impacting usability and visual consistency.

## Summary
There appears to be no maximum length validation for usernames during registration. When a very long username is used, it is displayed in the top-right corner of the UI and causes the layout to break or overflow, making the interface look broken and harder to use.

## Environment
- Application: Shared Todo List App
- Deployment: Local Docker Compose setup
- Frontend: Web UI
- Backend: REST API
- Browser: Google Chrome (also reproducible in Firefox)
- OS: any

## Preconditions
- Application is running
- User is not registered yet

## Steps to Reproduce
1. Open the application.
2. Go to the registration page.
3. Enter a username with a very large number of characters (e.g. 300+ characters).
4. Enter a valid password.
5. Complete the registration and log in.

## Expected Result
- The application should enforce a reasonable maximum length for usernames (e.g. 50–100 characters), **or**
- The UI should gracefully handle long usernames (e.g. truncation, ellipsis, wrapping).

## Actual Result
- The long username is accepted without any validation.
- After login, the username is displayed in the top-right corner of the UI.
- The header layout breaks or overflows, visually “breaking” the view and impacting usability.

## Impact
- Broken UI layout reduces usability and professionalism of the application.
- Long usernames can obscure other UI elements or push them out of view.
- This issue may affect accessibility and responsiveness, especially on smaller screens.

## Suggested Fix
- Add a maximum length constraint for the username field during registration.
- Add frontend validation to prevent submitting overly long usernames.
- Optionally truncate or ellipsize long usernames in the UI to ensure layout stability.

## Notes
- The issue is easily reproducible.
- This is primarily a usability and UI robustness issue, but also indicates missing input validation.
