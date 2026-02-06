## 2024-05-22 - FlatList Optimization Pattern
**Learning:** `FlatList` usage in `PostListScreen` suffered from inline `renderItem` and `filter` logic, causing unnecessary re-renders of all items on every state change (e.g. search input).
**Action:** Extracted `renderItem` to a `memo`ized component (`PostListItem`) and used `useMemo` for data filtering. This pattern should be consistently applied to other lists in the app to ensure UI responsiveness.
