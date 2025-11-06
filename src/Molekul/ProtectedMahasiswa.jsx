import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedMahasiswa() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <Navigate to="/" />;
  }

  if (user.role !== "mahasiswa") {
    return <Navigate to="/admin/dashboard" />;
  }

  return <Outlet />;
}
