/*
 * ================================================================
 * FILE    : reports.api.js
 * RESOURCE: Reports
 * PURPOSE : Handles all HTTP calls related to reports.
 *           Always import functions from api/index.js — never import
 *           this file directly in controllers or views.
 * ================================================================
 *
 * ENDPOINTS:
 *   METHOD   PATH                        DESCRIPTION
 *   ──────────────────────────────────────────────────────────────
 *   GET      /api/reports                Get all reports with pagination
 *   GET      /api/reports/:id            Get single report by ID
 *   POST     /api/reports                Create new report
 *   PUT      /api/reports/:id            Update report by ID
 *   DELETE   /api/reports/:id            Delete report by ID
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
import { REPORTS_GET_ALL } from './config/endpoints.js';

// NOT IMPLEMENTED — backend endpoint not ready yet: GET /api/reports
export async function getAllReports(params = {}) {
  return null;
}

// NOT IMPLEMENTED — backend endpoint not ready yet: GET /api/reports/:id
export async function getReportById(id) {
  return null;
}

// NOT IMPLEMENTED — backend endpoint not ready yet: POST /api/reports
export async function createReport(reportData) {
  return null;
}

// NOT IMPLEMENTED — backend endpoint not ready yet: PUT /api/reports/:id
export async function updateReport(id, reportData) {
  return null;
}

// NOT IMPLEMENTED — backend endpoint not ready yet: DELETE /api/reports/:id
export async function deleteReport(id) {
  return null;
}