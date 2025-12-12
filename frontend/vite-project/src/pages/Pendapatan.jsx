import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import PopupDelete from "../components/PopupDelete";

export default function Pendapatan() {
  const [data, setData] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState(null);

  const [showDelete, setShowDelete] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [keterangan, setKeterangan] = useState("");
  const [jumlah, setJumlah] = useState("");
  const [tanggal, setTanggal] = useState("");

  const formatToNumber = (value) =>
    Number(value.replace(/\./g, "").replace(/,/g, "") || 0);

  const toRupiah = (angka) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(angka);

  const loadData = async () => {
    const res = await axios.get("http://localhost:5000/pendapatan");
    setData(res.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const resetForm = () => {
    setKeterangan("");
    setJumlah("");
    setTanggal("");
    setEditData(null);
  };

  const handleSubmit = async () => {
    if (!keterangan || !jumlah || !tanggal) {
      toast.error("Semua field wajib diisi!");
      return;
    }

    const payload = {
      keterangan,
      jumlah: formatToNumber(jumlah),
      tanggal,
    };

    if (editData) {
      await axios.put(
        `http://localhost:5000/pendapatan/${editData.id}`,
        payload
      );
      toast.success("Pendapatan berhasil diperbarui!");
    } else {
      await axios.post("http://localhost:5000/pendapatan", payload);
      toast.success("Pendapatan berhasil ditambahkan!");
    }

    setShowForm(false);
    resetForm();
    loadData();
  };

  const openEdit = (row) => {
    setEditData(row);
    setKeterangan(row.keterangan);
    setJumlah(row.jumlah.toString());
    setTanggal(row.tanggal);
    setShowForm(true);
  };

  return (
    <div className="p-5">
      <h1 className="text-3xl font-bold mb-3">Data Pendapatan</h1>

      <button
        onClick={() => {
          resetForm();
          setShowForm(true);
        }}
        className="bg-green-600 text-white px-4 py-2 rounded-md shadow hover:bg-green-700"
      >
        + Tambah Pendapatan
      </button>

      {/* =========== DELETE POPUP =========== */}
      {showDelete && (
        <PopupDelete
          message="Yakin ingin menghapus data pendapatan ini?"
          onCancel={() => setShowDelete(false)}
          onConfirm={async () => {
            await axios.delete(`http://localhost:5000/pendapatan/${deleteId}`);
            toast.success("Data berhasil dihapus.");
            setShowDelete(false);
            loadData();
          }}
        />
      )}

      {/* =========== FORM POPUP =========== */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white text-black p-6 rounded-2xl shadow-xl w-[420px] animate-fadeIn">
            <h2 className="text-xl font-bold mb-6 text-center">
              {editData ? "Edit Pendapatan" : "Tambah Pendapatan"}
            </h2>

            <label className="font-semibold">Keterangan</label>
            <input
              value={keterangan}
              onChange={(e) => setKeterangan(e.target.value)}
              className="w-full mt-1 p-3 bg-gray-100 text-black rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Contoh: Penjualan jagung"
            />

            <label className="font-semibold mt-4 block">Jumlah (Rp)</label>
            <input
              value={jumlah}
              onChange={(e) =>
                setJumlah(
                  formatToNumber(e.target.value).toLocaleString("id-ID")
                )
              }
              className="w-full mt-1 p-3 bg-gray-100 text-black rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Contoh: 1500000"
            />

            <label className="font-semibold mt-4 block">Tanggal</label>
            <input
              type="date"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="w-full mt-1 p-3 bg-gray-100 text-black rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <button
              onClick={handleSubmit}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg mt-6 font-semibold shadow"
            >
              {editData ? "Update" : "Simpan"}
            </button>

            <button
              onClick={() => setShowForm(false)}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg mt-3 font-semibold shadow"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {/* =========== TABEL =========== */}
      <table className="w-full mt-6 border border-gray-300 shadow-lg overflow-hidden rounded-xl">
        <thead className="bg-green-600 text-white">
          <tr>
            <th className="py-3 px-4 text-center border-r border-gray-300">
              Keterangan
            </th>
            <th className="py-3 px-4 text-center border-r border-gray-300">
              Jumlah
            </th>
            <th className="py-3 px-4 text-center border-r border-gray-300">
              Tanggal
            </th>
            <th className="py-3 px-4 text-center">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {data.map((row) => (
            <tr
              key={row.id}
              className="border-b hover:bg-gray-100 transition text-center"
            >
              <td className="py-3 px-4 border-r border-gray-300">
                {row.keterangan}
              </td>

              <td className="py-3 px-4 border-r border-gray-300">
                {toRupiah(row.jumlah)}
              </td>

              <td className="py-3 px-4 border-r border-gray-300">
                {new Date(row.tanggal).toLocaleDateString("id-ID")}
              </td>

              <td className="py-3 px-4 flex items-center justify-center gap-3">
                <button
                  onClick={() => openEdit(row)}
                  className="px-3 py-1 bg-blue-500 text-white rounded-md shadow hover:bg-blue-600 transition"
                >
                  Edit
                </button>

                <button
                  onClick={() => {
                    setDeleteId(row.id);
                    setShowDelete(true);
                  }}
                  className="px-3 py-1 bg-red-500 text-white rounded-md shadow hover:bg-red-600 transition"
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
