import React, { useEffect, useState } from "react";
import axios from "axios";
import ItemForm from "../components/ItemForm";
import PopupDelete from "../components/PopupDelete";
import toast from "react-hot-toast";

export default function Item() {
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState(null);

  const [showDelete, setShowDelete] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [filterKategori, setFilterKategori] = useState("Semua");

  const loadData = async () => {
    const res = await axios.get("http://localhost:5000/item");
    setItems(res.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const kategoriList = ["Semua", ...new Set(items.map((i) => i.kategori))];

  const filteredItems =
    filterKategori === "Semua"
      ? items
      : items.filter((i) => i.kategori === filterKategori);

  return (
    <div className="p-5">
      <h1 className="text-3xl font-bold mb-3">Daftar Item Pertanian</h1>

      {/* TOMBOL + FILTER (DI SAMPING) */}
      <div className="mt-4 mb-2 flex items-center gap-3">
        <button
          onClick={() => {
            setEditData(null);
            setShowForm(true);
          }}
          className="bg-green-600 text-white px-4 py-2 rounded-md shadow hover:bg-green-700"
        >
          + Tambah Item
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

      {showForm && (
        <ItemForm
          hideForm={() => setShowForm(false)}
          reload={loadData}
          editData={editData}
        />
      )}

      {showDelete && (
        <PopupDelete
          message="Yakin ingin menghapus item ini?"
          onCancel={() => setShowDelete(false)}
          onConfirm={async () => {
            await axios.delete(`http://localhost:5000/item/${deleteId}`);
            loadData();
            toast.success("Data berhasil dihapus!");
            setShowDelete(false);
          }}
        />
      )}

      <table className="w-full mt-6 border border-gray-300 shadow-lg overflow-hidden rounded-xl">
        <thead className="bg-green-600 text-white">
          <tr>
            <th className="py-3 px-4 text-center border-r">Nama</th>
            <th className="py-3 px-4 text-center border-r">Kategori</th>
            <th className="py-3 px-4 text-center border-r">Harga</th>
            <th className="py-3 px-4 text-center border-r">Satuan</th>
            <th className="py-3 px-4 text-center">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {filteredItems.map((row) => (
            <tr key={row.id} className="border-b hover:bg-gray-100 transition">
              <td className="py-3 px-4 text-center border-r">{row.nama}</td>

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

              <td className="py-3 px-4 text-center border-r">
                {new Intl.NumberFormat("id-ID", {
                  style: "currency",
                  currency: "IDR",
                  minimumFractionDigits: 0,
                }).format(row.harga)}
              </td>

              <td className="py-3 px-4 text-center border-r">{row.satuan}</td>

              <td className="py-3 px-4 text-center flex justify-center gap-3">
                <button
                  onClick={() => {
                    setEditData(row);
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
