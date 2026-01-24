## 2025-01-24 - Missing Security Basics
**Vulnerability:** Repository lacked `.gitignore`, risking exposure of sensitive files like `.env`, `node_modules`.
**Learning:** Even if code has no active secrets, missing infrastructure (`.gitignore`) is a critical vulnerability that enables future leaks.
**Prevention:** Always verify and create a standard `.gitignore` at project initialization.
