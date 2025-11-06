import React, { useState } from "react";

export default function ProfilMahasiswa() {
  const storedUser = JSON.parse(localStorage.getItem("user")) || {};
  const [user, setUser] = useState(storedUser);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    localStorage.setItem("user", JSON.stringify(user));
    alert("Profil berhasil diperbarui!");
  };

  return (
    <div className="p-8 max-w-lg bg-white rounded-xl shadow-md border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Edit Profil Mahasiswa
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={user.email || ""}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 mt-1"
            disabled
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Nama Lengkap
          </label>
          <input
            type="text"
            name="nama"
            value={user.nama || ""}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 mt-1"
            placeholder="Masukkan nama lengkap"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Foto Profil (URL)
          </label>
          <input
            type="text"
            name="photo"
            value={user.photo || ""}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 mt-1"
            placeholder="https://..."
          />
        </div>

        <button
          onClick={handleSave}
          className="w-full bg-blue-600 text-white rounded-lg py-2 hover:bg-blue-700 transition"
        >
          Simpan Perubahan
        </button>
      </div>
    </div>
  );
}
