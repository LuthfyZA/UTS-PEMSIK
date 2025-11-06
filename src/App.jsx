import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// ===================== AUTH PAGES =====================
import LoginPage from "./Pages/LoginPage.jsx";
import RegisterPage from "./Pages/RegisterPage.jsx";

// ===================== ADMIN SECTION =====================
import AdminLayout from "./Layout/AdminLayout.jsx";
import DashboardPage from "./Pages/Admin/DashboardPage.jsx";
import Mahasiswa from "./Pages/Admin/Mahasiswa.jsx";
import DetailMahasiswaPage from "./Pages/Admin/DetailMahasiswaPage.jsx";
import ProtectedRoute from "./Molekul/ProtectedRoute.jsx";

// ===================== MAHASISWA SECTION =====================
import MahasiswaLayout from "./Layout/MahasiswaLayout.jsx";
import DashboardMahasiswa from "./Pages/Mahasiswa/DashboardMahasiswa.jsx";
import ProfilMahasiswa from "./Pages/Mahasiswa/ProfilMahasiswa.jsx";
import ProtectedMahasiswa from "./Molekul/ProtectedMahasiswa.jsx";

export default function App() {
  console.log("✅ App component loaded");

  return (
    <>
      {/* ✅ Global Toast Container — agar notifikasi muncul di semua halaman */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />

      {/* ===================== ROUTING ===================== */}
      <Routes>
        {/* ===================== AUTH ===================== */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* ===================== ADMIN AREA ===================== */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<DashboardPage />} /> {/* /admin */}
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="mahasiswa" element={<Mahasiswa />} />
            <Route path="mahasiswa/:nim" element={<DetailMahasiswaPage />} />
          </Route>
        </Route>

        {/* ===================== MAHASISWA AREA ===================== */}
        <Route element={<ProtectedMahasiswa />}>
          <Route path="/mahasiswa" element={<MahasiswaLayout />}>
            <Route index element={<DashboardMahasiswa />} /> {/* /mahasiswa */}
            <Route path="dashboard" element={<DashboardMahasiswa />} />
            <Route path="profil" element={<ProfilMahasiswa />} />
          </Route>
        </Route>

        {/* ===================== 404 PAGE ===================== */}
        <Route
          path="*"
          element={
            <div className="flex flex-col items-center justify-center h-screen text-center">
              <h1 className="text-5xl font-bold mb-4 text-red-600">404</h1>
              <p className="text-gray-600 mb-6 text-lg">
                Halaman yang kamu cari tidak ditemukan.
              </p>
              <a
                href="/login"
                className="text-blue-500 hover:underline font-semibold"
              >
                Kembali ke Halaman Login
              </a>
            </div>
          }
        />
      </Routes>
    </>
  );
}
