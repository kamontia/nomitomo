## 2024-10-24 - Centralized Authentication Security
**Vulnerability:** Inconsistent error handling and missing input validation in auth screens led to potential user enumeration (via specific error codes like `auth/user-not-found`) and information leakage.
**Learning:** Auth logic was scattered. Creating a centralized `utils/authSecurity.ts` allows for consistent security policy enforcement (e.g. password length, generic error messages).
**Prevention:** Always use `utils/authSecurity.ts` for auth-related validation and error handling.
