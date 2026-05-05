// Barrel file: imports and re-exports ALL api functions so the rest of the app only ever imports from here.

import * as authApi from './auth.api.js';

import * as usersApi from './users.api.js';

import * as dashboardApi from './dashboard.api.js';

import * as productsApi from './products.api.js';

import * as ordersApi from './orders.api.js';

import * as reportsApi from './reports.api.js';

import * as notificationsApi from './notifications.api.js';

import * as rolesApi from './roles.api.js';

import * as settingsApi from './settings.api.js';

export {

  authApi,

  usersApi,

  dashboardApi,

  productsApi,

  ordersApi,

  reportsApi,

  notificationsApi,

  rolesApi,

  settingsApi,

};