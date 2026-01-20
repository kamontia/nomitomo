## 2024-05-22 - Missing Environment Configuration
**Learning:** The project is missing `package.json` at the root, which prevents running standard scripts (lint, test, build). This implies a non-standard setup or incomplete repository state.
**Action:** When working in this repo, rely on manual code review and static analysis unless `package.json` is restored. Always verify file existence before assuming standard Node.js tools are available.
