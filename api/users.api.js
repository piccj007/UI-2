/*
 * ================================================================
 * FILE    : users.api.js
 * RESOURCE: Users
 * PURPOSE : Handles all HTTP calls related to users.
 *           Always import functions from api/index.js — never import
 *           this file directly in controllers or views.
 * ================================================================
 *
 * ENDPOINTS:
 *   METHOD   PATH                        DESCRIPTION
 *   ──────────────────────────────────────────────────────────────
 *   GET      /api/users                  Get all users with pagination
 *   GET      /api/users/:id               Get single user by ID
 *   POST     /api/users                  Create new user
 *   PUT      /api/users/:id               Update user by ID
 *   DELETE   /api/users/:id               Delete user by ID
 *
 * AUTH REQUIRED : Yes
 * TOKEN TYPE    : Bearer Token (auto-injected by api/config/baseClient.js)
 *
 * PLACEHOLDERS — not implemented yet, backend pending:
 *   GET    /api/users/export              Export list as CSV or Excel
 *   POST   /api/users/bulk-delete         Delete multiple by array of IDs
 *
 * HOW TO ADD A NEW ENDPOINT:
 *   Step 1 — Add the URL constant in api/config/endpoints.js
 *   Step 2 — Write the async function below using the same pattern
 *   Step 3 — Export the function at the bottom of this file
 *   Step 4 — Add it to the exports in api/index.js
 * ================================================================
 */

import baseClient from './config/baseClient.js';
import { USERS_GET_ALL, USERS_GET_BY_ID, USERS_CREATE, USERS_UPDATE, USERS_DELETE } from './config/endpoints.js';

/**
 * Get all users with pagination
 * @param {Object} params - {page, limit}
 * @returns {Object} - {users, total, page}
 */
export async function getAllUsers(params = {}) {
  try {
    const query = new URLSearchParams(params).toString();
    const data = await baseClient(`${USERS_GET_ALL}?${query}`);
    return data;
  } catch (error) {
    throw new Error(`Failed to get users: ${error.message}`);
  }
}

/**
 * Get single user by ID
 * @param {string} id - User ID
 * @returns {Object} - user data
 */
export async function getUserById(id) {
  try {
    const data = await baseClient(USERS_GET_BY_ID.replace(':id', id));
    return data;
  } catch (error) {
    throw new Error(`Failed to get user: ${error.message}`);
  }
}

/**
 * Create new user
 * @param {Object} userData - {name, email, password, role}
 * @returns {Object} - created user
 */
export async function createUser(userData) {
  try {
    const data = await baseClient(USERS_CREATE, {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    return data;
  } catch (error) {
    throw new Error(`Failed to create user: ${error.message}`);
  }
}

/**
 * Update user by ID
 * @param {string} id - User ID
 * @param {Object} userData - updated data
 * @returns {Object} - updated user
 */
export async function updateUser(id, userData) {
  try {
    const data = await baseClient(USERS_UPDATE.replace(':id', id), {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
    return data;
  } catch (error) {
    throw new Error(`Failed to update user: ${error.message}`);
  }
}

/**
 * Delete user by ID
 * @param {string} id - User ID
 * @returns {Object} - success message
 */
export async function deleteUser(id) {
  try {
    const data = await baseClient(USERS_DELETE.replace(':id', id), {
      method: 'DELETE',
    });
    return data;
  } catch (error) {
    throw new Error(`Failed to delete user: ${error.message}`);
  }
}

// NOT IMPLEMENTED — backend endpoint not ready yet: GET /api/users/export
export async function exportUsers() {
  return null;
}

// NOT IMPLEMENTED — backend endpoint not ready yet: POST /api/users/bulk-delete
export async function bulkDeleteUsers(ids) {
  return null;
}