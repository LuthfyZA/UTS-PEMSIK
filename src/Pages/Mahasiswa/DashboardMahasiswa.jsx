import React from "react";

export default function DashboardMahasiswa() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">
        Selamat Datang, {user.email?.split("@")[0] || "Mahasiswa"} 👋
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white shadow-md p-6 rounded-xl border">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            Informasi Akun
          </h3>
          <p>Email: {user.email}</p>
          <p>Role: {user.role}</p>
        </div>

        <div className="bg-white shadow-md p-6 rounded-xl border">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            Status Kuliah
          </h3>
          <p>Program Studi: Informatika</p>
          <p>Status: Aktif</p>
        </div>
      </div>
    </div>
  );
}
