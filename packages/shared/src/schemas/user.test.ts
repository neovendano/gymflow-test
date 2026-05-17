import { describe, it, expect } from "vitest";
import { UserFormSchema } from "./user";

const base = { fullName: "John Doe", role: "MEMBER" as const, dateOfBirth: "2000-01-01" };

describe("UserFormSchema", () => {
  it("happy path: accepts valid input", () => {
    expect(UserFormSchema.safeParse(base).success).toBe(true);
  });

  describe("fullName", () => {
    it("rejects 2-char name", () => {
      const r = UserFormSchema.safeParse({ ...base, fullName: "ab" });
      expect(r.success).toBe(false);
      if (!r.success) expect(r.error.issues.length).toBeGreaterThan(0);
    });

    it("accepts 3-char name", () => {
      expect(UserFormSchema.safeParse({ ...base, fullName: "abc" }).success).toBe(true);
    });

    it("accepts 50-char name", () => {
      expect(UserFormSchema.safeParse({ ...base, fullName: "a".repeat(50) }).success).toBe(true);
    });

    it("rejects 51-char name", () => {
      const r = UserFormSchema.safeParse({ ...base, fullName: "a".repeat(51) });
      expect(r.success).toBe(false);
      if (!r.success) expect(r.error.issues.length).toBeGreaterThan(0);
    });

    it('trims whitespace: "  John  " → "John"', () => {
      const r = UserFormSchema.safeParse({ ...base, fullName: "  John  " });
      expect(r.success).toBe(true);
      if (r.success) expect(r.data.fullName).toBe("John");
    });
  });

  describe("role", () => {
    it("rejects ADMIN", () => {
      const r = UserFormSchema.safeParse({ fullName: "John Doe", role: "ADMIN", dateOfBirth: "2000-01-01" });
      expect(r.success).toBe(false);
      if (!r.success) expect(r.error.issues.length).toBeGreaterThan(0);
    });

    it("accepts STAFF", () => {
      expect(UserFormSchema.safeParse({ ...base, role: "STAFF" }).success).toBe(true);
    });

    it("accepts MEMBER", () => {
      expect(UserFormSchema.safeParse({ ...base, role: "MEMBER" }).success).toBe(true);
    });
  });

  describe("dateOfBirth", () => {
    it("accepts undefined (field omitted)", () => {
      expect(UserFormSchema.safeParse({ fullName: "John Doe", role: "MEMBER" }).success).toBe(true);
    });

    it('accepts "" and transforms to undefined', () => {
      const r = UserFormSchema.safeParse({ ...base, dateOfBirth: "" });
      expect(r.success).toBe(true);
      if (r.success) expect(r.data.dateOfBirth).toBeUndefined();
    });

    it("accepts valid ISO date", () => {
      expect(UserFormSchema.safeParse({ ...base, dateOfBirth: "2000-01-01" }).success).toBe(true);
    });

    it("rejects non-date string", () => {
      const r = UserFormSchema.safeParse({ ...base, dateOfBirth: "not-a-date" });
      expect(r.success).toBe(false);
      if (!r.success) expect(r.error.issues.length).toBeGreaterThan(0);
    });
  });
});
