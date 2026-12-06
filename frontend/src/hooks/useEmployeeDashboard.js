import { getMyCitedDepartments } from "../services/activityService.js";
import { getMyBookmarks } from "../services/bookmarkService.js";
import { getMyUsage } from "../services/usageService.js";
import { getCurrentUser } from "../services/userService.js";
import useApi from "./useApi.js";

// Everything the employee overview needs, for the signed-in employee only.
// Returns { data: { user, usage, bookmarks, topics }, loading, error, reload }:
//   user       the signed-in user (the hero greeting uses the name)
//   usage      the user's own daily series (queries, searches, documents opened)
//   bookmarks  the user's saved documents
//   topics     departments whose documents EKA cited for this user, with counts
// The hook returns the raw service results. The page turns them into card
// values and chart data with small helpers, so the numbers are never stored.
// The four calls do not depend on each other, so they run in parallel.
export default function useEmployeeDashboard() {
  return useApi(async () => {
    const [user, usage, bookmarks, topics] = await Promise.all([
      getCurrentUser(),
      getMyUsage(),
      getMyBookmarks(),
      getMyCitedDepartments(),
    ]);
    return { user, usage, bookmarks, topics };
  });
}