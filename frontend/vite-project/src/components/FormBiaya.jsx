import React, { useEffect, useState } from "react";
import axios from "axios";

export default function FormBiaya({ hideForm, reload, editData }) {
  const [items, setItems] = useState([]);
  const [item_id, setItemID] = useState(editData ? editData.item_id : "");
  const [jumlah, setJumlah] = useState(editData ? editData.jumlah : "");
  const [tanggal, setTanggal] = useState(editData ? editData.tanggal : "");

  const loadItems = async () => {
    const res = await axios.get("http://localhost:5000/item");
    setItems(res.data);
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editData) {
      // UPDATE
      await axios.put(`http://localhost:5000/biaya/${editData.id}`, {
        item_id,
        jumlah,
        tanggal,
      });
    } else {
      // INSERT
      await axios.post("http://localhost:5000/biaya", {
        item_id,
        jumlah,
        tanggal,
      });
    }

    reload();
    hideForm();
  };

  return (
    <div
      style={{
        background: "white",
        padding: 20,
        marginTop: 20,
        borderRadius: 10,
      }}
    >
      <h3>{editData ? "Edit Biaya" : "Tambah Biaya"}</h3>

      <form onSubmit={handleSubmit}>
        <select
          value={item_id}
          onChange={(e) => setItemID(e.target.value)}
          required
          style={{ padding: 10, width: "100%", marginBottom: 10 }}
        >
          <option value="">-- Pilih Item --</option>
          {items.map((i) => (
            <option key={i.id} value={i.id}>
              {i.nama} ({i.kategori})
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Jumlah"
          value={jumlah}
          onChange={(e) => setJumlah(e.target.value)}
          required
          style={{ padding: 10, width: "100%", marginBottom: 10 }}
        />

        <input
          type="date"
          value={tanggal}
          onChange={(e) => setTanggal(e.target.value)}
          required
          style={{ padding: 10, width: "100%", marginBottom: 10 }}
        />

        <button
          type="submit"
          style={{
            padding: "10px 15px",
            width: "100%",
            background: "black",
            color: "white",
            marginBottom: 10,
          }}
        >
          {editData ? "Update" : "Simpan"}
        </button>

        <button
          type="button"
          onClick={hideForm}
          style={{
            padding: "10px 15px",
            width: "100%",
            background: "red",
            color: "white",
          }}
        >
          Tutup
        </button>
      </form>
    </div>
  );
}
