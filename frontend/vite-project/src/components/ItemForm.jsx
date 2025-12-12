import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function ItemForm({ hideForm, reload, editData }) {
  const [nama, setNama] = useState("");
  const [kategori, setKategori] = useState("pupuk");
  const [harga, setHarga] = useState("");
  const [satuan, setSatuan] = useState("");

  useEffect(() => {
    if (editData) {
      setNama(editData.nama);
      setKategori(editData.kategori);
      setHarga(editData.harga.toString());
      setSatuan(editData.satuan);
    }
  }, [editData]);

  // Formatter angka → angka murni
  const formatToNumber = (value) =>
    Number(String(value).replace(/\./g, "").replace(/,/g, "") || 0);

  const handleSubmit = async () => {
    if (!nama || !kategori || !harga || !satuan) {
      toast.error("Semua field wajib diisi!");
      return;
    }

    const payload = {
      nama,
      kategori,
      harga: formatToNumber(harga),
      satuan,
    };

    try {
      if (editData) {
        await axios.put(`http://localhost:5000/item/${editData.id}`, payload);
        toast.success("Item berhasil diperbarui!");
      } else {
        await axios.post("http://localhost:5000/item", payload);
        toast.success("Item berhasil ditambahkan!");
      }

      reload();
      hideForm();
    } catch (err) {
      toast.error("Gagal menyimpan item!");
    }
  };

  return (
    // === BACKDROP ===
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      
      {/* === MODAL CARD === */}
      <div className="bg-white w-[420px] p-6 rounded-2xl shadow-xl animate-fadeIn">

        <h2 className="text-2xl font-bold mb-4 text-green-700 text-center">
          {editData ? "Edit Item" : "Tambah Item"}
        </h2>

        {/* NAMA */}
        <input
          className="w-full bg-gray-100 p-3 rounded-lg mb-3 focus:ring-2 focus:ring-green-500 outline-none"
          placeholder="Nama item"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />

        {/* KATEGORI */}
        <select
          className="w-full bg-gray-100 p-3 rounded-lg mb-3 focus:ring-2 focus:ring-green-500 outline-none"
          value={kategori}
          onChange={(e) => setKategori(e.target.value)}
        >
          <option value="pupuk">Pupuk</option>
          <option value="obat">Obat</option>
          <option value="benih">Benih</option>
          <option value="alat">Alat</option>
          <option value="lainnya">Lainnya</option>
        </select>

        {/* HARGA */}
        <input
          className="w-full bg-gray-100 p-3 rounded-lg mb-3 focus:ring-2 focus:ring-green-500 outline-none"
          placeholder="Harga (contoh: 12000)"
          value={harga}
          onChange={(e) =>
            setHarga(formatToNumber(e.target.value).toLocaleString("id-ID"))
          }
        />

        {/* SATUAN */}
        <input
          className="w-full bg-gray-100 p-3 rounded-lg mb-3 focus:ring-2 focus:ring-green-500 outline-none"
          placeholder="Satuan (kg, liter, pcs)"
          value={satuan}
          onChange={(e) => setSatuan(e.target.value)}
        />

        {/* SIMPAN */}
        <button
          className="w-full py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition mb-3"
          onClick={handleSubmit}
        >
          {editData ? "Update" : "Simpan"}
        </button>

        {/* TUTUP */}
        <button
          className="w-full py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition"
          onClick={hideForm}
        >
          Tutup
        </button>
      </div>
    </div>
  );
}
