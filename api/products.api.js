/*
 * ================================================================
 * FILE    : products.api.js
 * RESOURCE: Products
 * PURPOSE : Handles all HTTP calls related to products.
 *           Always import functions from api/index.js — never import
 *           this file directly in controllers or views.
 * ================================================================
 *
 * ENDPOINTS:
 *   METHOD   PATH                        DESCRIPTION
 *   ──────────────────────────────────────────────────────────────
 *   GET      /api/products               Get all products with pagination
 *   GET      /api/products/:id           Get single product by ID
 *   POST     /api/products               Create new product
 *   PUT      /api/products/:id           Update product by ID
 *   DELETE   /api/products/:id           Delete product by ID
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
import { PRODUCTS_GET_ALL } from './config/endpoints.js';

// NOT IMPLEMENTED — backend endpoint not ready yet: GET /api/products
export async function getAllProducts(params = {}) {
  return null;
}

// NOT IMPLEMENTED — backend endpoint not ready yet: GET /api/products/:id
export async function getProductById(id) {
  return null;
}

// NOT IMPLEMENTED — backend endpoint not ready yet: POST /api/products
export async function createProduct(productData) {
  return null;
}

// NOT IMPLEMENTED — backend endpoint not ready yet: PUT /api/products/:id
export async function updateProduct(id, productData) {
  return null;
}

// NOT IMPLEMENTED — backend endpoint not ready yet: DELETE /api/products/:id
export async function deleteProduct(id) {
  return null;
}