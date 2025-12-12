import React, { useEffect, useState } from "react";
import axios from "axios";
import { Bar, Line, Pie } from "react-chartjs-2";

import { getCuacaByGPS, getLocationGPS } from "../services/cuaca";
import CardCuaca from "../components/CardCuaca.jsx";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
);

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const [kategoriBiaya, setKategoriBiaya] = useState([]);
  const [riwayat, setRiwayat] = useState([]);
  const [trend, setTrend] = useState([]);
  const [exportType, setExportType] = useState("riwayat");

  // CUACA
  const [cuaca, setCuaca] = useState(null);
  const [loadingCuaca, setLoadingCuaca] = useState(true);

  const loadDashboard = async () => {
    const res = await axios.get("http://localhost:5000/dashboard");
    setData(res.data);
    setLoading(false);
  };

  const loadKategoriBiaya = async () => {
    const res = await axios.get("http://localhost:5000/dashboard/biaya-kategori");
    setKategoriBiaya(res.data);
  };

  const loadRiwayat = async () => {
    const res = await axios.get("http://localhost:5000/dashboard/riwayat");
    setRiwayat(res.data);
  };

  const loadTrend = async () => {
    const res = await axios.get("http://localhost:5000/dashboard/trend");
    setTrend(res.data);
  };

  const loadWeather = async () => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;

          const lokasi = await getLocationGPS(lat, lon);
          const cuacaData = await getCuacaByGPS(lat, lon);

          setCuaca({
            lokasi,
            ...cuacaData,
          });

          setLoadingCuaca(false);
        } catch (err) {
          console.log("CUACA ERROR:", err);
          setLoadingCuaca(false);
        }
      },
      (err) => {
        console.log("GPS ERROR:", err);
        setLoadingCuaca(false);
      }
    );
  };

  useEffect(() => {
    loadDashboard();
    loadKategoriBiaya();
    loadRiwayat();
    loadTrend();
    loadWeather();
  }, []);

  if (loading) {
    return (
      <div className="w-full flex justify-center mt-20">
        <div className="animate-spin h-10 w-10 rounded-full border-4 border-green-600 border-t-transparent"></div>
      </div>
    );
  }

  // ================= CHART DATA =======================

  const barData = {
    labels: ["Pendapatan", "Biaya"],
    datasets: [
      {
        label: "Pendapatan",
        data: [data.total_pendapatan || 0, 0],
        backgroundColor: "#16a34a",
      },
      {
        label: "Biaya",
        data: [0, data.total_biaya || 0],
        backgroundColor: "#dc2626",
      },
    ],
  };

  const months = [
    "Jan","Feb","Mar","Apr","Mei","Jun",
    "Jul","Aug","Sep","Oct","Nov","Dec"
  ];

  const lineData = {
    labels: months,
    datasets: [
      {
        label: "Pendapatan",
        data: months.map((_, i) =>
          Number(
            trend.find((t) => parseInt(t.bulan) === i + 1)?.total_pendapatan || 0
          )
        ),
        borderColor: "#16a34a",
        backgroundColor: "rgba(22,163,74,0.2)",
        fill: true,
      },
      {
        label: "Biaya",
        data: months.map((_, i) =>
          Number(
            trend.find((t) => parseInt(t.bulan) === i + 1)?.total_biaya || 0
          )
        ),
        borderColor: "#dc2626",
        backgroundColor: "rgba(220,38,38,0.2)",
        fill: true,
      },
    ],
  };

  // ================= PIE CHART =================
  const pieData = {
    labels: kategoriBiaya.map((i) => i.kategori),
    datasets: [
      {
        data: kategoriBiaya.map((i) => i.total),
        backgroundColor: [
          "#16a34a", // pupuk
          "#1d4ed8", // obat
          "#6b7280", // alat
          "#7c3aed", // benih 
          "#f59e0b", // lainnya
        ],
      },
    ],
  };

  const exportExcel = () => {
    import("xlsx").then((xlsx) => {
      const rows = riwayat.map((t) => ({
        Nama: t.nama,
        Tipe: t.tipe,
        Jumlah: t.jumlah,
        Tanggal: new Date(t.tanggal).toLocaleDateString("id-ID"),
      }));

      const worksheet = xlsx.utils.json_to_sheet(rows);
      const workbook = { Sheets: { data: worksheet }, SheetNames: ["data"] };
      const excelBuffer = xlsx.write(workbook, {
        bookType: "xlsx",
        type: "array",
      });

      import("file-saver").then((FileSaver) => {
        FileSaver.saveAs(
          new Blob([excelBuffer], { type: "application/octet-stream" }),
          `export_${Date.now()}.xlsx`
        );
      });
    });
  };

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "30px",
      }}
    >
      {/* CUACA */}
      <CardCuaca cuaca={cuaca} loading={loadingCuaca} />

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1 className="text-3xl font-bold">Dashboard Keuangan Petani</h1>

        <div style={{ display: "flex", gap: 10 }}>
          <select
            value={exportType}
            onChange={(e) => setExportType(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: 6,
              border: "1px solid #ccc",
            }}
          >
            <option value="riwayat">Riwayat Semua</option>
          </select>

          <button
            onClick={exportExcel}
            style={{
              padding: "10px 16px",
              background: "#16a34a",
              color: "white",
              borderRadius: 6,
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Export
          </button>
        </div>
      </div>

      {/* SUMMARY */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 20,
          justifyContent: "space-between",
        }}
      >
        <Summary title="Total Pendapatan" value={data.total_pendapatan} />
        <Summary title="Total Biaya" value={data.total_biaya} />
        <Summary title="Saldo Akhir" value={data.saldo} />
      </div>

      {/* CHARTS */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 20,
          justifyContent: "space-between",
        }}
      >
        <ChartCard title="Pendapatan vs Biaya" width="48%">
          <Bar data={barData} />
        </ChartCard>

        <ChartCard title="Trend Bulanan" width="48%">
          <Line data={lineData} />
        </ChartCard>
      </div>

      {/* PIE + HISTORY */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 20,
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            background: "white",
            padding: 20,
            borderRadius: 10,
            width: "48%",
            minWidth: 320,
            height: 380,
            boxShadow: "0 0 10px #ddd",
          }}
        >
          <h3 style={{ marginBottom: 10 }}>Biaya per Kategori</h3>

          <div
            style={{
              height: "260px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Pie
              data={pieData}
              options={{
                plugins: {
                  legend: {
                    position: "top",
                    align: "center",
                    labels: {
                      padding: 20,
                      boxWidth: 20,
                      boxHeight: 12,
                      font: { size: 14 },
                      usePointStyle: true,
                    },
                  },
                },
              }}
            />
          </div>
        </div>

        <HistoryCard riwayat={riwayat} width="48%" />
      </div>
    </div>
  );
}

