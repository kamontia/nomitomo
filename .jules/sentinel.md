## 2024-05-22 - Hardcoded Firebase Configuration

**Vulnerability:** The `services/firebase.ts` file contained a hardcoded `firebaseConfig` object with placeholder values. While they were placeholders, the structure encouraged developers to replace them with real secrets directly in the source code, leading to potential secret leakage in version control.

**Learning:** Boilerplate code or setup guides often default to the simplest configuration method (hardcoding), which is insecure for production. Developers following the guide blindly would introduce a critical vulnerability.

**Prevention:** Always use environment variables for sensitive configuration (`process.env`). Provide a `.env.example` template and explicitly document the secure setup process in the README/Setup Guide. Refactor boilerplate code to use environment variables immediately.
