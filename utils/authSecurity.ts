export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): boolean => {
  return password.length >= 8;
};

export const handleAuthError = (error: any): string => {
  if (!error || !error.code) {
    return 'An error occurred. Please try again.';
  }

  switch (error.code) {
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      // Security: Use a generic message to prevent user enumeration
      return 'Invalid email or password.';

    case 'auth/invalid-email':
      return 'Invalid email format.';

    case 'auth/email-already-in-use':
      return 'This email is already in use.';

    case 'auth/weak-password':
      return 'Password must be at least 8 characters.';

    case 'auth/network-request-failed':
      return 'Network error. Please check your connection.';

    case 'auth/too-many-requests':
      return 'Too many requests. Please try again later.';

    default:
      // Fallback: don't expose raw error message
      return 'An error occurred. Please try again.';
  }
};
