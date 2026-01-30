## 2024-05-23 - Performance Anti-Patterns & Environment
**Learning:** `package.json` is missing from the root, preventing standard linting, testing, and dependency management. This severely limits automated performance profiling and verification.
**Action:** Rely on manual code verification and theoretical performance improvements until the environment is fixed.

**Learning:** `FlatList` items were defined inline with unstable callbacks, causing re-renders.
**Action:** Extract list items to `React.memo` components. Use `useRouter` internally or stable callbacks to ensure props remain referentially equal.
