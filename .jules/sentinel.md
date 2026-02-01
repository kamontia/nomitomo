## 2026-02-01 - Information Leakage via Alert.alert
**Vulnerability:** Raw `error.message` from Firebase exposed directly to users in `Alert.alert`.
**Learning:** React Native apps often rely on `Alert.alert` for error feedback, which can inadvertently expose stack traces or backend details if not sanitized.
**Prevention:** Always use generic error messages for the UI and log specific errors to `console.error` (or a secure logging service) for debugging.
