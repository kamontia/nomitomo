## 2026-01-29 - AuthContext Re-render Anti-pattern
**Learning:** `AuthContext` provider creates a new value object on every render (`value={{ user, loading }}`). This causes all consumers to re-render whenever the provider re-renders, even if values haven't changed.
**Action:** Always memoize context values using `useMemo` (e.g., `useMemo(() => ({ user, loading }), [user, loading])`).
