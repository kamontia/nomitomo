export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): boolean => {
  // Minimum 8 characters
  return password.length >= 8;
};

export const getAuthErrorMessage = (error: any): string => {
  // Log the actual error internally for debugging (in a real app, use a secure logger)
  console.log('Auth Error:', error);

  // Return a generic message to the user to prevent enumeration
  return 'Authentication failed. Please check your credentials and try again.';
};
