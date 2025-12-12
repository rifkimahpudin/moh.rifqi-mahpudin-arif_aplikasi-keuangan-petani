const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const axios = require("axios");


const app = express();

//  MIDDLEWARE

app.use(cors());
app.use(express.json());

//  CONFIG

const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || "secret123";


//  DATABASE CONNECTION 
const db = mysql
  .createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "db_petani",
  })
  .promise();

async function query(sql, params = []) {
  const [rows] = await db.query(sql, params);
  return rows;
}

// Cek koneksi 
(async () => {
  try {
    await query("SELECT 1");
    console.log("Database connected!");
  } catch (err) {
    console.error("DB Error:", err);
  }
})();

// Helper untuk tangani async route (biar nggak banyak try/catch)
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);


//  REGISTER
app.post(
  "/register",
  asyncHandler(async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "Username dan password wajib diisi" });
    }

    const hashed = await bcrypt.hash(password, 10);

    try {
      await query("INSERT INTO users (username, password) VALUES (?, ?)", [
        username,
        hashed,
      ]);
      res.json({ message: "Registrasi berhasil!" });
    } catch (err) {
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({ message: "Username sudah dipakai" });
      }
      throw err;
    }
  })
);


//  LOGIN
app.post(
  "/login",
  asyncHandler(async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "Username dan password wajib diisi" });
    }

    const rows = await query("SELECT * FROM users WHERE username = ?", [
      username,
    ]);

    if (rows.length === 0) {
      return res.status(401).json({ message: "Username tidak ditemukan" });
    }

    const user = rows[0];
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ message: "Password salah!" });
    }

    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: "1d" });

    res.json({ message: "Login berhasil!", token });
  })
);


//  CRUD ITEM PERTANIAN
app.get(
  "/item",
  asyncHandler(async (req, res) => {
    const items = await query("SELECT * FROM item_pertanian ORDER BY id DESC");
    res.json(items);
  })
);

app.post(
  "/item",
  asyncHandler(async (req, res) => {
    const { nama, kategori, harga, satuan } = req.body;

    await query(
      "INSERT INTO item_pertanian (nama, kategori, harga, satuan) VALUES (?, ?, ?, ?)",
      [nama, kategori, harga, satuan]
    );
    res.json({ message: "Item ditambahkan" });
  })
);

app.put(
  "/item/:id",
  asyncHandler(async (req, res) => {
    const { nama, kategori, harga, satuan } = req.body;

    await query(
      "UPDATE item_pertanian SET nama=?, kategori=?, harga=?, satuan=? WHERE id=?",
      [nama, kategori, harga, satuan, req.params.id]
    );
    res.json({ message: "Item diupdate" });
  })
);

app.delete(
  "/item/:id",
  asyncHandler(async (req, res) => {
    await query("DELETE FROM item_pertanian WHERE id=?", [req.params.id]);
    res.json({ message: "Item dihapus" });
  })
);

//  CRUD BIAYA (PENGELUARAN)

app.get(
  "/biaya",
  asyncHandler(async (req, res) => {
    const sql = `
      SELECT b.*, i.nama AS item_nama, i.satuan AS item_satuan 
      FROM biaya b
      LEFT JOIN item_pertanian i ON b.item_id = i.id
      ORDER BY b.id DESC
    `;
    const rows = await query(sql);
    res.json(rows);
  })
);

