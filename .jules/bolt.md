## 2024-05-22 - FlatList Optimization Pattern
**Learning:** `FlatList` performance in this codebase is heavily impacted by inline `renderItem` functions and derived state calculation within the render body.
**Action:** Always extract `renderItem` to a memoized component (`React.memo`) and use `useMemo` for any filtering logic. Co-locate the item component with the screen (e.g., `app/main/posts/PostListItem.tsx`).
