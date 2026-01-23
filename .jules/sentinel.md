## 2024-05-22 - User Enumeration via Error Messages
**Vulnerability:** The application was catching authentication errors and displaying the raw `error.message` from Firebase directly to the user in an `Alert`.
**Learning:** This behavior allows attackers to enumerate valid email addresses (e.g., getting "Password incorrect" vs "User not found") and reveals backend implementation details.
**Prevention:** Always catch authentication exceptions and display a generic "Invalid email or password" message. Log the specific error server-side or to a secure logging service for debugging.
