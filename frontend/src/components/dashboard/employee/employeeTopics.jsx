import { getDepartmentTheme } from "../../../config/departmentTheme.js";

// How many departments the card lists. The percentages still use ALL citations.
const MAX_TOPICS = 5;

/**
 * Data for RankedBarList: the departments whose documents EKA cited in the
 * employee's answers, most cited first. Percentages are calculated from the
 * counts, never typed. An empty list gives an honest empty card.
 * @param {{department: {id: string, name: string, colorKey: string, iconKey: string}, count: number}[]} rows
 */
export function buildTopicsChartData(rows) {
  const total = rows.reduce((sum, row) => sum + row.count, 0);

  const items = rows.slice(0, MAX_TOPICS).map(({ department, count }) => {
    const { Icon, color } = getDepartmentTheme(department.colorKey, department.iconKey);
    return {
      id: department.id,
      label: department.name,
      count,
      percent: Math.round((count / total) * 100),
      color,
      icon: <Icon size={14} strokeWidth={2} style={{ color }} />,
    };
  });

  return {
    title: "My Query Topics",
    subtext:
      total === 0
        ? "Ask EKA a question to see which departments it draws on."
        : "Departments whose documents EKA cited in your answers",
    badge: total === 0 ? undefined : `${total} Total Citations`,
    unit: "citations",
    items,
    footer:
      items.length === 0
        ? undefined
        : {
            label: "Top department:",
            highlight: `${items[0].label} (${items[0].percent}%)`,
            highlightColor: items[0].color,
          },
  };
}