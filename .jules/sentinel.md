## 2024-05-22 - Hardcoded Firebase Configuration
**Vulnerability:** Firebase configuration keys (apiKey, authDomain, etc.) were hardcoded in `services/firebase.ts`. While they were placeholders, this pattern risks exposing real credentials if updated.
**Learning:** Storing configuration directly in code makes it difficult to manage different environments and increases the risk of accidental secret exposure in git history.
**Prevention:** Use `process.env.EXPO_PUBLIC_*` variables for all sensitive or environment-specific configuration. Document required keys in `.env.example` but never commit `.env` files.
