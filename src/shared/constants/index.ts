export const API_CONFIG = {
  GLOBAL_PREFIX: 'api/v1',
  DEFAULT_VERSION: '1.0',
  THROTTLE_TTL: 60, // seconds
  THROTTLE_LIMIT: 100, // requests per TTL
  PAGINATION_LIMIT: 50,
  DEFAULT_PAGE_SIZE: 10,
};

export const MESSAGES = {
  SUCCESS: 'Operation completed successfully',
  CREATED: 'Resource created successfully',
  UPDATED: 'Resource updated successfully',
  DELETED: 'Resource deleted successfully',
  NOT_FOUND: 'Resource not found',
  UNAUTHORIZED: 'Unauthorized access',
  FORBIDDEN: 'Access forbidden',
  VALIDATION_ERROR: 'Validation failed',
  INTERNAL_ERROR: 'Internal server error',
};

export const CACHE_KEYS = {
  USERS: 'users',
  PRODUCTS: 'products',
  USER_PROFILE: (id: number) => `user_profile_${id}`,
  PRODUCT_DETAILS: (id: number) => `product_${id}`,
};