import { useNavigate, useParams, Navigate } from "react-router-dom";
import { motion } from "motion/react";
import { useUsersStore } from "@gymflow/shared";
import type { UserFormValues } from "@gymflow/shared";
import UserForm from "../components/UserForm";

export default function UserFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const create = useUsersStore((state) => state.create);
  const update = useUsersStore((state) => state.update);
  const remove = useUsersStore((state) => state.remove);
  const getById = useUsersStore((state) => state.getById);

  const user = id ? getById(id) : undefined;

  if (isEdit && !user) {
    return <Navigate to="/users" replace />;
  }

  const handleSubmit = (data: UserFormValues) => {
    if (isEdit && id) {
      update(id, data);
    } else {
      create(data);
    }
    navigate("/users");
  };

  const handleRemove = () => {
    if (id) {
      remove(id);
      navigate("/users");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.15 }}
      className="min-h-screen bg-gray-50 px-4 py-8"
    >
      <div className="w-full max-w-xl mx-auto bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h1 className="text-xl font-bold text-gray-900 mb-6">
          {isEdit ? "Edit User" : "New User"}
        </h1>
        <UserForm
          mode={isEdit ? "edit" : "create"}
          defaultValues={user}
          onSubmit={handleSubmit}
          onRemove={isEdit ? handleRemove : undefined}
        />
      </div>
    </motion.div>
  );
}
