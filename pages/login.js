import { useState } from "react";
import axios from "axios";
import { saveToken } from "../utils/auth";
import "tailwindcss/tailwind.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const login = async () => {
    if (!/^\S+@\S+\.\S+$/.test(email)) return setMsg("Valid email required");
    if (password.length < 6) return setMsg("Password must be at least 6 characters");

    try {
      const res = await axios.post("http://localhost:5000/login", { email, password });
      saveToken(res.data.token);
      window.location.href = "/dashboard";
    } catch (err) {
      setMsg(err.response?.data?.message || "Invalid login");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-lg p-8 rounded-xl w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">Welcome Back</h1>

        <p className="text-center text-red-500 mb-3">{msg}</p>

        <input
          className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-300 outline-none mb-4"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-300 outline-none mb-4"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          onClick={login}
        >
          Login
        </button>

        <p className="mt-4 text-center">
          Don’t have an account?{" "}
          <a href="/register" className="text-blue-600 underline">
            Register
          </a>
        </p>
      </div>
    </div>
  );
}
