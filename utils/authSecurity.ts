export const getAuthErrorMessage = (error: any): string => {
  if (!error || !error.code) return 'An unexpected error occurred. Please try again.';

  switch (error.code) {
    case 'auth/invalid-email':
      return 'The email address format is invalid.';
    case 'auth/user-disabled':
      return 'This user account has been disabled.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      // Security: Don't distinguish between user not found and wrong password to prevent user enumeration
      return 'Invalid email or password.';
    case 'auth/email-already-in-use':
      return 'That email address is already in use.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your internet connection.';
    case 'auth/too-many-requests':
      return 'Access to this account has been temporarily disabled due to many failed login attempts. You can immediately restore it by resetting your password or you can try again later.';
    default:
      // Log the actual error for debugging but don't show to user in production ideally
      console.log('Auth error:', error.code, error.message);
      return 'An error occurred during authentication. Please try again.';
  }
};

export const isValidEmail = (email: string): boolean => {
  // Basic email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidPassword = (password: string): boolean => {
  // Password must be at least 6 characters
  return password.length >= 6;
};
