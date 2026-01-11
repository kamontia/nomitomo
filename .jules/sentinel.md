## 2024-05-23 - Authentication Error Handling
**Vulnerability:** Raw Firebase error messages were exposed to the user via `Alert.alert(error.message)`.
**Learning:** This can lead to User Enumeration (attackers can guess valid emails by checking for "User not found" vs "Wrong password" errors) and leak internal implementation details.
**Prevention:** Always catch authentication errors and display generic messages ("Invalid email or password") to the user while logging the specific error for debugging.
