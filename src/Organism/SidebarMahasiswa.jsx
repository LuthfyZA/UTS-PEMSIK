import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Home, User, LogOut } from "lucide-react";

export default function SidebarMahasiswa() {
  const navigate = useNavigate();

  // Fungsi logout
  const handleLogout = () => {
    if (confirm("Apakah kamu yakin ingin logout?")) {
      localStorage.removeItem("user");
      navigate("/login");
    }
  };

  return (
    <aside className="w-64 bg-blue-600 text-white p-6 flex flex-col justify-between">
      {/* 🔹 Menu atas */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Mahasiswa</h2>

        <nav className="flex flex-col gap-3">
          <NavLink
            to="/mahasiswa/dashboard"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md transition ${
                isActive ? "bg-blue-500" : "hover:bg-blue-700"
              }`
            }
          >
            <Home size={18} />
            Dashboard
          </NavLink>

          <NavLink
            to="/mahasiswa/profil"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md transition ${
                isActive ? "bg-blue-500" : "hover:bg-blue-700"
              }`
            }
          >
            <User size={18} />
            Profil
          </NavLink>
        </nav>
      </div>

      {/* 🔹 Tombol Logout di bawah */}
      <button
        onClick={handleLogout}
        className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-md mt-6 transition-all"
      >
        <LogOut size={18} />
        Logout
      </button>
    </aside>
  );
}
