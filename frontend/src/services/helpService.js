import { delay, clone, ServiceError } from "./mockHelpers.js";
import {
  ARTICLES,
  CATEGORIES,
  TOPICS,
  WELCOME_IDS,
  DEFAULT_JUMP_IDS,
  GUIDED_LINKS,
  QUICK_ACTIONS,
  SUPPORT_EMAIL,
} from "../config/helpContent.js";

// MOCK service for Help & Support. Phase C: each function becomes an HTTP call
// (GET /help/content, PUT /help/articles/{id}/vote) and config/helpContent.js is deleted.
// Helpful votes are saved in localStorage here, because there is no backend table for them yet.

const VOTES_KEY = "eka-help-votes";

function readVotes() {
  try {
    return JSON.parse(localStorage.getItem(VOTES_KEY)) ?? {};
  } catch {
    return {}; // unreadable or unavailable storage: start empty
  }
}

function writeVotes(votes) {
  try {
    localStorage.setItem(VOTES_KEY, JSON.stringify(votes));
  } catch {
    // storage full or unavailable: the vote just will not survive a refresh
  }
}

// Role-specific wording replaces the base article fields (body, actions).
function forRole(article, role) {
  const { byRole, ...base } = article;
  return { ...base, ...(byRole?.[role] ?? {}) };
}

/**
 * Everything the Help & Support page needs, for the current role.
 * @param {"Admin"|"Manager"|"Employee"} role
 */
export async function getHelpContent(role) {
  await delay();
  return clone({
    articles: ARTICLES.map((article) => forRole(article, role)),
    categories: CATEGORIES,
    topics: TOPICS,
    welcomeIds: WELCOME_IDS,
    jumpIds: DEFAULT_JUMP_IDS,
    guidedLinks: GUIDED_LINKS,
    quickActions: QUICK_ACTIONS,
    supportEmail: SUPPORT_EMAIL,
    votes: readVotes(),
  });
}

/**
 * Save (or clear, with null) the "Was this helpful?" vote for one article.
 * @param {string} articleId
 * @param {"yes"|"no"|null} vote
 */
export async function saveHelpVote(articleId, vote) {
  if (!ARTICLES.some((a) => a.id === articleId)) {
    throw new ServiceError(404, "Help article not found");
  }
  if (vote !== null && vote !== "yes" && vote !== "no") {
    throw new ServiceError(422, "Vote must be yes, no or null");
  }
  const votes = readVotes();
  if (vote) votes[articleId] = vote;
  else delete votes[articleId];
  writeVotes(votes);
  return { articleId, vote };
}