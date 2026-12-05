import { describe, it, expect } from "vitest";
import {
  OPENING_HOURS,
  formatLongDate,
  formatTime,
  getDayOfWeek,
  getHoursForDate,
  toLocalISODate,
  validateReservationTime,
} from "./hours";

// 2026-12-07 is a Monday
const MONDAY = "2026-12-07";
const TUESDAY = "2026-12-08";
const FRIDAY = "2026-12-11";
const SATURDAY = "2026-12-12";
const SUNDAY = "2026-12-13";

describe("test environment", () => {
  it("runs in a time zone behind UTC, where the original date bugs appear", () => {
    expect(new Date(2026, 11, 4).getTimezoneOffset()).toBe(180);
  });
});

describe("toLocalISODate", () => {
  it("returns the local date at night, when UTC is already the next day", () => {
    // 22:30 in Brazil is 01:30 UTC of the next day
    expect(toLocalISODate(new Date(2026, 11, 4, 22, 30))).toBe("2026-12-04");
  });

  it("pads month and day", () => {
    expect(toLocalISODate(new Date(2027, 0, 5, 10, 0))).toBe("2027-01-05");
  });
});

describe("getDayOfWeek", () => {
  it("does not shift the day when parsing a date string", () => {
    expect(getDayOfWeek(MONDAY)).toBe(1);
    expect(getDayOfWeek(SUNDAY)).toBe(0);
    expect(getDayOfWeek(SATURDAY)).toBe(6);
  });
});

describe("getHoursForDate", () => {
  it("returns null on Mondays", () => {
    expect(getHoursForDate(MONDAY)).toBeNull();
  });

  it("returns the opening hours of each group of days", () => {
    expect(getHoursForDate(TUESDAY)).toEqual({ open: "17:00", close: "23:00" });
    expect(getHoursForDate(FRIDAY)).toEqual({ open: "17:00", close: "24:00" });
    expect(getHoursForDate(SUNDAY)).toEqual({ open: "12:00", close: "23:00" });
  });

  it("covers every day of the week exactly once", () => {
    const days = OPENING_HOURS.flatMap((entry) => entry.days).sort();
    expect(days).toEqual([0, 1, 2, 3, 4, 5, 6]);
  });
});

describe("validateReservationTime", () => {
  it("rejects any time on a closed day", () => {
    expect(validateReservationTime(MONDAY, "19:00")).toEqual({
      valid: false,
      reason: "closed",
    });
  });

  it("accepts times from opening to closing, inclusive", () => {
    expect(validateReservationTime(TUESDAY, "17:00").valid).toBe(true);
    expect(validateReservationTime(TUESDAY, "23:00").valid).toBe(true);
  });

  it("rejects times outside the opening hours and reports the limits", () => {
    expect(validateReservationTime(TUESDAY, "16:59")).toEqual({
      valid: false,
      reason: "outside-hours",
      open: "17:00",
      close: "23:00",
    });
    expect(validateReservationTime(TUESDAY, "23:01").valid).toBe(false);
  });

  it("accepts late reservations on Friday and Saturday (close at midnight)", () => {
    expect(validateReservationTime(FRIDAY, "23:59").valid).toBe(true);
    expect(validateReservationTime(SATURDAY, "23:30").valid).toBe(true);
  });

  it("opens earlier on Sunday", () => {
    expect(validateReservationTime(SUNDAY, "12:00").valid).toBe(true);
    expect(validateReservationTime(SUNDAY, "11:59").valid).toBe(false);
  });
});

describe("formatTime", () => {
  it("shows midnight as 00:00 and leaves other times unchanged", () => {
    expect(formatTime("24:00")).toBe("00:00");
    expect(formatTime("17:00")).toBe("17:00");
  });
});

describe("formatLongDate", () => {
  it("writes the date in Portuguese using the local calendar day", () => {
    // new Date("2026-12-08") would be parsed as UTC and show Monday in Brazil
    expect(formatLongDate(TUESDAY)).toBe("terça-feira, 8 de dezembro de 2026");
    expect(formatLongDate(SUNDAY)).toBe("domingo, 13 de dezembro de 2026");
  });
});
