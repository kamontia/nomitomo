import { Alert } from 'react-native';

const getErrorMessage = (code: string): string => {
  switch (code) {
    // Auth errors
    case 'auth/invalid-email':
      return 'Invalid email address.';
    case 'auth/user-disabled':
      return 'User account is disabled.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'Invalid email or password.';
    case 'auth/email-already-in-use':
      return 'Email is already in use.';
    case 'auth/weak-password':
      return 'Password is too weak.';
    case 'auth/operation-not-allowed':
      return 'Operation not allowed. Please contact support.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please try again later.';

    // Firestore/General errors
    case 'permission-denied':
      return 'You do not have permission to perform this action.';
    case 'unavailable':
      return 'Service is currently unavailable.';
    case 'network-request-failed':
      return 'Network error. Please check your connection.';

    default:
      return 'An unexpected error occurred. Please try again.';
  }
};

export const handleError = (error: any, title: string = 'Error') => {
  // Log the full error for debugging purposes (would go to Sentry/Crashlytics in prod)
  console.error('Handled Error:', error);

  // If it's not a known code, and we are falling back to message, we should be careful.
  // Ideally, for unknown errors, we show a generic message in production to avoid leaking info.
  // However, `error.code` is the standard way Firebase reports typed errors.
  // If `error.code` is missing, it might be a JS error.

  const safeMessage = error?.code ? getErrorMessage(error.code) : 'An unexpected error occurred. Please try again.';

  Alert.alert(title, safeMessage);
};
