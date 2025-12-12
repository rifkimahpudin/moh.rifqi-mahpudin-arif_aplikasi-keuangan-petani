import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      toast.error("Username dan password wajib diisi!");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/login", {
        username,
        password,
      });

      if (res.data.token) {
        localStorage.setItem("username", username);
        localStorage.setItem("token", res.data.token);
        onLogin();
      } else {
        toast.error("Login gagal!");
      }
    } catch {
      toast.error("Username atau password salah!");
    }
  };

  return (
    <div
      className="h-screen w-screen bg-cover bg-center flex items-center justify-center p-4"
      style={{
        backgroundImage: `url('/sawah.jpg')`,
      }}
    >
      {/* GLASS CARD */}
      <div className="
        w-full max-w-md p-8 rounded-2xl 
        
        bg-white/20 backdrop-blur-xl 
        shadow-2xl border border-white/30
        
        text-center
      ">
        <h1 className="text-3xl font-extrabold text-green-800 mb-2">
          Aplikasi Petani
        </h1>

        <p className="text-gray-100 font-semibold mb-6 tracking-wide">
          Selamat datang diaplikasi petani silahkan login untuk melanjutkan
        </p>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="text"
            placeholder="Username"
            className="w-full p-3 rounded-lg bg-white/40 border border-white/50 focus:ring-2 focus:ring-green-600 outline-none"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded-lg bg-white/40 border border-white/50 focus:ring-2 focus:ring-green-600 outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-all"
          >
            Login
          </button>
        </form>

        <p className="mt-4 text-white text-sm">
          Belum punya akun?{" "}
          <Link to="/register" className="text-green-300 font-semibold hover:underline">
            Daftar sekarang
          </Link>
        </p>
      </div>
    </div>
  );
}
