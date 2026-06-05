"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Login() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");

  const handleLogin = () => {
    const userData = localStorage.getItem("userData");
    const storedUser = userData ? JSON.parse(userData) : null;

    if (!storedUser) {
      alert("No user found, please signup first");
      return;
    }

    if (
      username === storedUser.username &&
      password === storedUser.password &&
      role === storedUser.role
    ) {
      localStorage.setItem("role", role);
      role === "admin" ? router.push("/admin") : router.push("/trends");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    // Vibrant Animated Gradient Background
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 animate-gradient-xy">
      
      {/* Glassmorphism Card */}
      <div className="bg-white/20 backdrop-blur-lg p-10 rounded-3xl shadow-2xl w-[400px] border border-white/30">
        
        <div className="text-center mb-8">
          <h2 className="text-4xl font-extrabold text-white tracking-tight">
            Welcome Back
          </h2>
          <p className="text-white/80 mt-2 text-sm">Please enter your details</p>
        </div>

        <div className="space-y-5">
          {/* ROLE SELECT */}
          <div>
            <label className="block text-white text-xs font-semibold uppercase mb-1 ml-1">Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full p-3 bg-white/10 border border-white/20 rounded-xl text-white outline-none focus:ring-2 focus:ring-pink-300 transition-all cursor-pointer appearance-none"
            >
              <option className="text-black" value="user">👤 Login as User</option>
              <option className="text-black" value="admin">🔑 Login as Admin</option>
            </select>
          </div>

          {/* USERNAME */}
          <div>
            <label className="block text-white text-xs font-semibold uppercase mb-1 ml-1">Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              className="w-full p-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 outline-none focus:ring-2 focus:ring-pink-300 transition-all"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block text-white text-xs font-semibold uppercase mb-1 ml-1">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full p-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 outline-none focus:ring-2 focus:ring-pink-300 transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* LOGIN BUTTON */}
          <button
            onClick={handleLogin}
            className="w-full py-3 mt-4 bg-gradient-to-r from-pink-500 to-orange-400 text-white font-bold rounded-xl shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            Sign In
          </button>
        </div>

        {/* ✅ FIXED SIGNUP LINK */}
        <p className="text-center text-white/60 text-xs mt-8">
          Don't have an account?{" "}
          <Link
            href="/signup"
            className="text-white font-bold hover:underline cursor-pointer"
          >
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  );
}