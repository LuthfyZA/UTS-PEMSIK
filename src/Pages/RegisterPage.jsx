import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    if (!nama || !email || !password) {
      alert("Mohon isi semua data!");
      return;
    }

    // Simpan data mahasiswa ke localStorage (mock database)
    const newUser = {
      nama,
      email,
      password,
      role: "mahasiswa",
    };

    // Ambil user sebelumnya dari localStorage (kalau ada)
    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];
    const emailExists = existingUsers.some((user) => user.email === email);

    if (emailExists) {
      alert("Email sudah terdaftar!");
      return;
    }

    // Tambahkan user baru ke daftar
    localStorage.setItem("users", JSON.stringify([...existingUsers, newUser]));

    alert("Pendaftaran berhasil! Silakan login.");
    navigate("/login");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-[380px]">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Daftar Akun Mahasiswa
        </h2>

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nama Lengkap
            </label>
            <input
              type="text"
              placeholder="Masukkan nama lengkap"
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Masukkan email"
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Masukkan password"
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition-all"
          >
            Daftar
          </button>

          <p className="text-center text-sm text-gray-600">
            Sudah punya akun?{" "}
            <a
              href="/login"
              className="text-blue-600 font-medium hover:underline"
            >
              Login di sini
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
