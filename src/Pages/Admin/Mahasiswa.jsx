import React, { useState, useEffect } from "react";
import MahasiswaTable from "./MahasiswaTable";
import MahasiswaModal from "./MahasiswaModal";
import {
  showSuccess,
  showError,
  showConfirm,
} from "../../helpers/swalHelper";
import {
  showToastSuccess,
  showToastError,
} from "../../helpers/toastHelper";

export default function Mahasiswa() {
  const [mahasiswa, setMahasiswa] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMahasiswa, setSelectedMahasiswa] = useState(null);
  const [isDetail, setIsDetail] = useState(false);

  const dummyData = [
    { nim: "A11.2022.169", nama: "Brando Franco Windah", status: "Tidak Aktif" },
    { nim: "A11.2021.15721", nama: "Budionowong", status: "Tidak Aktif" },
    { nim: "A11.2022.15431", nama: "Aziz Galih", status: "Aktif" },
    { nim: "A11.2022.14475", nama: "Luthfy Zulkarnaen Asshiddiiqe", status: "Aktif" },
  ];

  // 🔹 Load data dari localStorage
  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem("mahasiswa"));
    if (storedData && storedData.length > 0) {
      setMahasiswa(storedData);
    } else {
      setMahasiswa(dummyData);
      localStorage.setItem("mahasiswa", JSON.stringify(dummyData));
    }
  }, []);

  const openAddModal = () => {
    setSelectedMahasiswa(null);
    setIsDetail(false);
    setIsModalOpen(true);
  };

  const openEditModal = (mhs) => {
    setSelectedMahasiswa(mhs);
    setIsDetail(false);
    setIsModalOpen(true);
  };

  const openDetailModal = (mhs) => {
    setSelectedMahasiswa(mhs);
    setIsDetail(true);
    setIsModalOpen(true);
  };

  const handleDelete = async (nim) => {
    const confirm = await showConfirm(
      "Yakin ingin menghapus data?",
      "Data mahasiswa akan dihapus permanen!"
    );

    if (confirm.isConfirmed) {
      try {
        const updated = mahasiswa.filter((m) => m.nim !== nim);
        setMahasiswa(updated);
        localStorage.setItem("mahasiswa", JSON.stringify(updated));
        showSuccess("Data Dihapus!", "Data mahasiswa berhasil dihapus!");
        showToastSuccess("Data mahasiswa berhasil dihapus!");
      } catch (err) {
        showError("Gagal Menghapus", "Terjadi kesalahan saat menghapus data.");
        showToastError("Gagal menghapus data!");
      }
    }
  };

  const handleSubmit = async (formData) => {
    const confirm = await showConfirm(
      "Simpan perubahan?",
      "Data mahasiswa akan diperbarui!"
    );

    if (confirm.isConfirmed) {
      try {
        let updated;

        if (selectedMahasiswa) {
          updated = mahasiswa.map((m) =>
            m.nim === selectedMahasiswa.nim ? formData : m
          );
          showSuccess("Data Diperbarui!", "Perubahan data berhasil disimpan!");
          showToastSuccess("Data mahasiswa berhasil diperbarui!");
        } else {
          updated = [...mahasiswa, formData];
          showSuccess("Data Ditambahkan!", "Mahasiswa baru berhasil ditambahkan!");
          showToastSuccess("Mahasiswa baru berhasil ditambahkan!");
        }

        setMahasiswa(updated);
        localStorage.setItem("mahasiswa", JSON.stringify(updated));
        setIsModalOpen(false);
      } catch (err) {
        showError("Gagal Menyimpan", "Terjadi kesalahan saat menyimpan data.");
        showToastError("Gagal menyimpan data mahasiswa!");
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-lg font-bold">Daftar Mahasiswa</h2>
        <button
          onClick={openAddModal}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Tambah Mahasiswa
        </button>
      </div>

      <MahasiswaTable
        mahasiswa={mahasiswa}
        openEditModal={openEditModal}
        openDetailModal={openDetailModal}
        onDelete={handleDelete}
      />

      <MahasiswaModal
        isModalOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        selectedMahasiswa={selectedMahasiswa}
        isDetail={isDetail}
      />
    </div>
  );
}
