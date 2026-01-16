## 2026-01-16 - Institutionalized Hardcoded Secrets
**Vulnerability:** Hardcoded Firebase credentials in `services/firebase.ts`.
**Learning:** The project's own documentation (`SETUP_GUIDE.md`) explicitly instructed developers to replace placeholder variables with actual keys directly in the source file, promoting a pattern of checking in secrets.
**Prevention:** documentation must be updated to promote environment variables (`.env`) usage, and `.gitignore` must be present from day one to prevent accidental commits of configuration files.
