/*
 * ================================================================
 * FILE    : roles.api.js
 * RESOURCE: Roles
 * PURPOSE : Handles all HTTP calls related to roles.
 *           Always import functions from api/index.js — never import
 *           this file directly in controllers or views.
 * ================================================================
 *
 * ENDPOINTS:
 *   METHOD   PATH                        DESCRIPTION
 *   ──────────────────────────────────────────────────────────────
 *   GET      /api/roles                  Get all roles with pagination
 *   GET      /api/roles/:id              Get single role by ID
 *   POST     /api/roles                  Create new role
 *   PUT      /api/roles/:id              Update role by ID
 *   DELETE   /api/roles/:id              Delete role by ID
 *
 * AUTH REQUIRED : Yes
 * TOKEN TYPE    : Bearer Token (auto-injected by api/config/baseClient.js)
 *
 * PLACEHOLDERS — not implemented yet, backend pending:
 *   All endpoints
 *
 * HOW TO ADD A NEW ENDPOINT:
 *   Step 1 — Add the URL constant in api/config/endpoints.js
 *   Step 2 — Write the async function below using the same pattern
 *   Step 3 — Export the function at the bottom of this file
 *   Step 4 — Add it to the exports in api/index.js
 * ================================================================
 */

import baseClient from './config/baseClient.js';
import { ROLES_GET_ALL } from './config/endpoints.js';

// NOT IMPLEMENTED — backend endpoint not ready yet: GET /api/roles
export async function getAllRoles(params = {}) {
  return null;
}

// NOT IMPLEMENTED — backend endpoint not ready yet: GET /api/roles/:id
export async function getRoleById(id) {
  return null;
}

// NOT IMPLEMENTED — backend endpoint not ready yet: POST /api/roles
export async function createRole(roleData) {
  return null;
}

// NOT IMPLEMENTED — backend endpoint not ready yet: PUT /api/roles/:id
export async function updateRole(id, roleData) {
  return null;
}

// NOT IMPLEMENTED — backend endpoint not ready yet: DELETE /api/roles/:id
export async function deleteRole(id) {
  return null;
}