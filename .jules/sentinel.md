## 2024-05-22 - Auth Error Handling & Input Validation
**Vulnerability:** Raw Firebase error messages were exposed to users via `Alert.alert`. This can leak implementation details (e.g., distinguishing between "User not found" and "Wrong password", facilitating user enumeration).
**Learning:** Even if the backend handles validation, client-side exposure of raw error codes or messages is a security risk (Information Leakage).
**Prevention:** Always map internal/backend error codes to generic, safe user-facing messages.
