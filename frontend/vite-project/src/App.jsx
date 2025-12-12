import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import "./index.css";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Biaya from "./pages/Biaya";
import Pendapatan from "./pages/Pendapatan";
import Item from "./pages/Item";

import Login from "./auth/Login";
import Register from "./auth/Register";

// Auto logout ketika tab ditutup
window.addEventListener("beforeunload", () => {
  localStorage.removeItem("token");
  localStorage.removeItem("username");
});

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isLogin, setIsLogin] = useState(!!localStorage.getItem("token"));
  const [showMenu, setShowMenu] = useState(false);

  const username = localStorage.getItem("username") || "User";
  const initial = username.charAt(0).toUpperCase();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setIsLogin(false);
  };

  // Jika belum login
  if (!isLogin) {
    return (
      <>
        <Toaster position="top-right" />
        <Routes>
          <Route
            path="/"
            element={<Login onLogin={() => setIsLogin(true)} />}
          />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </>
    );
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Toaster position="top-right" />

      {/* SIDEBAR */}
      <div
        style={{
          width: sidebarOpen ? "220px" : "0px",
          position: "fixed",
          top: 0,
          left: 0,
          height: "100vh",
          overflow: "hidden",
          background: "#111",
          transition: "0.3s",
          zIndex: 20,
        }}
      >
        <Sidebar logout={logout} />
      </div>

      {/* MAIN CONTENT */}
      <div
        style={{
          flex: 1,
          marginLeft: sidebarOpen ? "220px" : "0px",
          transition: "0.3s",
          background: "#f8f9fa",
          minHeight: "100vh",
        }}
      >
        {/* TOPBAR */}
        <div
          style={{
            height: "65px",
            background: "white",
            borderBottom: "1px solid #e5e7eb",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 20px",
            position: "sticky",
            top: 0,
            zIndex: 50,
          }}
        >
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{
              background: "transparent",
              border: "none",
              fontSize: 26,
              cursor: "pointer",
            }}
          >
            ☰
          </button>

          <div style={{ position: "relative" }}>
            <button
              onClick={() => setShowMenu(!showMenu)}
              style={{
                width: 45,
                height: 45,
                borderRadius: "50%",
                background: "#16a34a",
                color: "white",
                border: "none",
                fontSize: 18,
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              {initial}
            </button>

            {showMenu && (
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  marginTop: 10,
                  background: "white",
                  width: 180,
                  borderRadius: 10,
                  boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
                }}
              >
                <div
                  style={{
                    padding: 12,
                    fontWeight: "bold",
                    background: "#f3f4f6",
                    borderBottom: "1px solid #ddd",
                  }}
                >
                  {username}
                </div>

                <button style={menuItem}>Profil</button>
                <button style={menuItem}>Pengaturan</button>

                <button
                  onClick={logout}
                  style={{ ...menuItem, color: "red", fontWeight: "bold" }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>

       
        {/* PAGE CONTENT */}
        <div
          style={{
            padding: "20px",
            width: "100%",
            maxWidth: "1300px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/pendapatan" element={<Pendapatan />} />
            <Route path="/biaya" element={<Biaya />} />
            <Route path="/item" element={<Item />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

const menuItem = {
  width: "100%",
  padding: "10px 15px",
  background: "white",
  border: "none",
  textAlign: "left",
  cursor: "pointer",
};

export default App;
