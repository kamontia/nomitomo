/**
 * Validates the format of an email address.
 * @param email The email string to validate.
 * @returns true if the email is valid, false otherwise.
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validates the password strength.
 * Policy: Minimum 8 characters.
 * @param password The password string to validate.
 * @returns true if the password is valid, false otherwise.
 */
export const isValidPassword = (password: string): boolean => {
  return password.length >= 8;
};

/**
 * Maps Firebase Auth error codes to user-friendly, secure error messages.
 * Prevents leaking implementation details or user enumeration.
 * @param error The error object returned by Firebase.
 * @returns A sanitized error message string.
 */
export const getSecureErrorMessage = (error: any): string => {
  if (!error || !error.code) {
    // Log internal error safely (if a logger existed)
    // console.error('Unexpected Auth Error:', error);
    return 'An unexpected error occurred. Please try again.';
  }

  switch (error.code) {
    case 'auth/invalid-email':
      return 'Invalid email address format.';
    case 'auth/user-disabled':
      return 'This account has been disabled.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      // Security: Don't reveal if the user exists (Prevent User Enumeration)
      return 'Invalid email or password.';
    case 'auth/email-already-in-use':
      return 'Email is already in use.';
    case 'auth/weak-password':
      return 'Password should be at least 8 characters.';
    case 'auth/operation-not-allowed':
      return 'Operation not allowed.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please try again later.';
    case 'auth/network-request-failed':
        return 'Network error. Please check your connection.';
    default:
      // Fallback for unknown errors
      return 'Authentication failed. Please try again.';
  }
};
