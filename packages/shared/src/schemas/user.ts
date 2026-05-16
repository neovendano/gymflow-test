import { z } from "zod";

export const RoleEnum = z.enum(["STAFF", "MEMBER"]);
export type Role = z.infer<typeof RoleEnum>;

export const UserFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, "Min 3 characters")
    .max(50, "Max 50 characters"),
  role: RoleEnum,
  dateOfBirth: z
    .string()
    .optional()
    .transform((v) => (v === "" ? undefined : v))
    .refine(
      (v) => {
        if (v === undefined) return true;
        if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
        const [y, m, d] = v.split("-").map(Number);
        const date = new Date(y, m - 1, d);
        return (
          date.getFullYear() === y &&
          date.getMonth() === m - 1 &&
          date.getDate() === d
        );
      },
      "Must be ISO date (YYYY-MM-DD)"
    ),
});

export type UserFormValues = z.infer<typeof UserFormSchema>;

export interface User extends UserFormValues {
  id: string;
  createdAt: string;
  updatedAt: string;
}
