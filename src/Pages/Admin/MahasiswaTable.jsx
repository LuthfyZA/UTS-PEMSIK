import React from "react";

export default function MahasiswaTable({
  mahasiswa = [],
  openEditModal,
  openDetailModal,
  onDelete,
}) {
  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-200">
      <table className="min-w-full text-sm text-gray-700">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="py-3 px-4 text-left">No</th>
            <th className="py-3 px-4 text-left">NIM</th>
            <th className="py-3 px-4 text-left">Nama</th>
            <th className="py-3 px-4 text-left">Status</th>
            <th className="py-3 px-4 text-center">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {mahasiswa.length > 0 ? (
            mahasiswa.map((mhs, i) => (
              <tr
                key={mhs.nim}
                className="odd:bg-white even:bg-gray-50 hover:bg-blue-50 transition-all"
              >
                <td className="py-2 px-4">{i + 1}</td>
                <td className="py-2 px-4 font-medium text-gray-800">{mhs.nim}</td>
                <td className="py-2 px-4">{mhs.nama}</td>
                <td
                  className={`py-2 px-4 font-semibold ${
                    mhs.status === "Aktif" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {mhs.status}
                </td>
                <td className="py-2 px-4 text-center">
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => openDetailModal(mhs)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium"
                    >
                      Detail
                    </button>
                    <button
                      onClick={() => openEditModal(mhs)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1.5 rounded-lg text-xs font-medium"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(mhs.nim)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium"
                    >
                      Hapus
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="5"
                className="p-5 text-center text-gray-500 font-medium"
              >
                Tidak ada data mahasiswa.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
