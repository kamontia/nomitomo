## 2025-01-18 - Missing Security Fundamentals
**Vulnerability:** Hardcoded credentials in `services/firebase.ts` combined with a completely missing `.gitignore` file.
**Learning:** The project was in a state where even if a developer tried to use `.env`, they would likely commit it because `.gitignore` was absent. Security is a dependency chain: remediation (env vars) requires prevention (gitignore).
**Prevention:** Always verify `.gitignore` existence and content before introducing secrets or configuration changes.
