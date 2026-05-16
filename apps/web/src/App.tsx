import { Routes, Route, Navigate } from "react-router-dom";
import UsersListPage from "./pages/UsersListPage";
import UserFormPage from "./pages/UserFormPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/users" replace />} />
      <Route path="/users" element={<UsersListPage />} />
      <Route path="/users/new" element={<UserFormPage />} />
      <Route path="/users/:id/edit" element={<UserFormPage />} />
    </Routes>
  );
}
