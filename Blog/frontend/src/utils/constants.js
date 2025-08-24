// Key used to store JWT token in localStorage
export const LOCAL_STORAGE_TOKEN_KEY = 'token';

// Commonly used app routes
export const ROUTES = {
  HOME: '/',
  BLOG_LIST: '/blogs',
  BLOG_DETAIL: (id) => `/blogs/${id}`,
  CREATE_POST: '/create',
  PROFILE: '/profile',
  LOGIN: '/login',
  REGISTER: '/register',
};

// Toast types or other enums can go here
export const TOAST_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  INFO: 'info',
};
