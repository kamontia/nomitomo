## 2024-05-22 - [Firestore Async Loop N+1]
**Learning:** Detected a performance bottleneck where async operations (fetching user details) were awaited sequentially inside a `for...of` loop. This causes N round-trips to the database, resulting in slow load times (O(N) latency).
**Action:** Use `Promise.all` with `map` to run these async operations in parallel (O(1) latency). When dealing with lists of documents that require sub-fetching, always parallelize the requests.
