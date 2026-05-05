/*
 * ================================================================
 * FILE    : settings.api.js
 * RESOURCE: Settings
 * PURPOSE : Handles all HTTP calls related to settings.
 *           Always import functions from api/index.js — never import
 *           this file directly in controllers or views.
 * ================================================================
 *
 * ENDPOINTS:
 *   METHOD   PATH                        DESCRIPTION
 *   ──────────────────────────────────────────────────────────────
 *   GET      /api/settings               Get all settings
 *   PUT      /api/settings               Update settings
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
import { SETTINGS_GET } from './config/endpoints.js';

// NOT IMPLEMENTED — backend endpoint not ready yet: GET /api/settings
export async function getSettings() {
  return null;
}

// NOT IMPLEMENTED — backend endpoint not ready yet: PUT /api/settings
export async function updateSettings(settingsData) {
  return null;
}