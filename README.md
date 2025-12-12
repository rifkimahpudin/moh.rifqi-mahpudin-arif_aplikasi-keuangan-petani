# 🌾 Aplikasi Manajemen Keuangan Petani  
### (React.js + Node.js + Express + MySQL + API Cuaca Open-Meteo)

Aplikasi ini dibuat untuk membantu petani dalam mengelola **pendapatan**, **biaya operasional**, dan **data keuangan harian**, serta menyediakan **informasi cuaca real-time** berdasarkan lokasi pengguna.  
Tujuan aplikasi ini adalah mempermudah petani dalam melakukan pencatatan keuangan yang akurat, terstruktur, dan mudah dipahami melalui dashboard interaktif.

---

##  Fitur Utama

### 🔹 1. **Manajemen Pendapatan**
- Tambah, ubah, dan hapus data pendapatan.
- Menampilkan daftar pendapatan terbaru.
- Otomatis menghitung total pendapatan keseluruhan.

### 🔹 2. **Manajemen Biaya Operasional**
- Mencatat biaya berdasarkan item pertanian (pupuk, obat, benih, alat, dll.).
- Harga otomatis diambil dari tabel item.
- Menghitung total biaya otomatis.
- Edit dan hapus biaya.

### 🔹 3. **Manajemen Item Pertanian**
- Tambah, update, dan hapus item pertanian.
- Item memiliki data: nama, kategori, harga, satuan.

### 🔹 4. **Dashboard Keuangan Lengkap**
- Grafik pendapatan vs biaya.
- Analisis tren bulanan.
- Pie chart biaya per kategori.
- Riwayat transaksi terbaru.
- Perhitungan saldo otomatis.

### 🔹 5. **Cuaca Real-Time Berdasarkan GPS**
- Menggunakan API Open-Meteo + OpenStreetMap Reverse Geocoding.
- Menampilkan:
  - Suhu
  - Kondisi cuaca
  - Kelembapan
  - Kecepatan angin
  - Waktu lokal
- Card cuaca dilengkapi **efek kaca (glassmorphism)** dan **animasi cuaca** (cerah, hujan, berawan).

### 🔹 6. **Autentikasi Pengguna**
- Register + Login.
- Password di-hash menggunakan **bcrypt**.
- Sistem login aman menggunakan **JWT (JSON Web Token)**.

---

## 🛠️ Teknologi yang Digunakan

### **Frontend**
- React.js (Vite)
- Chart.js (grafik)
- Axios (API client)
- CSS + efek animasi custom (Glass + Cuaca)
- React Hooks (state & effect)

### **Backend**
- Node.js
- Express.js
- JWT Authentication
- bcrypt (hashing password)
- MySQL (database)
- express-async-handler (error handling)

### **Database**
MySQL dengan tabel utama:
- users
- item_pertanian
- biaya
- pendapatan

### **API Cuaca**
- **Open-Meteo Weather API** (cuaca per lokasi/gps)
- **OpenStreetMap Nominatim** (menentukan nama lokasi dari latitude & longitude)

---

## 📌 Cara Menjalankan Aplikasi

### 🔧 1. Clone Repository
```sh
git clone https://github.com/username/nama-repo.git
cd nama-repo
