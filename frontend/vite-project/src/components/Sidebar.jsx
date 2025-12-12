import { Link, useNavigate } from "react-router-dom";

export default function Sidebar({ logout }) {
  const navigate = useNavigate();

 

  return (
    <div
      style={{
        width: "220px",            
        height: "100%",
        background: "#111",
        color: "white",
        padding: "20px",
        boxSizing: "border-box",
        overflowY: "auto",
      }}
    >
      <h2 style={{ marginBottom: 30, }}>Aplikasi Petani</h2>

      <div style={{ marginBottom: 20 }}>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          🏠 Dashboard
        </Link>
      </div>

      <div style={{ marginBottom: 20 }}>
        <Link to="/pendapatan" style={{ color: "white", textDecoration: "none" }}>
          💰 Pendapatan
        </Link>
      </div>

      <div style={{ marginBottom: 20 }}>
        <Link to="/biaya" style={{ color: "white", textDecoration: "none" }}>
          📦 Biaya Pengeluaran
        </Link>
      </div>

      <div style={{ marginBottom: 20 }}>
        <Link to="/item" style={{ color: "white", textDecoration: "none" }}>
          📋 Item Pertanian
        </Link>
      </div>

      
    </div>
  );
}