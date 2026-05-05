/*
 * ================================================================
 * FILE    : dashboard.api.js
 * RESOURCE: Dashboard
 * PURPOSE : Handles all HTTP calls related to dashboard data.
 *           Always import functions from api/index.js — never import
 *           this file directly in controllers or views.
 * ================================================================
 *
 * ENDPOINTS:
 *   METHOD   PATH                        DESCRIPTION
 *   ──────────────────────────────────────────────────────────────
 *   GET      /api/dashboard/stats        Get dashboard stats cards data
 *   GET      /api/dashboard/chart        Get chart data for usage over time
 *   GET      /api/dashboard/activity     Get recent activity data
 *
 * AUTH REQUIRED : Yes
 * TOKEN TYPE    : Bearer Token (auto-injected by api/config/baseClient.js)
 *
 * PLACEHOLDERS — not implemented yet, backend pending:
 *   None currently
 *
 * HOW TO ADD A NEW ENDPOINT:
 *   Step 1 — Add the URL constant in api/config/endpoints.js
 *   Step 2 — Write the async function below using the same pattern
 *   Step 3 — Export the function at the bottom of this file
 *   Step 4 — Add it to the exports in api/index.js
 * ================================================================
 */

import baseClient from './config/baseClient.js';
import { DASHBOARD_STATS, DASHBOARD_CHART, DASHBOARD_ACTIVITY } from './config/endpoints.js';

/**
 * Get dashboard stats cards data
 * @returns {Object} - {totalResources, activeServices, alerts, usagePercentage}
 */
export async function getDashboardStats() {
  try {
    const data = await baseClient(DASHBOARD_STATS);
    return data;
  } catch (error) {
    throw new Error(`Failed to get dashboard stats: ${error.message}`);
  }
}

/**
 * Get chart data for resource usage over last 30 days
 * @returns {Array} - array of data points
 */
export async function getChartData() {
  try {
    const data = await baseClient(DASHBOARD_CHART);
    return data;
  } catch (error) {
    throw new Error(`Failed to get chart data: ${error.message}`);
  }
}

/**
 * Get recent activity data
 * @returns {Array} - array of activity items
 */
export async function getRecentActivity() {
  try {
    const data = await baseClient(DASHBOARD_ACTIVITY);
    return data;
  } catch (error) {
    throw new Error(`Failed to get recent activity: ${error.message}`);
  }
}