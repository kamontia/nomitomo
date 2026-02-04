## 2026-02-04 - [React.memo and Navigation]
**Learning:** When optimizing FlatList items with React.memo, utilize `useRouter` within the item component for navigation to avoid passing unstable `onPress` callbacks that break memoization.
**Action:** Prefer self-contained navigation logic in list items when using Expo Router.
