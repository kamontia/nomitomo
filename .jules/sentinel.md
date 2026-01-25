## 2026-01-25 - Raw Error Exposure in Auth Flows
**Vulnerability:** The application was catching exceptions from Firebase Authentication and displaying `error.message` directly to the user in an `Alert`. This exposes raw error messages which can lead to User Enumeration (e.g., distinguishing between "User not found" and "Wrong password") and potential leakage of implementation details.
**Learning:** Developers often default to printing `error.message` for quick debugging, but this practice is insecure for production authentication flows.
**Prevention:** Always map backend error codes to generic, user-friendly messages using a utility function. Avoid distinguishing between "account not found" and "wrong password" during login to prevent enumeration.
