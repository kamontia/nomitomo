## 2024-05-22 - Auth Error Sanitization
**Vulnerability:** User Enumeration via Error Messages
**Learning:** Displaying raw Firebase error messages (e.g., `auth/user-not-found`) allows attackers to check if an email exists in the database.
**Prevention:** Always sanitize authentication errors. Map specific codes to generic messages like "Invalid email or password" to deny attackers information about account existence.
