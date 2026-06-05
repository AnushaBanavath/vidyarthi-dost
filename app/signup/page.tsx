"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

import { FcGoogle } from "react-icons/fc";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Signup() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");

  const handleSignup = () => {
    if (!name || !username || !password) {
      alert("Please fill all fields");
      return;
    }

    const userData = { name, username, password, role };
    localStorage.setItem("userData", JSON.stringify(userData));

    alert("Signup successful! 🚀");
    router.push("/login");
  };

  // ✅ REAL SOCIAL LOGIN
  const handleSocialSignup = (provider: string) => {
    signIn(provider);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50 px-4">
      <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md border border-gray-100">
        
        <div className="text-center mb-8">
          <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Join us!
          </h2>
          <p className="text-gray-500 mt-2">
            Start your journey with a few clicks.
          </p>
        </div>

        {/* Social Buttons */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          
          {/* Google */}
          <button
            onClick={() => handleSocialSignup("google")}
            className="flex items-center justify-center py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all active:scale-95"
          >
            <FcGoogle size={22} />
          </button>

          {/* GitHub */}
          <button
            onClick={() => handleSocialSignup("github")}
            className="flex items-center justify-center py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all active:scale-95"
          >
            <FaGithub size={22} className="text-black" />
          </button>

          {/* LinkedIn (not connected yet) */}
          <button
            onClick={() => alert("LinkedIn login coming soon")}
            className="flex items-center justify-center py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all active:scale-95"
          >
            <FaLinkedin size={22} className="text-blue-600" />
          </button>

        </div>

        <div className="relative mb-8 text-center">
          <hr className="border-gray-200" />
          <span className="absolute left-1/2 -translate-x-1/2 -top-3 bg-white px-4 text-xs text-gray-400 uppercase font-medium">
            Or continue with email
          </span>
        </div>

        {/* Form */}
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-gray-900"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Username"
            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-gray-900"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-gray-900"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-gray-900"
          >
            <option value="user">Individual User</option>
            <option value="admin">Administrator</option>
          </select>

          <button
            onClick={handleSignup}
            className="w-full py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-[0.98] mt-4"
          >
            Create My Account
          </button>
        </div>

        <p className="text-sm text-center mt-8 text-gray-600">
          Already have an account?{" "}
          <span
            className="text-blue-600 font-semibold cursor-pointer hover:underline"
            onClick={() => router.push("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
