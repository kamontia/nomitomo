## 2026-01-15 - [Secure Auth Error Handling]
**Vulnerability:** User Enumeration & Information Leakage in Auth Screens
**Learning:** Firebase error messages can leak user existence ('auth/user-not-found') or system details if displayed directly.
**Prevention:** Implemented centralized `handleAuthError` to map specific errors to generic messages (e.g., 'Invalid email or password').