// Tambah biaya
app.post(
  "/biaya",
  asyncHandler(async (req, res) => {
    const { item_id, jumlah, tanggal } = req.body;

    const itemRows = await query(
      "SELECT nama, kategori, harga FROM item_pertanian WHERE id=?",
      [item_id]
    );
    if (itemRows.length === 0) {
      return res.status(404).json({ message: "Item tidak ditemukan" });
    }

    const { nama, kategori, harga } = itemRows[0];
    const total = jumlah * harga;

    const sql = `
      INSERT INTO biaya (item_id, nama_item, kategori, jumlah, harga, total, tanggal)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    await query(sql, [item_id, nama, kategori, jumlah, harga, total, tanggal]);

    res.json({ message: "Biaya ditambahkan!" });
  })
);

// Update biaya
app.put(
  "/biaya/:id",
  asyncHandler(async (req, res) => {
    const { item_id, jumlah, tanggal } = req.body;

    const itemRows = await query(
      "SELECT nama, kategori, harga FROM item_pertanian WHERE id=?",
      [item_id]
    );
    if (itemRows.length === 0) {
      return res.status(404).json({ message: "Item tidak ditemukan" });
    }

    const { nama, kategori, harga } = itemRows[0];
    const total = jumlah * harga;

    const sql = `
      UPDATE biaya SET item_id=?, nama_item=?, kategori=?, jumlah=?, harga=?, total=?, tanggal=? 
      WHERE id=?
    `;
    await query(sql, [
      item_id,
      nama,
      kategori,
      jumlah,
      harga,
      total,
      tanggal,
      req.params.id,
    ]);

    res.json({ message: "Biaya diupdate!" });
  })
);

// Hapus biaya
app.delete(
  "/biaya/:id",
  asyncHandler(async (req, res) => {
    await query("DELETE FROM biaya WHERE id=?", [req.params.id]);
    res.json({ message: "Biaya dihapus!" });
  })
);


//  CRUD PENDAPATAN

app.get(
  "/pendapatan",
  asyncHandler(async (req, res) => {
    const rows = await query("SELECT * FROM pendapatan ORDER BY id DESC");
    res.json(rows);
  })
);

app.post(
  "/pendapatan",
  asyncHandler(async (req, res) => {
    const { keterangan, jumlah, tanggal } = req.body;

    const sql = `
      INSERT INTO pendapatan (keterangan, jumlah, tanggal) 
      VALUES (?, ?, ?)
    `;
    await query(sql, [keterangan, jumlah, tanggal]);
    res.json({ message: "Pendapatan ditambahkan" });
  })
);

app.put(
  "/pendapatan/:id",
  asyncHandler(async (req, res) => {
    const { keterangan, jumlah, tanggal } = req.body;

    const sql = `
      UPDATE pendapatan SET keterangan=?, jumlah=?, tanggal=? WHERE id=?
    `;
    await query(sql, [keterangan, jumlah, tanggal, req.params.id]);
    res.json({ message: "Pendapatan diupdate" });
  })
);

app.delete(
  "/pendapatan/:id",
  asyncHandler(async (req, res) => {
    await query("DELETE FROM pendapatan WHERE id=?", [req.params.id]);
    res.json({ message: "Pendapatan dihapus" });
  })
);

//  DASHBOARD: TOTAL & SALDO
app.get(
  "/dashboard",
  asyncHandler(async (req, res) => {
    const sql = `
      SELECT 
        COALESCE((SELECT SUM(jumlah) FROM pendapatan), 0) AS total_pendapatan,
        COALESCE((SELECT SUM(total) FROM biaya), 0) AS total_biaya,
        (COALESCE((SELECT SUM(jumlah) FROM pendapatan), 0) -
         COALESCE((SELECT SUM(total) FROM biaya), 0)) AS saldo
    `;
    const rows = await query(sql);
    res.json(rows[0]);
  })
);

// TOTAL BIAYA PER KATEGORI (UNTUK PIE CHART)
app.get(
  "/dashboard/biaya-kategori",
  asyncHandler(async (req, res) => {
    const sql = `
      SELECT kategori, SUM(total) AS total
      FROM biaya
      GROUP BY kategori
    `;
    const rows = await query(sql);
    res.json(rows);
  })
);

// RIWAYAT TRANSAKSI TERBARU (BIAYA + PENDAPATAN)
app.get(
  "/dashboard/riwayat",
  asyncHandler(async (req, res) => {
    const sql = `
      SELECT * FROM (
        SELECT 
          keterangan AS nama,
          jumlah,
          tanggal,
          'pendapatan' AS tipe
        FROM pendapatan

        UNION ALL

        SELECT 
          nama_item AS nama,
          total AS jumlah,
          tanggal,
          'biaya' AS tipe
        FROM biaya
      ) AS transaksi
      ORDER BY tanggal DESC
      LIMIT 10;
    `;
    const rows = await query(sql);
    res.json(rows);
  })
);

// TREND BULANAN
app.get(
  "/dashboard/trend",
  asyncHandler(async (req, res) => {
    const sql = `
      SELECT 
        MONTH(tanggal) AS bulan,
        COALESCE(SUM(CASE WHEN tipe='pendapatan' THEN jumlah END), 0) AS total_pendapatan,
        COALESCE(SUM(CASE WHEN tipe='biaya' THEN jumlah END), 0) AS total_biaya
      FROM (
        SELECT tanggal, jumlah, 'pendapatan' AS tipe 
        FROM pendapatan

        UNION ALL

        SELECT tanggal, total AS jumlah, 'biaya' AS tipe 
        FROM biaya
      ) AS t
      GROUP BY MONTH(tanggal)
      ORDER BY bulan ASC;
    `;
    const rows = await query(sql);
    res.json(rows);
  })
);


//  GLOBAL ERROR HANDLER
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  if (res.headersSent) return next(err);
  res.status(500).json({ message: "Terjadi kesalahan di server" });
});



// START SERVER
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
