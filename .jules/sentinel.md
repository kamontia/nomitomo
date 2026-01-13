## 2024-05-22 - [Firebase Auth User Enumeration Prevention]
**Vulnerability:** Raw Firebase Auth error messages (e.g., `auth/user-not-found`) were exposed to the user in the Login screen.
**Learning:** This allows attackers to verify which emails are registered (User Enumeration), facilitating targeted attacks (phishing, brute force).
**Prevention:** Consolidate `auth/user-not-found` and `auth/wrong-password` errors into a single generic "Invalid email or password" message. Implement a centralized `getSecureErrorMessage` utility.
