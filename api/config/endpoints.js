// Every API URL as a named constant. No URL string is ever hardcoded anywhere else in the project.

const BASE_URL = 'http://localhost:3000/api';

export const AUTH_LOGIN = `${BASE_URL}/auth/login`;

export const AUTH_LOGOUT = `${BASE_URL}/auth/logout`;

export const AUTH_REGISTER = `${BASE_URL}/auth/register`;

export const AUTH_REFRESH = `${BASE_URL}/auth/refresh`;

export const USERS_GET_ALL = `${BASE_URL}/users`;

export const USERS_GET_BY_ID = `${BASE_URL}/users/:id`;

export const USERS_CREATE = `${BASE_URL}/users`;

export const USERS_UPDATE = `${BASE_URL}/users/:id`;

export const USERS_DELETE = `${BASE_URL}/users/:id`;

export const DASHBOARD_STATS = `${BASE_URL}/dashboard/stats`;

export const DASHBOARD_CHART = `${BASE_URL}/dashboard/chart`;

export const DASHBOARD_ACTIVITY = `${BASE_URL}/dashboard/activity`;

export const PRODUCTS_GET_ALL = `${BASE_URL}/products`; // COMING SOON

export const ORDERS_GET_ALL = `${BASE_URL}/orders`; // COMING SOON

export const REPORTS_GET_ALL = `${BASE_URL}/reports`; // COMING SOON

export const NOTIFICATIONS_GET_ALL = `${BASE_URL}/notifications`; // COMING SOON

export const ROLES_GET_ALL = `${BASE_URL}/roles`; // COMING SOON

export const SETTINGS_GET = `${BASE_URL}/settings`; // COMING SOON