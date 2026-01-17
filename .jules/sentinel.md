# Sentinel Journal

## 2024-05-24 - Authentication Error Leakage
**Vulnerability:** Raw Firebase error messages were exposed to users in Login/Signup screens.
**Learning:** This allows attackers to enumerate registered users (e.g., "User not found" vs "Wrong password") and reveals underlying technology stack details.
**Prevention:** Always sanitize authentication errors to a generic message ("Authentication failed") and perform input validation (email/password) client-side to reduce unnecessary API calls.
