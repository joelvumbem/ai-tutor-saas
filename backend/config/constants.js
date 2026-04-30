// User Plans
export const USER_PLANS = {
  FREE: 'free',
  PREMIUM: 'premium'
};

// Daily Usage Limits
export const USAGE_LIMITS = {
  [USER_PLANS.FREE]: 1,
  [USER_PLANS.PREMIUM]: 5
};

// Subscription Status
export const SUBSCRIPTION_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected'
};

// Payment Methods
export const PAYMENT_METHODS = {
  MTN: 'MTN'
};

// Input Types
export const INPUT_TYPES = {
  TEXT: 'text',
  FILE: 'file'
};

// Error Messages
export const ERROR_MESSAGES = {
  INVALID_EMAIL: 'Invalid email format',
  USER_EXISTS: 'User already exists with this email',
  INVALID_CREDENTIALS: 'Invalid email or password',
  USER_NOT_FOUND: 'User not found',
  UNAUTHORIZED: 'Unauthorized access',
  USAGE_LIMIT_EXCEEDED: 'Daily usage limit exceeded. Upgrade to premium or try tomorrow.',
  FILE_TOO_LARGE: 'File size exceeds maximum allowed size',
  INVALID_FILE_TYPE: 'Invalid file type. Allowed types: PDF, DOC, TXT',
  AI_SERVICE_ERROR: 'AI service error. Please try again later.',
  DATABASE_ERROR: 'Database error. Please try again later.',
  SUBSCRIPTION_NOT_FOUND: 'Subscription request not found'
};

// Success Messages
export const SUCCESS_MESSAGES = {
  REGISTER_SUCCESS: 'User registered successfully',
  LOGIN_SUCCESS: 'Login successful',
  LOGOUT_SUCCESS: 'Logout successful',
  QUERY_PROCESSED: 'Query processed successfully',
  FILE_UPLOADED: 'File uploaded successfully',
  SUBSCRIPTION_REQUESTED: 'Subscription request submitted',
  SUBSCRIPTION_APPROVED: 'Subscription approved successfully',
  SUBSCRIPTION_REJECTED: 'Subscription rejected'
};

// File Types
export const FILE_TYPES = {
  PDF: 'application/pdf',
  DOC: 'application/msword',
  DOCX: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  TXT: 'text/plain'
};
