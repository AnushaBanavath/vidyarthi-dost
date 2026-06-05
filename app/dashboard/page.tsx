"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { 
  FileSearch, Terminal, TrendingUp, Sparkles, 
  LogOut, Clock, LayoutGrid, ArrowRight 
} from "lucide-react";

/* --- SHARED STYLES --- */
const glassStyle = {
  background: "rgba(255, 255, 255, 0.03)",
  backdropFilter: "blur(15px)",
  border: "1px solid rgba(255, 255, 255, 0.1)",
  borderRadius: "24px",
};

export default function Dashboard() {
  const router = useRouter();
  const [username, setUsername] = useState("Student");

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "user") { router.push("/login"); return; }
    setUsername(localStorage.getItem("username") || "Student");
  }, [router]);

  return (
    <div style={{
      minHeight: "100-screen",
      backgroundColor: "#030303",
      color: "#fff",
      fontFamily: "Inter, system-ui, sans-serif",
      position: "relative",
      overflowX: "hidden",
      paddingBottom: "50px"
    }}>
      
      {/* 1. DYNAMIC COLOR BACKGROUND */}
      <div style={{ position: "fixed", inset: 0, zIndex: 0 }}>
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          style={{
            position: "absolute", top: "-10%", left: "-10%",
            width: "60%", height: "60%",
            background: "radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)",
            filter: "blur(80px)"
          }} 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, delay: 2 }}
          style={{
            position: "absolute", bottom: "-10%", right: "-10%",
            width: "50%", height: "50%",
            background: "radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, transparent 70%)",
            filter: "blur(80px)"
          }} 
        />
      </div>

      {/* 2. NAVIGATION */}
      <nav style={{
        position: "relative", zIndex: 10,
        display: "flex", justifyContent: "space-between",
        alignItems: "center", padding: "30px 50px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <div style={{
            background: "linear-gradient(135deg, #8b5cf6, #3b82f6)",
            padding: "10px", borderRadius: "12px", boxShadow: "0 10px 20px rgba(139, 92, 246, 0.3)"
          }}>
            <LayoutGrid size={22} color="white" />
          </div>
          <div style={{ lineHeight: 1 }}>
            <div style={{ fontWeight: 900, letterSpacing: "2px", fontSize: "14px" }}>VIDYARTHI</div>
            <div style={{ opacity: 0.4, fontSize: "10px", fontWeight: "bold" }}>INTELLIGENCE</div>
          </div>
        </div>

        <button 
          onClick={() => { localStorage.removeItem("role"); router.push("/login"); }}
          style={{
            background: "rgba(255,50,50,0.1)",
            border: "1px solid rgba(255,50,50,0.2)",
            color: "#ff4d4d", padding: "10px 20px",
            borderRadius: "50px", fontSize: "11px", fontWeight: "bold",
            cursor: "pointer", display: "flex", alignItems: "center", gap: "8px"
          }}
        >
          LOGOUT <LogOut size={14} />
        </button>
      </nav>

      {/* 3. HERO */}
      <header style={{
        position: "relative", zIndex: 10,
        textAlign: "center", marginTop: "40px", marginBottom: "60px"
      }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "8px",
          background: "rgba(139, 92, 246, 0.1)", border: "1px solid rgba(139, 92, 246, 0.2)",
          padding: "6px 16px", borderRadius: "50px",
          color: "#a78bfa", fontSize: "10px", fontWeight: "bold", letterSpacing: "2px"
        }}>
          <Sparkles size={14} /> SYSTEM SYNCHRONIZED
        </div>
        <h1 style={{ fontSize: "clamp(3rem, 8vw, 5rem)", fontWeight: 900, marginTop: "20px" }}>
          Hello, <span style={{ color: "#8b5cf6" }}>{username}</span>
        </h1>
        <p style={{ color: "#888", maxWidth: "500px", margin: "10px auto", fontSize: "18px" }}>
          Select a specialized module to begin your intelligence-led workflow.
        </p>
      </header>

      {/* 4. VERTICAL STACK CARDS */}
      <section style={{
        position: "relative", zIndex: 10,
        maxWidth: "800px", margin: "0 auto", padding: "0 20px",
        display: "flex", flexDirection: "column", gap: "25px"
      }}>
        <ModuleCard 
          title="Resume Analyzer" 
          desc="Deep-scan for ATS compatibility and industrial scoring."
          icon={<FileSearch size={28} />}
          color="#3b82f6"
          onClick={() => router.push("/analyze")}
        />
        <ModuleCard 
          title="AI Coding Tutor" 
          desc="Logic visualizer and conceptual deep-dives for engineers."
          icon={<Terminal size={28} />}
          color="#a855f7"
          onClick={() => router.push("/tutor")}
        />
        <ModuleCard 
          title="Web Trends" 
          desc="Real-time tech market intelligence and sentiment mapping."
          icon={<TrendingUp size={28} />}
          color="#10b981"
          onClick={() => router.push("/trends")}
        />
      </section>
    </div>
  );
}

/* --- CARD COMPONENT --- */
function ModuleCard({ title, desc, icon, color, onClick }: any) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, x: 10 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      style={{
        ...glassStyle,
        padding: "30px",
        display: "flex",
        alignItems: "center",
        gap: "30px",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden"
      }}
    >
      {/* Background Glowing Orb */}
      <div style={{
        position: "absolute", right: "-20px", top: "-20px",
        width: "100px", height: "100px", background: color,
        filter: "blur(60px)", opacity: 0.1
      }} />

      {/* Color Changing Icon Box */}
      <motion.div 
        animate={{ 
          boxShadow: [`0 0 0px ${color}`, `0 0 20px ${color}`, `0 0 0px ${color}`] 
        }}
        transition={{ duration: 3, repeat: Infinity }}
        style={{
          background: "rgba(255,255,255,0.05)",
          padding: "20px", borderRadius: "18px",
          color: color, border: `1px solid ${color}44`
        }}
      >
        {icon}
      </motion.div>

      <div style={{ flex: 1 }}>
        <h3 style={{ fontSize: "22px", fontWeight: "bold", marginBottom: "5px" }}>{title}</h3>
        <p style={{ color: "#666", fontSize: "14px", fontWeight: "medium" }}>{desc}</p>
      </div>

      <div style={{ color: "rgba(255,255,255,0.2)" }}>
        <ArrowRight size={24} />
      </div>
    </motion.div>
  );
}