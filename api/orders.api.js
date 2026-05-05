/*
 * ================================================================
 * FILE    : orders.api.js
 * RESOURCE: Orders
 * PURPOSE : Handles all HTTP calls related to orders.
 *           Always import functions from api/index.js — never import
 *           this file directly in controllers or views.
 * ================================================================
 *
 * ENDPOINTS:
 *   METHOD   PATH                        DESCRIPTION
 *   ──────────────────────────────────────────────────────────────
 *   GET      /api/orders                 Get all orders with pagination
 *   GET      /api/orders/:id             Get single order by ID
 *   POST     /api/orders                 Create new order
 *   PUT      /api/orders/:id             Update order by ID
 *   DELETE   /api/orders/:id             Delete order by ID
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
import { ORDERS_GET_ALL } from './config/endpoints.js';

// NOT IMPLEMENTED — backend endpoint not ready yet: GET /api/orders
export async function getAllOrders(params = {}) {
  return null;
}

// NOT IMPLEMENTED — backend endpoint not ready yet: GET /api/orders/:id
export async function getOrderById(id) {
  return null;
}

// NOT IMPLEMENTED — backend endpoint not ready yet: POST /api/orders
export async function createOrder(orderData) {
  return null;
}

// NOT IMPLEMENTED — backend endpoint not ready yet: PUT /api/orders/:id
export async function updateOrder(id, orderData) {
  return null;
}

// NOT IMPLEMENTED — backend endpoint not ready yet: DELETE /api/orders/:id
export async function deleteOrder(id) {
  return null;
}