import { formatRelativeTime } from "../../../utils/formatRelativeTime.js";

// Turns one item from activityService.getRecentActivity into the two lines the
// Knowledge activity list shows. The wording is a UI decision, so it lives here
// and not in the service. Same idea as manager/teamMemberView.js.

/**
 * @param {Awaited<ReturnType<typeof import('../../../services/activityService.js').getRecentActivity>>[number]} item
 * @param {number} [now]  Injectable clock, so results are predictable in checks
 * @returns {{type: string, title: string, meta: string}}
 */
export default function toActivityView(item, now = Date.now()) {
  const title = {
    upload: `${item.document.title} was uploaded`,
    opened: `${item.document.title} was opened`,
    cited: `${item.document.title} was cited in an answer`,
  }[item.type];

  const when = formatRelativeTime(item.occurredAt, now) ?? "—";
  return { type: item.type, title, meta: `${item.department.name} • ${when}` };
}