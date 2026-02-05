## 2024-05-22 - Missing Secret Management and GitIgnore
**Vulnerability:** The project lacked a `.gitignore` file and instructed developers to hardcode API keys in `services/firebase.ts`.
**Learning:** Even if the initial code uses placeholders, instructions that encourage hardcoding secrets lead to accidental commits of sensitive data. Missing `.gitignore` makes this almost inevitable.
**Prevention:** Always initialize projects with a `.gitignore` that includes `.env`. Use `process.env` (or framework equivalents like `EXPO_PUBLIC_`) for all configuration, and provide a `.env.example` template. Never instruct developers to edit source files for config.
