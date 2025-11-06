import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "../Organism/Sidebar";
import Header from "../Organism/Header";
import Footer from "../Organism/Footer";

// ✅ Import helper notifikasi
import { showConfirm } from "../helpers/swalHelper.js";
import { showToastSuccess } from "../helpers/toastHelper.js";

export default function AdminLayout() {
  const navigate = useNavigate();

  // 🔹 Fungsi Logout dengan konfirmasi Swal
  const handleLogout = async () => {
    const confirm = await showConfirm(
      "Logout",
      "Apakah kamu yakin ingin keluar dari akun ini?"
    );

    if (confirm) {
      localStorage.removeItem("user"); // hapus sesi user
      showToastSuccess("Berhasil logout! Sampai jumpa lagi 👋");
      navigate("/login"); // arahkan ke halaman login
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar menerima fungsi logout */}
      <Sidebar onLogout={handleLogout} />

      <div className="flex flex-col flex-1">
        {/* Header menerima fungsi logout */}
        <Header onLogout={handleLogout} />

        <main className="flex-1 overflow-y-auto p-6 bg-gradient-to-br from-gray-50 to-gray-200">
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <Outlet />
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
