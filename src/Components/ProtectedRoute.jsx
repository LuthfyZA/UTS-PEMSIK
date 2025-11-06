import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, role }) {
  const user = JSON.parse(localStorage.getItem("user"));

  // Jika belum login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Jika login tapi role tidak sesuai
  if (role && user.role !== role) {
    return <Navigate to="/login" replace />;
  }

  // Jika semua sesuai
  return children;
}
