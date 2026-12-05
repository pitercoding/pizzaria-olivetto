// Single source of truth for the restaurant opening hours.
// Used by the "Hours" section (display) and the reservation form (validation).

// Times are "HH:MM" strings. "24:00" means midnight at the end of that day.
// `days` uses JavaScript day numbers: 0 = Sunday, 1 = Monday, ..., 6 = Saturday.
export const OPENING_HOURS = [
  { label: "Segunda", days: [1], open: null, close: null },
  { label: "Ter - Qui", days: [2, 3, 4], open: "17:00", close: "23:00" },
  { label: "Sex - Sáb", days: [5, 6], open: "17:00", close: "24:00" },
  { label: "Domingo", days: [0], open: "12:00", close: "23:00" },
];

export const KITCHEN_NOTE = "A cozinha funciona até às 22:00.";
export const SUNDAY_LUNCH_NOTE = "Domingo 12:00-16:00: Almoço";

// Formats a time for display ("24:00" is shown as "00:00").
export function formatTime(time) {
  return time === "24:00" ? "00:00" : time;
}

// Today's date as YYYY-MM-DD in the user's local time zone.
// Do not use toISOString() for this: it converts to UTC and can return tomorrow.
export function toLocalISODate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Day of the week (0 = Sunday) for a YYYY-MM-DD string.
// Do not use new Date("YYYY-MM-DD") here: it is parsed as UTC and can
// return the previous day in time zones behind UTC, such as Brazil.
export function getDayOfWeek(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day).getDay();
}

// Long date in Portuguese for a YYYY-MM-DD string, e.g. "terça-feira, 8 de dezembro de 2026".
// Built from local date parts for the same reason as getDayOfWeek().
export function formatLongDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(year, month - 1, day));
}

// Opening hours for a YYYY-MM-DD date, or null when the restaurant is closed.
export function getHoursForDate(isoDate) {
  const dayOfWeek = getDayOfWeek(isoDate);
  const entry = OPENING_HOURS.find((item) => item.days.includes(dayOfWeek));
  if (!entry || !entry.open) return null;
  return { open: entry.open, close: entry.close };
}

// Checks a reservation time ("HH:MM") against the opening hours of a date.
// Returns { valid: true } or { valid: false, reason: "closed" | "outside-hours", open, close }.
export function validateReservationTime(isoDate, time) {
  const hours = getHoursForDate(isoDate);

  if (!hours) return { valid: false, reason: "closed" };

  if (time < hours.open || time > hours.close) {
    return { valid: false, reason: "outside-hours", ...hours };
  }

  return { valid: true };
}
