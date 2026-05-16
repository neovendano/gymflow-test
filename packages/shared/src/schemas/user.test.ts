import { describe, it, expect } from "vitest";
import { UserFormSchema } from "./user";

const BASE = { fullName: "John Doe", role: "MEMBER" } as const;

function ok(input: unknown) {
  const result = UserFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  return result;
}

function fail(input: unknown, path: string, message: string) {
  const result = UserFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (!result.success) {
    const issue = result.error.issues.find((i) => i.path.join(".") === path);
    expect(issue?.message).toBe(message);
  }
}

describe("UserFormSchema", () => {
  describe("happy path", () => {
    it("minimal valid input", () => {
      ok(BASE);
    });

    it("with STAFF role and dateOfBirth", () => {
      ok({ fullName: "John Doe", role: "STAFF", dateOfBirth: "1990-01-01" });
    });
  });

  describe("fullName", () => {
    it("2 chars → fail Min 3 characters", () => {
      fail({ ...BASE, fullName: "ab" }, "fullName", "Min 3 characters");
    });

    it("3 chars → ok", () => {
      ok({ ...BASE, fullName: "abc" });
    });

    it("50 chars → ok", () => {
      ok({ ...BASE, fullName: "a".repeat(50) });
    });

    it("51 chars → fail Max 50 characters", () => {
      fail({ ...BASE, fullName: "a".repeat(51) }, "fullName", "Max 50 characters");
    });

    it('"  ab  " trimmed to 2 chars → fail Min 3 characters', () => {
      fail({ ...BASE, fullName: "  ab  " }, "fullName", "Min 3 characters");
    });
  });

  describe("role", () => {
    it('"ADMIN" → fail', () => {
      const result = UserFormSchema.safeParse({ ...BASE, role: "ADMIN" });
      expect(result.success).toBe(false);
    });

    it('"" → fail', () => {
      const result = UserFormSchema.safeParse({ ...BASE, role: "" });
      expect(result.success).toBe(false);
    });
  });

  describe("dateOfBirth", () => {
    it("undefined → ok", () => {
      ok({ ...BASE, dateOfBirth: undefined });
    });

    it('"" → ok and transforms to undefined', () => {
      const result = ok({ ...BASE, dateOfBirth: "" });
      if (result.success) {
        expect(result.data.dateOfBirth).toBeUndefined();
      }
    });

    it('"2000-01-01" → ok', () => {
      ok({ ...BASE, dateOfBirth: "2000-01-01" });
    });

    it('"not-a-date" → fail Must be ISO date', () => {
      fail(
        { ...BASE, dateOfBirth: "not-a-date" },
        "dateOfBirth",
        "Must be ISO date (YYYY-MM-DD)"
      );
    });

    it('"2000-13-01" invalid month → fail Must be ISO date', () => {
      fail(
        { ...BASE, dateOfBirth: "2000-13-01" },
        "dateOfBirth",
        "Must be ISO date (YYYY-MM-DD)"
      );
    });
  });
});
