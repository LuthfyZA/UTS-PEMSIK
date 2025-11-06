import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthLayout from "../Layout/AuthLayout.jsx";

// ✅ Import Helper Toast & Swal
import { showToastSuccess, showToastError } from "../helpers/toastHelper.js";
import { showSuccess, showError } from "../helpers/swalHelper.js";


export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Ambil data user dari localStorage (kalau ada)
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // User default
    const defaultUsers = [
      { email: "admin@gmail.com", password: "1234", role: "admin" },
      { email: "mahasiswa@gmail.com", password: "1234", role: "mahasiswa" },
    ];

    const allUsers = [...defaultUsers, ...users];

    // Simulasi delay seperti request ke server
    setTimeout(() => {
      const user = allUsers.find(
        (u) => u.email === email && u.password === password
      );

      if (user) {
        // Simpan user yang sedang login
        localStorage.setItem("user", JSON.stringify(user));

        // ✅ Notifikasi sukses
        showToastSuccess(`Login berhasil sebagai ${user.role}!`);
        showSuccess("Login Berhasil!", `Selamat datang, ${user.role}!`);

        // Arahkan ke dashboard sesuai role
        setTimeout(() => {
          if (user.role === "admin") navigate("/admin/dashboard");
          else if (user.role === "mahasiswa") navigate("/mahasiswa/dashboard");
        }, 1800);
      } else {
        // ❌ Notifikasi gagal
        showToastError("Email atau password salah!");
        showError("Login Gagal!", "Email atau password salah.");
      }

      setLoading(false);
    }, 1500);
  };

  return (
    <AuthLayout>
      <div className="bg-white w-[480px] min-h-[480px] shadow-xl p-8 border border-gray-200 flex flex-col justify-center rounded-xl">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Login
        </h2>

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Input Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Masukkan email"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Input Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Masukkan password"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Ingat Saya */}
          <div className="flex justify-between items-center text-sm text-gray-600">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-blue-600" />
              Ingat saya
            </label>
            <a href="#" className="text-blue-600 hover:underline">
              Lupa password?
            </a>
          </div>

          {/* Tombol Login */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full ${
              loading ? "bg-blue-400" : "bg-blue-600 hover:bg-blue-700"
            } text-white font-semibold py-2 rounded-lg shadow transition-all flex justify-center items-center gap-2`}
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Memproses...</span>
              </>
            ) : (
              "Login"
            )}
          </button>

          {/* Link ke Register */}
          <p className="text-center text-sm text-gray-600">
            Belum punya akun?{" "}
            <Link
              to="/register"
              className="text-blue-600 font-medium hover:underline"
            >
              Daftar
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
}
