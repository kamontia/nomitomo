# Sentinel's Journal

## 2024-05-22 - Hardcoded Configuration Vulnerability
**Vulnerability:** Firebase configuration secrets (even placeholders) were hardcoded in `services/firebase.ts`, and the setup guide instructed users to replace them with real secrets directly in the source code.
**Learning:** Hardcoding secrets or instructions to hardcode secrets significantly increases the risk of accidental exposure via version control. Even if the repo starts with placeholders, the workflow encouraged insecurity.
**Prevention:** Always use environment variables (`process.env.EXPO_PUBLIC_*`) for client-side configuration. Provide a `.env.example` file and add `.env` to `.gitignore` immediately.
