# Bolt's Journal

## 2024-05-22 - Performance Optimization
**Learning:** React Native FlatList performance heavily relies on `renderItem` stability. Defining `renderItem` inline causes unnecessary re-renders of all list items on every parent render.
**Action:** Always extract `renderItem` to a `React.memo` component and use `useCallback` for the render function passed to `FlatList`.
