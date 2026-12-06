import { getRecentActivity } from "../services/activityService.js";
import { getDepartments } from "../services/departmentService.js";
import { getDocuments } from "../services/documentService.js";
import { getStorageSummary } from "../services/storageService.js";
import { getOrganizationUsage } from "../services/usageService.js";
import { getCurrentUser, getUsers } from "../services/userService.js";
import useApi from "./useApi.js";

// The mock holds a few dozen documents. A real backend would answer "how many
// were added in 30 days" with a count endpoint instead of loading the rows.
const DOCUMENT_LIMIT = 100;

// How many items the Knowledge activity card shows.
const ACTIVITY_LIMIT = 3;

// Everything the admin overview cards need. Returns
// { data: { user, readyDocuments, usage, storage }, loading, error, reload }:
//   users           active users, so usage rows can be split by role and department
//   departments     all departments (names for the busiest-department card)
//   readyDocuments  { total, items } of documents with status "ready"
//   usage           one row per active user (the admin included)
//   storage         { usedBytes, quotaBytes }
//   activity        the newest uploads, opens and citations (no person named)
//   users           active users, so usage rows can be split by role
// Nothing is stored on the page: when the backend arrives, only the services
// change. The four calls do not depend on each other, so they run in parallel.
export default function useAdminDashboard() {
  return useApi(async () => {
    const [user, readyDocuments, usage, storage, activity, users, departments] =
      await Promise.all([
        getCurrentUser(),
        getDocuments({ status: "ready", limit: DOCUMENT_LIMIT }),
        getOrganizationUsage(),
        getStorageSummary(),
        getRecentActivity({ limit: ACTIVITY_LIMIT }),
        getUsers({ status: "active" }),
        getDepartments(),
      ]);
    return {
      user,
      readyDocuments,
      usage,
      storage,
      activity,
      users,
      departments,
    };
    return { user, readyDocuments, usage, storage, activity, users };
  });
}
