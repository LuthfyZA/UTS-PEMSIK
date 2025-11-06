import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function ListMahasiswa() {
  const navigate = useNavigate();

  const defaultData = [
    { nim : "A11.2022.10001", nama : "Lord Suroso", status : "Aktif" },
    { nim : "A11.2022.10002", nama : "Alip Blukutuk", status : "Tidak Aktif" },
    { nim : "A11.2022.10003", nama : "Atta Huya huya", status : "Aktif" },
    { nim : "A11.2022.10004", nama : "Rizky Wangi", status : "Aktif" },
    { nim : "A11.2022.10005", nama : "Isal Khas kebumen", status : "Tidak Aktif" },
  ];

  const [mahasiswa, setMahasiswa] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    nim: "",
    nama: "",
    status: "Aktif",
  });

  // Load data dari localStorage
  useEffect(() => {
    const savedData = localStorage.getItem("mahasiswaData");
    if (savedData) {
      setMahasiswa(JSON.parse(savedData));
    } else {
      setMahasiswa(defaultData);
      localStorage.setItem("mahasiswaData", JSON.stringify(defaultData));
    }
  }, []);

  // Simpan ke localStorage saat data berubah
  useEffect(() => {
    localStorage.setItem("mahasiswaData", JSON.stringify(mahasiswa));
  }, [mahasiswa]);

  // Buka modal tambah
  const handleAdd = () => {
    setFormData({ nim : "", nama : "", status : "Aktif" });
    setIsEditing(false);
    setShowModal(true);
  };

  // Buka modal edit
  const handleEdit = (nim) => {
    const mhs = mahasiswa.find((m) => m.nim === nim);
    setFormData(mhs);
    setIsEditing(true);
    setShowModal(true);
  };

  // Simpan data baru / edit
  const handleSave = () => {
    if (!formData.nim || !formData.nama) {
      alert("NIM dan Nama wajib diisi!");
      return;
    }

    if (isEditing) {
      // Update data
      const updated = mahasiswa.map((m) =>
        m.nim === formData.nim ? formData : m
      );
      setMahasiswa(updated);
    } else {
      // Tambah data baru
      if (mahasiswa.some((m) => m.nim === formData.nim)) {
        alert("NIM sudah terdaftar!");
        return;
      }
      setMahasiswa([...mahasiswa, formData]);
    }

    setShowModal(false);
  };

  // Hapus data
  const handleDelete = (nim) => {
    if (confirm("Apakah kamu yakin ingin menghapus data ini?")) {
      const updated = mahasiswa.filter((m) => m.nim !== nim);
      setMahasiswa(updated);
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-5 border-b pb-2">
        <h2 className="text-2xl font-bold text-gray-800">Daftar Mahasiswa</h2>
        <button
          onClick={handleAdd}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow text-sm"
        >
          + Tambah Mahasiswa
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full border-collapse text-sm text-center">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="p-2 border">NIM</th>
              <th className="p-2 border">Nama</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {mahasiswa.length > 0 ? (
              mahasiswa.map((mhs, index) => (
                <tr key={index} className="border hover:bg-gray-50">
                  <td className="p-2 border">{mhs.nim}</td>
                  <td className="p-2 border text-left pl-4">{mhs.nama}</td>
                  <td
                    className={`p-2 border font-semibold ${
                      mhs.status === "Aktif" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {mhs.status}
                  </td>
                  <td className="p-2 border space-x-2">
                    <button
                      onClick={() => navigate(`/admin/mahasiswa/${mhs.nim}`)}
                      className="bg-blue-500 px-3 py-1 rounded text-white hover:bg-blue-600"
                    >
                      Detail
                    </button>
                    <button
                      onClick={() => handleEdit(mhs.nim)}
                      className="bg-yellow-400 px-3 py-1 rounded text-white hover:bg-yellow-500"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(mhs.nim)}
                      className="bg-red-500 px-3 py-1 rounded text-white hover:bg-red-600"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="p-4 text-gray-500">
                  Tidak ada data mahasiswa.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Tambah / Edit */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white w-[400px] rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-800">
                {isEditing ? "Edit Mahasiswa" : "Tambah Mahasiswa"}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700 text-xl"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium mb-1">NIM</label>
                <input
                  type="text"
                  value={formData.nim}
                  disabled={isEditing}
                  onChange={(e) =>
                    setFormData({ ...formData, nim: e.target.value })
                  }
                  className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Masukkan NIM"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Nama</label>
                <input
                  type="text"
                  value={formData.nama}
                  onChange={(e) =>
                    setFormData({ ...formData, nama: e.target.value })
                  }
                  className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Masukkan Nama"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                  className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Aktif">Aktif</option>
                  <option value="Tidak Aktif">Tidak Aktif</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-lg"
              >
                Batal
              </button>
              <button
                onClick={handleSave}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
