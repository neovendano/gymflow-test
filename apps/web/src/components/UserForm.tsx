import { Controller, useUserForm } from "@gymflow/shared";
import type { UserFormValues } from "@gymflow/shared";

interface Props {
  mode: "create" | "edit";
  defaultValues?: Partial<UserFormValues>;
  onSubmit: (data: UserFormValues) => void;
  onRemove?: () => void;
}

export default function UserForm({ mode, defaultValues, onSubmit, onRemove }: Props) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useUserForm({ defaultValues });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">Full Name</label>
        <input
          type="text"
          {...register("fullName")}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.fullName && (
          <span className="text-red-500 text-sm">{errors.fullName.message}</span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">Role</label>
        <Controller
          control={control}
          name="role"
          render={({ field }) => (
            <select
              {...field}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="MEMBER">Member</option>
              <option value="STAFF">Staff</option>
            </select>
          )}
        />
        {errors.role && (
          <span className="text-red-500 text-sm">{errors.role.message}</span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">Date of Birth</label>
        <input
          type="date"
          max={new Date().toISOString().split("T")[0]}
          {...register("dateOfBirth")}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.dateOfBirth && (
          <span className="text-red-500 text-sm">{errors.dateOfBirth.message}</span>
        )}
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
        >
          Save
        </button>
        {mode === "edit" && onRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors font-medium text-sm"
          >
            Remove User
          </button>
        )}
      </div>
    </form>
  );
}
