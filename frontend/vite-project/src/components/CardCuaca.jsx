import React from "react";
import "./weather.css";

export default function CardCuaca({ cuaca, loading }) {
  const kondisi = cuaca?.kondisi?.toLowerCase() || "";

  // Efek kaca
  const overlay = "rgba(255,255,255,0.25)";

  // Background image berdasar kondisi cuaca
  const bgImage =
    kondisi.includes("hujan")
      ? "/images/hujan.jpg"
      : kondisi.includes("cerah")
      ? "/images/cerah.jpg"
      : "/images/awan.jpg";

  return (
    <div
      className="weather-card"
      style={{
        backgroundImage: `linear-gradient(${overlay}, ${overlay}), url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* ======== ANIMASI CUACA / EFECT ======== */}
      {!loading && kondisi.includes("cerah") && <SunAnimation />}
      {!loading && kondisi.includes("awan") && <CloudAnimation />}
      {!loading && kondisi.includes("hujan") && <RainAnimation />}

      {/* ======== KONTEN CUACA ======== */}
      <div className="weather-content">
        {/* KIRI */}
        <div className="left">
          <p className="title">🌤️ Cuaca Hari Ini</p>
          <p className="lokasi">{cuaca?.lokasi || "Lokasi Tidak Diketahui"}</p>
          <p className="kondisi">{cuaca?.kondisi || "-"}</p>
        </div>

        {/* TENGAH */}
        <div className="center">
          <p className="suhu">{cuaca?.suhu ?? "--"}°C</p>
          <p className="waktu">{cuaca?.waktu || ""}</p>
        </div>

        {/* KANAN */}
        <div className="right">
          <p>💧 {cuaca?.kelembapan ?? "--"}%</p>
          <p>🌬️ {cuaca?.angin ?? "--"} km/j</p>
        </div>
      </div>
    </div>
  );
}


// ANIMASI CUACA

function SunAnimation() {
  return <div className="sun-glow"></div>;
}

function CloudAnimation() {
  return (
    <>
      <div className="cloud cloud-1"></div>
      <div className="cloud cloud-2"></div>
    </>
  );
}

function RainAnimation() {
  return (
    <div className="rain">
      {Array.from({ length: 30 }).map((_, i) => (
        <div key={i} className="drop"></div>
      ))}
    </div>
  );
}
