import React, { useState } from "react";

const MahasiswaPage = () => {
  const [mahasiswa, setMahasiswa] = useState([
    { nim: "A11.2022.10001", nama: "Lord Suroso", status: true },
    { nim: "A11.2022.10002", nama: "Alip Blukutuk", status: false },
    { nim: "A11.2022.10003", nama: "Atta Huya huya", status: true },
    { nim: "A11.2022.10004", nama: "Rizky Wangi", status: true },
    { nim: "A11.2022.10005", nama: "Isal Khas Kebumen", status: false },
  ]);

  const [isModalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({ nim: "", nama: "", status: true });
  const [isEditing, setIsEditing] = useState(false);
  const [selectedNim, setSelectedNim] = useState(null);

  // --- HANDLE INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "status" ? value === "true" : value,
    });
  };

  // --- HANDLE SUBMIT FORM
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validasi data kosong
    if (!formData.nim || !formData.nama) {
      alert("NIM dan Nama wajib diisi!");
      return;
    }

    // Validasi NIM unik saat tambah
    if (!isEditing && mahasiswa.some((m) => m.nim === formData.nim)) {
      alert("NIM sudah terdaftar!");
      return;
    }

    if (isEditing) {
      // Konfirmasi update
      if (window.confirm("Apakah yakin ingin memperbarui data ini?")) {
        setMahasiswa((prev) =>
          prev.map((m) => (m.nim === selectedNim ? formData : m))
        );
      }
    } else {
      // Tambah data baru
      setMahasiswa([...mahasiswa, formData]);
    }

    // Reset form
    setFormData({ nim: "", nama: "", status: true });
    setModalOpen(false);
    setIsEditing(false);
  };

  // --- HANDLE EDIT
  const handleEdit = (mhs) => {
    setFormData(mhs);
    setSelectedNim(mhs.nim);
    setIsEditing(true);
    setModalOpen(true);
  };

  // --- HANDLE DELETE
  const handleDelete = (nim) => {
    if (window.confirm("Apakah yakin ingin menghapus data ini?")) {
      setMahasiswa(mahasiswa.filter((m) => m.nim !== nim));
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Data Mahasiswa</h2>
        <button
          onClick={() => {
            setModalOpen(true);
            setIsEditing(false);
            setFormData({ nim: "", nama: "", status: true });
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Tambah Mahasiswa
        </button>
      </div>

      <table className="w-full border text-left">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="p-2 border">NIM</th>
            <th className="p-2 border">Nama</th>
            <th className="p-2 border">Status</th>
            <th className="p-2 border">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {mahasiswa.map((m) => (
            <tr key={m.nim} className="border hover:bg-gray-100">
              <td className="p-2 border">{m.nim}</td>
              <td className="p-2 border">{m.nama}</td>
              <td
                className={`p-2 border font-semibold ${
                  m.status ? "text-green-600" : "text-red-500"
                }`}
              >
                {m.status ? "Aktif" : "Tidak Aktif"}
              </td>
              <td className="p-2 border space-x-2">
                <button
                  onClick={() => handleEdit(m)}
                  className="bg-yellow-400 px-2 py-1 rounded hover:bg-yellow-500"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(m.nim)}
                  className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h3 className="text-xl font-bold mb-4">
              {isEditing ? "Edit Mahasiswa" : "Tambah Mahasiswa"}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-sm font-medium">NIM</label>
                <input
                  type="text"
                  name="nim"
                  value={formData.nim}
                  onChange={handleChange}
                  disabled={isEditing}
                  className="border w-full p-2 rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Nama</label>
                <input
                  type="text"
                  name="nama"
                  value={formData.nama}
                  onChange={handleChange}
                  className="border w-full p-2 rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="border w-full p-2 rounded"
                >
                  <option value={true}>Aktif</option>
                  <option value={false}>Tidak Aktif</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 mt-4">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  Simpan
                </button>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="bg-gray-400 px-4 py-2 rounded hover:bg-gray-500"
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MahasiswaPage;
