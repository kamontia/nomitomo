## 2026-02-02 - Missing Git Ignore and Hardcoded Config
**Vulnerability:** The repository lacked a `.gitignore` file at the root, and documentation (`SETUP_GUIDE.md`) explicitly instructed developers to hardcode Firebase credentials into `services/firebase.ts`.
**Learning:** Even if a project seems set up, fundamental security files like `.gitignore` might be missing. Trust nothing. The documentation itself can propagate insecurity.
**Prevention:** Always verify the existence of `.gitignore` before working on secrets. Challenge documentation that encourages hardcoding secrets.
