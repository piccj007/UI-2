/*
 * ================================================================
 * FILE    : auth.api.js
 * RESOURCE: Authentication
 * PURPOSE : Handles all HTTP calls related to authentication.
 *           Always import functions from api/index.js — never import
 *           this file directly in controllers or views.
 * ================================================================
 *
 * ENDPOINTS:
 *   METHOD   PATH                        DESCRIPTION
 *   ──────────────────────────────────────────────────────────────
 *   POST     /api/auth/login             Login user
 *   POST     /api/auth/logout            Logout user
 *   POST     /api/auth/register          Register new user
 *   POST     /api/auth/refresh           Refresh access token
 *
 * AUTH REQUIRED : No (except refresh)
 * TOKEN TYPE    : Bearer Token (auto-injected by api/config/baseClient.js)
 *
 * PLACEHOLDERS — not implemented yet, backend pending:
 *   POST    /api/auth/forgot-password    Send password reset email
 *   POST    /api/auth/reset-password     Reset password with token
 *
 * HOW TO ADD A NEW ENDPOINT:
 *   Step 1 — Add the URL constant in api/config/endpoints.js
 *   Step 2 — Write the async function below using the same pattern
 *   Step 3 — Export the function at the bottom of this file
 *   Step 4 — Add it to the exports in api/index.js
 * ================================================================
 */

import baseClient from './config/baseClient.js';
import { AUTH_LOGIN, AUTH_LOGOUT, AUTH_REGISTER, AUTH_REFRESH } from './config/endpoints.js';

/**
 * Login user
 * @param {Object} credentials - {email, password}
 * @returns {Object} - {accessToken, refreshToken, user}
 */
export async function login(credentials) {
  try {
    const data = await baseClient(AUTH_LOGIN, {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    return data;
  } catch (error) {
    throw new Error(`Login failed: ${error.message}`);
  }
}

/**
 * Logout user
 * @returns {Object} - success message
 */
export async function logout() {
  try {
    const data = await baseClient(AUTH_LOGOUT, {
      method: 'POST',
    });
    return data;
  } catch (error) {
    throw new Error(`Logout failed: ${error.message}`);
  }
}

/**
 * Register new user
 * @param {Object} userData - {name, email, password}
 * @returns {Object} - {user, message}
 */
export async function register(userData) {
  try {
    const data = await baseClient(AUTH_REGISTER, {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    return data;
  } catch (error) {
    throw new Error(`Registration failed: ${error.message}`);
  }
}

/**
 * Refresh access token
 * @param {string} refreshToken
 * @returns {Object} - {accessToken}
 */
export async function refreshToken(refreshToken) {
  try {
    const data = await baseClient(AUTH_REFRESH, {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    });
    return data;
  } catch (error) {
    throw new Error(`Token refresh failed: ${error.message}`);
  }
}

// NOT IMPLEMENTED — backend endpoint not ready yet: POST /api/auth/forgot-password
export async function forgotPassword(email) {
  return null;
}

// NOT IMPLEMENTED — backend endpoint not ready yet: POST /api/auth/reset-password
export async function resetPassword(token, newPassword) {
  return null;
}