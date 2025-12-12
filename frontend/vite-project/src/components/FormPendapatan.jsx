import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function FormPendapatan({ hideForm, reload, editData }) {
  const [keterangan, setKeterangan] = useState(editData ? editData.keterangan : "");
  const [jumlah, setJumlah] = useState(editData ? editData.jumlah.toString() : "");
  const [tanggal, setTanggal] = useState(editData ? editData.tanggal : "");

  // Format angka agar menjadi rupiah otomatis
  const formatToNumber = (value) =>
    Number(String(value).replace(/\./g, "").replace(/,/g, "") || 0);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!keterangan || !jumlah || !tanggal) {
      toast.error("Semua field wajib diisi!");
      return;
    }

    const payload = {
      keterangan,
      jumlah: formatToNumber(jumlah),
      tanggal,
    };

    try {
      if (editData) {
        await axios.put(`http://localhost:5000/pendapatan/${editData.id}`, payload);
        toast.success("Pendapatan berhasil diperbarui!");
      } else {
        await axios.post("http://localhost:5000/pendapatan", payload);
        toast.success("Pendapatan berhasil ditambahkan!");
      }

      reload();
      hideForm();
    } catch (err) {
      toast.error("Gagal menyimpan data!");
    }
  };

  return (
    // === BACKDROP / POPUP ===
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
    >
      {/* === CARD FORM === */}
      <div className="bg-white p-6 rounded-xl shadow-lg w-[380px] relative animate-fadeIn">

        <h2 className="text-xl font-bold mb-4 text-center text-green-700">
          {editData ? "Edit Pendapatan" : "Tambah Pendapatan"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Keterangan */}
          <div>
            <label className="font-semibold text-gray-700">Keterangan</label>
            <input
              type="text"
              value={keterangan}
              onChange={(e) => setKeterangan(e.target.value)}
              placeholder="Contoh: Penjualan padi"
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
            />
          </div>

          {/* Jumlah */}
          <div>
            <label className="font-semibold text-gray-700">Jumlah (Rp)</label>
            <input
              type="text"
              value={jumlah}
              onChange={(e) =>
                setJumlah(formatToNumber(e.target.value).toLocaleString("id-ID"))
              }
              placeholder="Contoh: 1.500.000"
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
            />
          </div>

          {/* Tanggal */}
          <div>
            <label className="font-semibold text-gray-700">Tanggal</label>
            <input
              type="date"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
            />
          </div>

          {/* Tombol Submit */}
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            {editData ? "Update" : "Simpan"}
          </button>

          {/* Tombol Tutup */}
          <button
            type="button"
            onClick={hideForm}
            className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition"
          >
            Tutup
          </button>

        </form>
      </div>
    </div>
  );
}
