/*
 * ================================================================
 * FILE    : notifications.api.js
 * RESOURCE: Notifications
 * PURPOSE : Handles all HTTP calls related to notifications.
 *           Always import functions from api/index.js — never import
 *           this file directly in controllers or views.
 * ================================================================
 *
 * ENDPOINTS:
 *   METHOD   PATH                        DESCRIPTION
 *   ──────────────────────────────────────────────────────────────
 *   GET      /api/notifications          Get all notifications with pagination
 *   GET      /api/notifications/:id      Get single notification by ID
 *   POST     /api/notifications          Create new notification
 *   PUT      /api/notifications/:id      Update notification by ID
 *   DELETE   /api/notifications/:id      Delete notification by ID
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
import { NOTIFICATIONS_GET_ALL } from './config/endpoints.js';

// NOT IMPLEMENTED — backend endpoint not ready yet: GET /api/notifications
export async function getAllNotifications(params = {}) {
  return null;
}

// NOT IMPLEMENTED — backend endpoint not ready yet: GET /api/notifications/:id
export async function getNotificationById(id) {
  return null;
}

// NOT IMPLEMENTED — backend endpoint not ready yet: POST /api/notifications
export async function createNotification(notificationData) {
  return null;
}

// NOT IMPLEMENTED — backend endpoint not ready yet: PUT /api/notifications/:id
export async function updateNotification(id, notificationData) {
  return null;
}

// NOT IMPLEMENTED — backend endpoint not ready yet: DELETE /api/notifications/:id
export async function deleteNotification(id) {
  return null;
}