/* ==================== COMPONENT TAMBAHAN ==================== */

function Summary({ title, value }) {
  return (
    <div
      style={{
        background: "white",
        padding: 20,
        borderRadius: 10,
        width: "30%",
        minWidth: 260,
        maxWidth: 360,
        boxShadow: "0 0 10px #ddd",
        flex: "1",
      }}
    >
      <h3>{title}</h3>
      <p style={{ fontSize: 23, fontWeight: "bold" }}>
        Rp {Number(value).toLocaleString()}
      </p>
    </div>
  );
}

function ChartCard({ title, children, width = "48%" }) {
  return (
    <div
      style={{
        background: "white",
        padding: 20,
        borderRadius: 10,
        width,
        minWidth: 320,
        boxShadow: "0 0 10px #ddd",
      }}
    >
      <h3 style={{ marginBottom: 10 }}>{title}</h3>
      {children}
    </div>
  );
}

function HistoryCard({ riwayat, width = "48%" }) {
  return (
    <div
      style={{
        background: "white",
        padding: 20,
        borderRadius: 10,
        width,
        minWidth: 320,
        height: 380,
        overflowY: "auto",
        boxShadow: "0 0 10px #ddd",
      }}
    >
      <h3 style={{ marginBottom: 10 }}>Riwayat Transaksi Terbaru</h3>

      {riwayat.map((t, i) => (
        <div
          key={i}
          style={{
            padding: "10px 0",
            borderBottom: "1px solid #eee",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <div>
            <strong>{t.nama}</strong>
            <div style={{ fontSize: 12, color: "#555" }}>
              {new Date(t.tanggal).toLocaleDateString("id-ID")}
            </div>
          </div>

          <div
            style={{
              color: t.tipe === "pendapatan" ? "#16a34a" : "#dc2626",
              fontWeight: "bold",
            }}
          >
            {t.tipe === "pendapatan" ? "+" : "-"}
            {Number(t.jumlah).toLocaleString()}
          </div>
        </div>
      ))}
    </div>
  );
}
