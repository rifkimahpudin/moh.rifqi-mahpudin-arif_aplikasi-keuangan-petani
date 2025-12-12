import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Register() {
  const [username, setU] = useState("");
  const [password, setP] = useState("");

  const register = async (e) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      alert("Username dan password wajib diisi!");
      return;
    }

    try {
      await axios.post("http://localhost:5000/register", {
        username,
        password,
      });

      alert("Registrasi berhasil! Silakan login.");
    } catch {
      alert("Username sudah dipakai!");
    }
  };

  return (
    <div
      className="
        min-h-screen w-full 
        bg-cover bg-center 
        flex items-center justify-center 
        p-6 
        overflow-auto
      "
      style={{
        backgroundImage: `url('/sawah.jpg')`,
      }}
    >
      {/* GLASS CARD */}
      <div
        className="
          w-full max-w-md p-8 rounded-2xl

          bg-white/20 backdrop-blur-xl 
          shadow-2xl border border-white/30
        
          text-center
        "
      >
        <h1 className="text-3xl font-extrabold text-green-800 mb-2">
          Daftar Akun
        </h1>

        <p className="text-gray-100 font-semibold mb-6 tracking-wide">
          Buat akun baru untuk melanjutkan
        </p>

        <form onSubmit={register} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setU(e.target.value)}
            className="
              w-full p-3 rounded-lg 
              bg-white/40 border border-white/50 
              focus:ring-2 focus:ring-green-600 
              outline-none text-[15px]
            "
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setP(e.target.value)}
            className="
              w-full p-3 rounded-lg 
              bg-white/40 border border-white/50 
              focus:ring-2 focus:ring-green-600 
              outline-none text-[15px]
            "
          />

          <button
            type="submit"
            className="
              w-full py-3 bg-green-600 text-white rounded-lg 
              font-semibold text-[16px] 
              hover:bg-green-700 transition
            "
          >
            Daftar
          </button>
        </form>

        <p className="text-sm text-white mt-4">
          Sudah punya akun?{" "}
          <Link
            to="/"
            className="text-green-300 font-semibold hover:underline"
          >
            Login di sini
          </Link>
        </p>
      </div>
    </div>
  );
}
