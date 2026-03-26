// App URLs
export const ROUTES = {
  HOME: '/',
  HOME_2: '/index-2',
  HOME_3: '/index-3',
  HOME_4: '/index-4',
  HOME_5: '/index-5',
  LISTING: '/listing',
  LISTING_RIGHT_SIDEBAR: '/listing-right-sidebar',
  LISTING_LIST: '/listing-list',
  LISTING_DETAILS: '/listing-details',
  ABOUT: '/about',
  BLOG: '/blog',
  BLOG_DETAILS: '/blog-details',
  CONTACT: '/contact',
  PROJECT: '/project',
  PROJECT_DETAILS: '/project-details',
  SERVICES: '/services-details',
  LOGIN: '/login',
  SIGNUP: '/sign-up',
  ADMIN_DASHBOARD: '/admin/dashboard',
  ADMIN_CREATE_LISTING: '/admin/create-listing',
  ADMIN_CHAT: '/admin/chat',
  ADMIN_FAVORITES: '/admin/my-favorites',
  ADMIN_PACKAGE: '/admin/my-package',
  ADMIN_PROPERTIES: '/admin/my-properties',
  ADMIN_PROFILE: '/admin/profile',
  ADMIN_REVIEWS: '/admin/reviews',
  ADMIN_SAVED_SEARCH: '/admin/saved-search',
  ADMIN_SETTINGS: '/admin/settings',
};

// API Endpoints
export const API_ENDPOINTS = {
  PROPERTIES: '/properties',
  PROPERTIES_FEATURED: '/properties/featured',
  PROPERTY_DETAILS: (id) => `/properties/${id}`,
  BLOG: '/blog',
  BLOG_POST: (id) => `/blog/${id}`,
  PROJECTS: '/projects',
  PROJECT_DETAILS: (id) => `/projects/${id}`,
  CONTACT: '/contact',
  AUTH_LOGIN: '/auth/login',
  AUTH_SIGNUP: '/auth/signup',
  USER_PROFILE: '/user/profile',
  USER_PROPERTIES: '/user/properties',
};

// Colors
export const COLORS = {
  PRIMARY: '#FA4A4A',
  SECONDARY: '#667eea',
  DARK: '#333',
  LIGHT: '#f9f9f9',
  BORDER: '#eee',
};

// Pagination
export const PAGE_SIZE = 12;

// Local Storage Keys
export const LOCAL_STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER_DATA: 'user_data',
  FAVORITES: 'favorites',
  SAVED_SEARCHES: 'saved_searches',
};
