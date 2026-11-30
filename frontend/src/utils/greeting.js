// Hero text for the dashboards. Both values are computed from the clock and the
// signed-in user, never typed into a file.

/**
 * "Good morning, Raza." Only the first name is used, and the hour of the day
 * (the viewer's local time) picks the greeting.
 * @param {string} fullName
 * @param {Date} [date]
 */
export function formatGreeting(fullName, date = new Date()) {
  const hour = date.getHours();
  const part = hour < 12 ? "morning" : hour < 17 ? "afternoon" : "evening";
  const firstName = fullName.trim().split(/\s+/)[0];
  return `Good ${part}, ${firstName}.`;
}

/**
 * "TUESDAY, 24 NOVEMBER". Built from two parts so the comma is the same in every
 * browser; some locales leave it out of a single weekday + date format.
 * @param {Date} [date]
 */
export function formatHeroDate(date = new Date()) {
  const weekday = date.toLocaleDateString("en-GB", { weekday: "long" });
  const dayMonth = date.toLocaleDateString("en-GB", { day: "numeric", month: "long" });
  return `${weekday}, ${dayMonth}`.toUpperCase();
}