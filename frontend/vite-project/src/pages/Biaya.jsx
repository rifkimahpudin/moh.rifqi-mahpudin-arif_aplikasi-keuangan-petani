import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import PopupDelete from "../components/PopupDelete";

export default function Biaya() {
  const [biaya, setBiaya] = useState([]);
  const [items, setItems] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState(null);

  const [showDelete, setShowDelete] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [item_id, setItemId] = useState("");
  const [jumlah, setJumlah] = useState("");
  const [tanggal, setTanggal] = useState("");

  const [filterKategori, setFilterKategori] = useState("Semua");

  const formatToNumber = (v) =>
    Number(String(v).replace(/\./g, "").replace(/,/g, "") || 0);

  const toRupiah = (angka) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(angka);

  const loadBiaya = async () => {
    const res = await axios.get("http://localhost:5000/biaya");
    setBiaya(res.data);
  };

  const loadItems = async () => {
    const res = await axios.get("http://localhost:5000/item");
    setItems(res.data);
  };

  useEffect(() => {
    loadBiaya();
    loadItems();
  }, []);

  const kategoriList = ["Semua", ...new Set(biaya.map((row) => row.kategori))];

  const filteredBiaya =
    filterKategori === "Semua"
      ? biaya
      : biaya.filter((b) => b.kategori === filterKategori);

  const resetForm = () => {
    setItemId("");
    setJumlah("");
    setTanggal("");
    setEditData(null);
  };

  const handleSubmit = async () => {
    if (!item_id || !jumlah || !tanggal) {
      toast.error("Semua field wajib diisi!");
      return;
    }

    const payload = {
      item_id,
      jumlah: formatToNumber(jumlah),
      tanggal,
    };

    try {
      if (editData) {
        await axios.put(`http://localhost:5000/biaya/${editData.id}`, payload);
        toast.success("Biaya berhasil diperbarui!");
      } else {
        await axios.post("http://localhost:5000/biaya", payload);
        toast.success("Biaya berhasil ditambahkan!");
      }

      loadBiaya();
      setShowForm(false);
      resetForm();
    } catch {
      toast.error("Semua field wajib diisi!");
    }
  };

  return (
    <div className="p-5">
      <h1 className="text-3xl font-bold mb-3">Data Biaya (Pengeluaran)</h1>

      {/* BUTTON + FILTER (di samping) */}
      <div className="flex items-center gap-3 mt-2 mb-4">
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="bg-green-600 text-white px-4 py-2 rounded-md shadow hover:bg-green-700"
        >
          + Tambah Biaya
        </button>

        {/* FILTER TANPA TEKS */}
        <div className="relative">
          <select
            className="appearance-none border border-gray-400 p-2 pl-4 pr-10 rounded-md bg-white shadow-sm cursor-pointer font-medium hover:border-green-500 transition"
            value={filterKategori}
            onChange={(e) => setFilterKategori(e.target.value)}
          >
            {kategoriList.map((kat) => (
              <option key={kat} value={kat}>
                {kat}
              </option>
            ))}
          </select>

          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none">
            ▼
          </div>
        </div>
      </div>

      {/* FORM POPUP */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-xl w-[380px] animate-fadeIn">
            <h2 className="text-2xl font-bold mb-4 text-center">
              {editData ? "Edit Biaya" : "Tambah Biaya"}
            </h2>

            <label className="font-semibold">Pilih Item</label>
            <select
              value={item_id}
              onChange={(e) => setItemId(e.target.value)}
              className="w-full mt-1 p-2 bg-gray-200 rounded"
            >
              <option value="">-- Pilih Item --</option>
              {items.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.nama} ({i.kategori})
                </option>
              ))}
            </select>

            <label className="font-semibold mt-3 block">Jumlah</label>
            <input
              value={jumlah}
              onChange={(e) =>
                setJumlah(
                  formatToNumber(e.target.value).toLocaleString("id-ID")
                )
              }
              className="w-full mt-1 p-2 bg-gray-200 rounded"
            />

            <label className="font-semibold mt-3 block">Tanggal</label>
            <input
              type="date"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="w-full mt-1 p-2 bg-gray-200 rounded"
            />

            <button
              onClick={handleSubmit}
              className="w-full bg-green-600 text-white py-2 rounded mt-4 hover:bg-green-700"
            >
              {editData ? "Update" : "Simpan"}
            </button>

            <button
              onClick={() => setShowForm(false)}
              className="w-full bg-red-600 text-white py-2 rounded mt-2 hover:bg-red-700"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {showDelete && (
        <PopupDelete
          message="Yakin ingin menghapus biaya ini?"
          onCancel={() => setShowDelete(false)}
          onConfirm={async () => {
            await axios.delete(`http://localhost:5000/biaya/${deleteId}`);
            loadBiaya();
            toast.success("Data berhasil dihapus!");
            setShowDelete(false);
          }}
        />
      )}

      <table className="w-full mt-6 border border-gray-300 shadow-lg overflow-hidden rounded-xl">
        <thead className="bg-green-600 text-white">
          <tr>
            <th className="py-3 px-4 text-center border-r">Item</th>
            <th className="py-3 px-4 text-center border-r">Kategori</th>
            <th className="py-3 px-4 text-center border-r">Jumlah</th>
            <th className="py-3 px-4 text-center border-r">Harga</th>
            <th className="py-3 px-4 text-center border-r">Total</th>
            <th className="py-3 px-4 text-center border-r">Tanggal</th>
            <th className="py-3 px-4 text-center">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {filteredBiaya.map((row) => (
            <tr key={row.id} className="border-b hover:bg-gray-100 transition">
              <td className="py-3 px-4 text-center border-r">
                {row.nama_item}
              </td>

              <td className="py-3 px-4 text-center border-r">
                <span
                  className={
                    "inline-block w-24 text-center py-1 rounded-full text-white text-sm font-semibold " +
                    (row.kategori === "pupuk"
                      ? "bg-green-600"
                      : row.kategori === "benih"
                      ? "bg-purple-600"
                      : row.kategori === "obat"
                      ? "bg-blue-600"
                      : row.kategori === "alat"
                      ? "bg-gray-600"
                      : "bg-gray-500")
                  }
                >
                  {row.kategori}
                </span>
              </td>

              <td className="py-3 px-4 text-center border-r">{row.jumlah}</td>
              <td className="py-3 px-4 text-center border-r">
                {toRupiah(row.harga)}
              </td>
              <td className="py-3 px-4 text-center border-r">
                {toRupiah(row.total)}
              </td>
              <td className="py-3 px-4 text-center border-r">
                {new Date(row.tanggal).toLocaleDateString("id-ID")}
              </td>

              <td className="py-3 px-4 text-center flex justify-center gap-3">
                <button
                  onClick={() => {
                    setEditData(row);
                    setItemId(row.item_id);
                    setJumlah(row.jumlah.toString());
                    setTanggal(row.tanggal);
                    setShowForm(true);
                  }}
                  className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700"
                >
                  Edit
                </button>

                <button
                  onClick={() => {
                    setDeleteId(row.id);
                    setShowDelete(true);
                  }}
                  className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700"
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
