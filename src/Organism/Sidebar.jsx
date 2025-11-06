import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Home, Users, LogOut, Settings } from "lucide-react";
import Swal from "sweetalert2";

export default function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    Swal.fire({
      title: "Yakin ingin logout?",
      text: "Anda akan keluar dari akun ini.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Ya, logout",
      cancelButtonText: "Batal",
    }).then((result) => {
      if (result.isConfirmed) {
        // Hapus data user dari localStorage/sessionStorage
        localStorage.removeItem("user");
        sessionStorage.clear();

        // Tampilkan notifikasi sukses
        Swal.fire({
          icon: "success",
          title: "Logout berhasil",
          text: "Anda telah keluar dari sistem.",
          showConfirmButton: false,
          timer: 1500,
        });

        // Redirect ke halaman login
        setTimeout(() => {
          navigate("/", { replace: true });
          window.location.reload();
        }, 1500);
      }
    });
  };

  const navClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2 mx-3 rounded-lg transition-all duration-200 ${
      isActive
        ? "bg-blue-600 text-white shadow-md"
        : "text-white/90 hover:bg-blue-500 hover:text-white"
    }`;

  return (
    <aside className="w-64 bg-blue-800 flex flex-col justify-between h-screen shadow-lg">
      {/* Bagian Atas */}
      <div>
        <div className="p-6 border-b border-blue-700">
          <h2 className="text-2xl font-bold text-white tracking-tight">Admin</h2>
        </div>

        <nav className="mt-4 flex flex-col gap-1">
          <NavLink to="/admin/dashboard" className={navClass}>
            <Home className="w-5 h-5" />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/admin/mahasiswa" className={navClass}>
            <Users className="w-5 h-5" />
            <span>Mahasiswa</span>
          </NavLink>
        </nav>
      </div>

      {/* Bagian Bawah */}
      <div className="p-4 border-t border-blue-700 space-y-3">
        <button
          className="flex items-center gap-2 text-white/70 hover:text-white px-3 py-2 rounded-md hover:bg-blue-700 w-full transition-all"
          title="Pengaturan"
        >
          <Settings className="w-5 h-5" />
          <span className="text-sm">Settings</span>
        </button>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-medium transition-all"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </aside>
  );
}
