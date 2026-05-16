import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { useUsersStore, formatDob } from "@gymflow/shared";
import UserListItem from "../components/UserListItem";

const roleBadgeClass: Record<string, string> = {
  STAFF: "bg-blue-100 text-blue-700",
  MEMBER: "bg-green-100 text-green-700",
};

export default function UsersListPage() {
  const navigate = useNavigate();
  const users = useUsersStore((state) => state.users);

  if (users.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4 text-center px-4">
        <p className="text-gray-500 text-lg">No users yet</p>
        <button
          onClick={() => navigate("/users/new")}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
        >
          Add first user
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Users</h1>
        <button
          onClick={() => navigate("/users/new")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
        >
          New user
        </button>
      </div>

      <div className="flex flex-col gap-3 md:hidden">
        <AnimatePresence initial={false}>
          {users.map((user) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
            >
              <UserListItem
                user={user}
                onClick={() => navigate(`/users/${user.id}/edit`)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="hidden md:block">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-left text-gray-500">
              <th className="pb-3 pr-6 font-medium">Name</th>
              <th className="pb-3 pr-6 font-medium">Role</th>
              <th className="pb-3 pr-6 font-medium">Date of Birth</th>
              <th className="pb-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {users.map((user) => (
                <motion.tr
                  key={user.id}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => navigate(`/users/${user.id}/edit`)}
                  className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <td className="py-3 pr-6 font-medium text-gray-900">{user.fullName}</td>
                  <td className="py-3 pr-6">
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full ${roleBadgeClass[user.role]}`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="py-3 pr-6 text-gray-600">
                    {user.dateOfBirth ? formatDob(user.dateOfBirth) : "—"}
                  </td>
                  <td className="py-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/users/${user.id}/edit`);
                      }}
                      className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
                    >
                      Edit
                    </button>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
}
