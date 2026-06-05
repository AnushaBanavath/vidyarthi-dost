"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function Landing() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showSubText, setShowSubText] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) setIsLoggedIn(true);

    // Trigger the subtext animation after the main title shows up
    const timer = setTimeout(() => setShowSubText(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative h-screen overflow-hidden bg-[#0a0a0a] text-white">
      {/* Background Decorative Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full" />

      {/* 🔹 Navbar (Cleaned up) */}
      <nav className="relative z-10 flex justify-between items-center px-8 py-6">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-bold tracking-tighter"
        >
          VIDYARTHI DOST <span className="text-purple-500">.</span>
        </motion.h1>

        <div className="flex items-center gap-4">
          {!isLoggedIn ? (
            <>
              <button
                onClick={() => router.push("/login")}
                className="text-sm font-medium hover:text-purple-400 transition-colors"
              >
                Sign In
              </button>
              <button
                onClick={() => router.push("/signup")}
                className="px-5 py-2 bg-white text-black text-sm font-bold rounded-full hover:bg-gray-200 transition-all"
              >
                Get Started
              </button>
            </>
          ) : (
            <div className="flex items-center gap-6">
               <button 
                onClick={() => router.push("/dashboard")}
                className="text-sm font-medium text-purple-400 hover:underline"
              >
                Go to Dashboard
              </button>
              <button
                onClick={() => {
                  localStorage.removeItem("user");
                  setIsLoggedIn(false);
                }}
                className="px-4 py-2 border border-red-500/50 text-red-500 rounded-lg text-sm hover:bg-red-500 hover:text-white transition-all"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* 🔹 Center Content with Sequential Animation */}
      <div className="relative z-10 flex flex-col items-center justify-center h-[75vh] text-center px-4">
        
        <AnimatePresence mode="wait">
          {!showSubText ? (
            <motion.h1
              key="main-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
              transition={{ duration: 0.8, ease: "circOut" }}
              className="text-6xl md:text-8xl font-black tracking-tight"
            >
              Vidyarthi Dost 🚀
            </motion.h1>
          ) : (
            <motion.div
              key="sub-content"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center"
            >
              <motion.h2 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"
              >
                Your Personal AI Assistant
              </motion.h2>
              
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-6 text-gray-400 max-w-lg text-lg"
              >
                Empowering students with smart tools for resumes, coding, and market trends.
              </motion.p>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                onClick={() => router.push(isLoggedIn ? "/dashboard" : "/signup")}
                className="mt-10 px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full font-bold text-lg hover:shadow-[0_0_30px_-5px_rgba(147,51,234,0.5)] transition-all"
              >
                {isLoggedIn ? "Enter Workspace" : "Join for Free"}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </main>
  );
}