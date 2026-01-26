export const getAuthErrorMessage = (error: any): string => {
  const code = error.code;

  // Generic safe message
  const defaultMessage = 'Authentication failed. Please check your credentials and try again.';

  switch (code) {
    case 'auth/invalid-email':
      return 'Invalid email format.';
    case 'auth/user-disabled':
      return 'This account has been disabled.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      // Group these to prevent user enumeration
      return 'Invalid email or password.';
    case 'auth/email-already-in-use':
      return 'Email already in use.';
    case 'auth/weak-password':
      return 'Password is too weak.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your internet connection.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please try again later.';
    default:
      return defaultMessage;
  }
};
