import React from "react";

export default function Topbar({ exportType, setExportType, exportExcel }) {
  return (
    <div
      style={{
        height: 60,
        background: "white",
        borderBottom: "1px solid #e5e7eb",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 25px",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      {/* KIRI: Judul halaman */}
      <h2 style={{ margin: 0, fontSize: 22 }}>Dashboard</h2>

      {/* KANAN: Export + User */}
      <div style={{ display: "flex", alignItems: "center", gap: 15 }}>
        {/* Dropdown export */}
        <select
          value={exportType}
          onChange={(e) => setExportType(e.target.value)}
          style={{
            padding: "8px",
            borderRadius: 6,
            border: "1px solid #ccc",
            fontWeight: 600,
          }}
        >
          <option value="riwayat">Riwayat Semua</option>
          <option value="pendapatan">Pendapatan Saja</option>
          <option value="biaya">Biaya Pengeluaran</option>
        </select>

        {/* Tombol Export */}
        <button
          onClick={exportExcel}
          style={{
            background: "#16a34a",
            color: "white",
            padding: "8px 14px",
            borderRadius: 8,
            fontWeight: 600,
          }}
        >
          Export
        </button>

        {/* USER ICON YANG SUDAH ADA DI APLIKASI KAMU */}
        <img
          src="/user.png"
          alt="User"
          style={{
            width: 42,
            height: 42,
            borderRadius: "50%",
            objectFit: "cover",
            cursor: "pointer",
          }}
        />
      </div>
    </div>
  );
}