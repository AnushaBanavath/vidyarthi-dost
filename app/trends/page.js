"use client";

import TrendDashboard from "@/components/TrendDashboard";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ChevronLeft, Activity, Globe, Cpu, ShieldCheck } from "lucide-react";

export default function TrendsPage() {
  const router = useRouter();

  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(circle at top, #0a0f1f 0%, #020408 100%)",
      color: "#e2e8f0",
      fontFamily: "Inter, monospace"
    }}>
      
      {/* 1. HEADER */}
      <header style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "20px 40px", borderBottom: "1px solid rgba(255,255,255,0.05)",
        backgroundColor: "rgba(3, 4, 7, 0.7)", backdropFilter: "blur(20px)",
        position: "sticky", top: 0, zIndex: 100
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <button 
            onClick={() => router.push("/")}
            style={{
              background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
              color: "#fff", padding: "8px 15px", borderRadius: "8px", cursor: "pointer",
              display: "flex", alignItems: "center", gap: "5px", fontSize: "12px"
            }}
          >
            <ChevronLeft size={16} /> BACK
          </button>
          <h1 style={{ fontWeight: 900, fontSize: "18px", letterSpacing: "1px" }}>
            MARKET <span style={{ color: "#06b6d4" }}>INTELLIGENCE</span>
          </h1>
        </div>

        <div style={{ display: "flex", gap: "20px" }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "9px", color: "#06b6d4", fontWeight: "bold" }}>SYSTEM STATUS</div>
            <div style={{ fontSize: "11px", opacity: 0.5 }}>NODE_SYNC_09</div>
          </div>
          <div style={{ padding: "10px", background: "rgba(255,255,255,0.03)", borderRadius: "10px" }}>
            <Globe size={20} color="#06b6d4" />
          </div>
        </div>
      </header>

      {/* 2. TELEMETRY BAR */}
      <div style={{
        display: "flex", gap: "40px", padding: "12px 40px",
        background: "rgba(6, 182, 212, 0.03)", borderBottom: "1px solid rgba(255,255,255,0.03)"
      }}>
        <TelemetryItem icon={<Activity size={12}/>} label="LATENCY" value="24ms" color="#10b981" />
        <TelemetryItem icon={<ShieldCheck size={12}/>} label="PROTOCOL" value="AES-256" color="#3b82f6" />
        <TelemetryItem icon={<Cpu size={12}/>} label="ENGINE" value="GEMINI 1.5" color="#a855f7" />
      </div>

      {/* 3. CONTENT AREA */}
      <main style={{ padding: "40px" }}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "32px",
            minHeight: "70vh",
            overflow: "hidden",
            boxShadow: "0 40px 100px rgba(0,0,0,0.5)"
          }}
        >
          {/* Dashboard Title Bar */}
          <div style={{
            padding: "20px 30px", borderBottom: "1px solid rgba(255,255,255,0.05)",
            background: "rgba(255,255,255,0.01)", display: "flex", justifyContent: "space-between"
          }}>
            <div style={{ display: "flex", gap: "8px" }}>
              <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#ff5f56" }} />
              <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#ffbd2e" }} />
              <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#27c93f" }} />
            </div>
            <div style={{ fontSize: "10px", fontWeight: "bold", opacity: 0.3, letterSpacing: "2px" }}>
              NEURAL_PIPELINE_VIEWER
            </div>
          </div>

          <div style={{ padding: "40px" }}>
            <TrendDashboard />
          </div>
        </motion.div>
      </main>
    </div>
  );
}

function TelemetryItem({ icon, label, value, color }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <span style={{ color: color }}>{icon}</span>
      <span style={{ fontSize: "10px", fontWeight: "bold", color: "#555" }}>{label}:</span>
      <span style={{ fontSize: "10px", fontWeight: "bold", color: "#aaa" }}>{value}</span>
    </div>
  );
}