export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const getAuthErrorMessage = (error: any): string => {
  if (!error) return 'An unexpected error occurred';
  const code = error.code;

  switch (code) {
    case 'auth/invalid-email':
      return 'Invalid email format';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Invalid email or password';
    case 'auth/email-already-in-use':
      return 'Email is already registered';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters';
    default:
      console.error('Auth Error:', error);
      return 'An error occurred during authentication';
  }
};
