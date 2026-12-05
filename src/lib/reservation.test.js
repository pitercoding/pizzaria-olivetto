import { describe, it, expect } from "vitest";
import { validateReservation, MAX_GUESTS } from "./reservation";

const limits = { minDate: "2026-12-04", maxDate: "2027-02-04" };

// A valid reservation on a Tuesday evening
const valid = {
  name: "Racha Cuca",
  email: "racha.cuca@example.com",
  phone: "(21) 99999-1234",
  date: "2026-12-08",
  time: "19:00",
  guests: "4",
  message: "",
};

const check = (changes) => validateReservation({ ...valid, ...changes }, limits);

describe("validateReservation", () => {
  it("accepts a valid reservation", () => {
    expect(check({})).toEqual({});
  });

  it("requires every field except the message", () => {
    const empty = {
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      guests: "",
      message: "",
    };
    expect(Object.keys(validateReservation(empty, limits))).toEqual([
      "name",
      "email",
      "phone",
      "date",
      "time",
      "guests",
    ]);
  });

  describe("name", () => {
    it("rejects blank names and names with digits", () => {
      expect(check({ name: "   " }).name).toBeDefined();
      expect(check({ name: "Quase Nada 2" }).name).toBeDefined();
    });

    it("accepts accents, hyphens and apostrophes", () => {
      expect(check({ name: "Maria-Clara D'Ávila" }).name).toBeUndefined();
    });
  });

  describe("email", () => {
    it("accepts any domain", () => {
      expect(check({ email: "poucas@minhaempresa.com.br" }).email).toBeUndefined();
    });

    it("rejects malformed addresses", () => {
      expect(check({ email: "tripa@" }).email).toBeDefined();
      expect(check({ email: "tripa seca@example.com" }).email).toBeDefined();
    });
  });

  describe("phone", () => {
    it("accepts 8 and 9 digit numbers with area code", () => {
      expect(check({ phone: "(21) 99999-1234" }).phone).toBeUndefined();
      expect(check({ phone: "(21)3333-1234" }).phone).toBeUndefined();
    });

    it("rejects numbers without the expected format", () => {
      expect(check({ phone: "21999991234" }).phone).toBeDefined();
    });
  });

  describe("date", () => {
    it("accepts today and the last allowed day", () => {
      expect(check({ date: limits.minDate, time: "" }).date).toBeUndefined();
      expect(check({ date: limits.maxDate, time: "" }).date).toBeUndefined();
    });

    it("rejects past dates and dates too far ahead", () => {
      expect(check({ date: "2026-12-03" }).date).toBeDefined();
      expect(check({ date: "2027-02-05" }).date).toBeDefined();
    });

    it("does not check the limits before they are known", () => {
      const errors = validateReservation(
        { ...valid, date: "2020-01-01" },
        { minDate: null, maxDate: null }
      );
      expect(errors.date).toBeUndefined();
    });
  });

  describe("time", () => {
    it("reports closed days", () => {
      expect(check({ date: "2026-12-07" }).time).toMatch(/fechados/);
    });

    it("reports the opening hours when the time is outside them", () => {
      expect(check({ time: "23:30" }).time).toMatch(/17:00 e 23:00/);
    });

    it("shows midnight as 00:00 in the message", () => {
      expect(check({ date: "2026-12-11", time: "10:00" }).time).toMatch(
        /17:00 e 00:00/
      );
    });

    it("accepts late reservations on Friday", () => {
      expect(check({ date: "2026-12-11", time: "23:30" }).time).toBeUndefined();
    });

    it("does not report an hours error when the date itself is invalid", () => {
      const errors = check({ date: "2026-12-03", time: "03:00" });
      expect(errors.date).toBeDefined();
      expect(errors.time).toBeUndefined();
    });
  });

  describe("guests", () => {
    it("accepts 1 to the maximum number of guests", () => {
      expect(check({ guests: "1" }).guests).toBeUndefined();
      expect(check({ guests: String(MAX_GUESTS) }).guests).toBeUndefined();
    });

    it("rejects zero, too many and fractional values", () => {
      expect(check({ guests: "0" }).guests).toBeDefined();
      expect(check({ guests: String(MAX_GUESTS + 1) }).guests).toBeDefined();
      expect(check({ guests: "2.5" }).guests).toBeDefined();
    });
  });
});
