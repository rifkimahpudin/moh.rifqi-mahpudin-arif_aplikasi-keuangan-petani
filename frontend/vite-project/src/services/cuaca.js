import axios from "axios";

// Mapping kode cuaca Open-Meteo ke deskripsi Indonesia
const weatherCodes = {
  0: "Cerah",
  1: "Cerah Berawan",
  2: "Berawan Sebagian",
  3: "Berawan",
  45: "Berkabut",
  48: "Kabut Bekristal",
  51: "Gerimis Ringan",
  53: "Gerimis Sedang",
  55: "Gerimis Lebat",
  61: "Hujan Ringan",
  63: "Hujan Sedang",
  65: "Hujan Lebat",
  71: "Salju Ringan",
  73: "Salju Sedang",
  75: "Salju Lebat",
  80: "Hujan Lokal Ringan",
  81: "Hujan Lokal Sedang",
  82: "Hujan Lokal Lebat",
  95: "Badai Petir",
  96: "Badai Petir + Hujan Es",
  99: "Badai Petir Ekstrem",
};

// Ambil Nama Lokasi

export async function getLocationGPS(lat, lon) {
  const geo = await axios.get(
    `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
  );

  return (
    geo.data.address.village ||
    geo.data.address.suburb ||
    geo.data.address.town ||
    geo.data.address.city ||
    geo.data.address.state ||
    "Lokasi Tidak Diketahui"
  );
}

// Ambil Cuaca dari Open-Meteo

export async function getCuacaByGPS(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

  const res = await axios.get(url);

  const c = res.data.current_weather;

  return {
    suhu: c.temperature,
    kondisi: weatherCodes[c.weathercode] || "Tidak Diketahui",
    angin: c.windspeed,
    waktu: c.time,
    kelembapan: c.relativehumidity || "-", 
  };
}
