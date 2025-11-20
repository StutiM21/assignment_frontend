import { useState } from "react";
import axios from "axios";
import "tailwindcss/tailwind.css";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const register = async () => {
    if (!name) return setMsg("Name required");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setMsg("Valid email required");
    if (password.length < 6) return setMsg("Password must be at least 6 characters");

    try {
      await axios.post("http://localhost:5000/register", { name, email, password });
      window.location.href = "/login";
    } catch (err) {
      setMsg(err.response?.data?.message || "Error while registering");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-lg p-8 rounded-xl w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">Create Account</h1>

        <p className="text-center text-red-500 mb-3">{msg}</p>

        <input
          className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-300 outline-none mb-4"
          placeholder="Full Name"
          onChange={(e) => setName(e.target.value)}
        />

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
          className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
          onClick={register}
        >
          Register
        </button>

        <p className="mt-4 text-center">
          Already have an account?{" "}
          <a href="/login" className="text-blue-600 underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
