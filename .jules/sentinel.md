## 2024-10-24 - Firebase Error Leakage
**Vulnerability:** Raw `error.message` from Firebase Auth/Firestore was displayed directly to users in Alerts.
**Learning:** Firebase error messages can expose sensitive info (e.g. "User not found" vs "Wrong password") allowing for user enumeration, or internal validation logic.
**Prevention:** Implemented `utils/errorHandler.ts` to map error codes to safe, generic messages. Always sanitize external service errors before displaying.
