## 2024-10-24 - Auth Security Hardening
**Vulnerability:** Missing input validation in Signup/Login screens allowing malformed data to reach Firebase. Raw Firebase error messages were exposed to users, potentially leaking system details.
**Learning:** Even with backend rules, client-side validation is crucial for defense-in-depth and UX. Exposing raw error messages helps attackers map the system.
**Prevention:** Implement strict input validation (format, length) before API calls. Catch exceptions and show generic user-friendly messages ("Login Failed") while logging full details internally. Use server-side timestamps (`serverTimestamp()`) instead of client trust (`new Date()`).
