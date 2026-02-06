## 2026-02-06 - Missing Gitignore and Hardcoded Secrets Pattern
**Vulnerability:** The repository lacked a `.gitignore` file, exposing `.env` and system files to version control. `services/firebase.ts` contained hardcoded placeholders, encouraging developers to commit credentials directly.
**Learning:** Documentation mentioning environment variables is insufficient without structural enforcement. Code must be written to consume environment variables (`process.env`), and `.gitignore` must be present to prevent secret leakage.
**Prevention:** Always initialize repositories with a `.gitignore` tailored to the framework. Use `.env.example` and code that references `process.env` to enforce secure configuration practices by default.
