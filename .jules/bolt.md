## 2024-05-22 - React Native FlatList Optimization
**Learning:** Defining `renderItem` inline in `FlatList` causes the function reference to change on every render, forcing all list items to re-render even if their data hasn't changed. This is especially bad when there is local state (like a search filter) causing frequent parent re-renders.
**Action:** Extract list items into a separate component wrapped in `React.memo`. Use `useCallback` to memoize the `renderItem` function and any handlers passed to it.
