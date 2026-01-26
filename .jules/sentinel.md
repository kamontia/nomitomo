## 2024-05-22 - [Secure Error Handling]
**Vulnerability:** Raw Firebase error messages were being displayed to users (e.g. `error.message` in `Alert.alert`).
**Learning:** Raw error messages can leak implementation details and allow for user enumeration (distinguishing between "User not found" and "Wrong password").
**Prevention:** Always map raw error codes to generic, safe messages before displaying them to users. Use a centralized utility for this mapping.
