import { canReadDocument } from '../utils/canReadDocument.js';
import { db } from './mockDb.js';
import { clone, delay, ServiceError } from './mockHelpers.js';
import { getMockCurrentUser } from './mockSession.js';

// Blueprint 4.8: cited / opened counts over the last N days, grouped by document.
export async function getDocumentActivityCounts({ days = 30 } = {}) {
  const since = Date.now() - days * 86400000;
  const counts = {};
  for (const e of db.activityEvents) { // CHECK: table name in mockDb.js
    if (!e.documentId || Date.parse(e.occurredAt) < since) continue;
    const c = (counts[e.documentId] ??= { cited: 0, viewed: 0 });
    if (e.type === 'cited') c.cited += 1;
    else if (e.type === 'opened') c.viewed += 1;
  }
  return counts;
}


// GET /activity/recent?limit=   (admin only; a new endpoint, not in blueprint section 11 yet)
// The newest things that happened to documents: uploads (from documents.uploadedAt)
// plus "opened" and "cited" events, newest first. No item names a person, and
// question_unanswered events (raw question text) never leave this file
// (blueprint 4.8). Archived documents are left out, like in every list.
// The response embeds names only (like the collection response in 10.2), so a
// page can show it without joining lists.
/**
 * @param {{limit?: number}} [options]
 * @returns {Promise<{type: 'upload'|'opened'|'cited', occurredAt: string,
 *   document: {id: string, title: string},
 *   department: {id: string, name: string}}[]>}
 */
export async function getRecentActivity({ limit = 5 } = {}) {
  await delay();
  const user = getMockCurrentUser();
  if (user.role !== 'admin') throw new ServiceError(403, 'Only the admin can view recent activity');

  const documentById = new Map(db.documents.map((d) => [d.id, d]));

  const uploads = db.documents.map((doc) => ({
    type: 'upload',
    occurredAt: doc.uploadedAt,
    documentId: doc.id,
  }));
  const events = db.activityEvents
    .filter((e) => e.type === 'opened' || e.type === 'cited')
    .map((e) => ({ type: e.type, occurredAt: e.occurredAt, documentId: e.documentId }));

  const newest = [...uploads, ...events]
    .filter((item) => {
      const doc = documentById.get(item.documentId);
      return doc && !doc.archivedAt && canReadDocument(user, doc);
    })
    .sort((a, b) => b.occurredAt.localeCompare(a.occurredAt) || a.documentId.localeCompare(b.documentId))
    .slice(0, limit);

  return clone(
    newest.map((item) => {
      const doc = documentById.get(item.documentId);
      const department = db.departments.find((d) => d.id === doc.departmentId);
      return {
        type: item.type,
        occurredAt: item.occurredAt,
        document: { id: doc.id, title: doc.title },
        department: { id: department?.id ?? doc.departmentId, name: department?.name ?? '—' },
      };
    }),
  );
}