## 2024-05-22 - Missing Environment Setup
**Learning:** The repository lacks `package.json` and `node_modules` at the root, which prevents running standard scripts (lint, test). This requires relying on manual verification and strict code reading.
**Action:** When working on this repo, do not attempt to run `npm`/`pnpm` commands. Double-check imports and syntax manually.

## 2024-05-22 - Inline RenderItem Anti-Pattern
**Learning:** `FlatList` implementations (e.g., `PostListScreen`) are using inline `renderItem` functions and derived state in the render body, causing unnecessary re-renders.
**Action:** Extract list items to `React.memo` components and use `useMemo`/`useCallback` for data and handlers.
