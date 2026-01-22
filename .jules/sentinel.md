## 2024-05-22 - Hardcoded Firebase Configuration
**Vulnerability:** Hardcoded Firebase configuration values (API keys, project IDs) were present in `services/firebase.ts`. While they were placeholders, this pattern encourages committing real secrets to version control.
**Learning:** Even placeholder secrets establish a pattern that developers might follow with real secrets. Configuration should always be externalized in mobile apps using `EXPO_PUBLIC_` variables.
**Prevention:** Refactored `services/firebase.ts` to use `process.env.EXPO_PUBLIC_*`. Added `.env.example` to guide developers on setting up local environment variables safely.
