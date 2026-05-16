import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserFormSchema, type UserFormValues } from "../schemas/user";

interface UseUserFormOptions {
  defaultValues?: Partial<UserFormValues>;
}

export function useUserForm({ defaultValues }: UseUserFormOptions = {}) {
  return useForm<UserFormValues>({
    resolver: zodResolver(UserFormSchema),
    defaultValues: {
      fullName: "",
      role: "MEMBER",
      dateOfBirth: "",
      ...defaultValues,
    },
    mode: "onBlur",
  });
}
