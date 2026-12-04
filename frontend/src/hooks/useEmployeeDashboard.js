import { getMyBookmarks } from "../services/bookmarkService.js";
import { getMyUsage } from "../services/usageService.js";
import useApi from "./useApi.js";

// Everything the employee overview cards and charts need, for the signed-in
// employee only. Returns { data: { usage, bookmarks }, loading, error, reload }:
//   usage      the user's own daily series (queries, searches, documents opened)
//   bookmarks  the user's saved documents
// The hook returns the raw service results. The page turns them into card
// values and chart data with small helpers, so the numbers are never stored.
// The two calls do not depend on each other, so they run in parallel.
export default function useEmployeeDashboard() {
  return useApi(async () => {
    const [usage, bookmarks] = await Promise.all([getMyUsage(), getMyBookmarks()]);
    return { usage, bookmarks };
  });
}