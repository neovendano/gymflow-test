import type { User } from "@gymflow/shared";
import { formatDob } from "@gymflow/shared";

interface Props {
  user: User;
  onClick: () => void;
}

const roleBadgeClass: Record<string, string> = {
  STAFF: "bg-blue-100 text-blue-700",
  MEMBER: "bg-green-100 text-green-700",
};

export default function UserListItem({ user, onClick }: Props) {
  return (
    <div
      onClick={onClick}
      className="flex flex-row items-center justify-between border border-gray-200 rounded-lg p-4 cursor-pointer hover:bg-gray-50 transition-colors"
    >
      <div className="flex flex-col gap-1 min-w-0">
        <span className="font-semibold text-gray-900 truncate">{user.fullName}</span>
        <span className="text-sm text-gray-500">
          {user.dateOfBirth ? formatDob(user.dateOfBirth) : "—"}
        </span>
      </div>
      <span
        className={`shrink-0 ml-3 text-xs font-medium px-2 py-1 rounded-full ${roleBadgeClass[user.role]}`}
      >
        {user.role}
      </span>
    </div>
  );
}
