## 2026-01-31 - Insecure Setup Instructions
**Vulnerability:** The `SETUP_GUIDE.md` instructed developers to hardcode credentials into `services/firebase.ts`, and the repository lacked a `.gitignore` file to prevent accidental commit of these secrets.
**Learning:** Security vulnerabilities can be introduced by documentation that encourages bad practices for the sake of simplicity.
**Prevention:** Verify that setup documentation promotes secure configuration management (e.g., environment variables) and that the repository includes necessary security config files like `.gitignore`.
