"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { RefreshCw, Rocket, TrendingUp, Cpu, Award, Lightbulb, Activity } from "lucide-react";

export default function TrendDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/trends");
      if (!res.ok) throw new Error("Failed to fetch");
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error("Data fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 20000);
    return () => clearInterval(interval);
  }, []);

  if (!data) return (
    <div className="flex h-screen items-center justify-center bg-slate-50">
      <div className="text-center animate-pulse text-indigo-700 font-mono font-bold italic">
        INITIALIZING_SYSTEM_CORE...
      </div>
    </div>
  );

  return (
    <div className="relative min-h-screen w-full bg-[#f8fafc] text-slate-900 font-sans overflow-x-hidden">
      
      {/* 🔹 ATMOSPHERIC BACKGROUND GRADIENT */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-br from-indigo-100/40 via-blue-50/20 to-transparent" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-sky-100/30 blur-[150px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto p-4 md:p-10 space-y-8">
        
        {/* 🚀 HEADER SECTION */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 py-4">
          <div>
            <h1 className="text-3xl font-black text-slate-950 tracking-tighter drop-shadow-sm">
              INTELLIGENCE <span className="text-indigo-700">PULSE</span>
            </h1>
            <p className="text-[10px] text-slate-700 uppercase tracking-[0.4em] font-black mt-1">
              Live Telemetry & Market Logic
            </p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={fetchData} 
              className="p-3 bg-white border border-slate-300 rounded-2xl hover:bg-slate-50 hover:border-indigo-400 transition-all shadow-sm"
            >
              <RefreshCw size={18} className={loading ? "animate-spin text-indigo-700" : "text-slate-700"} />
            </button>
            <button 
              onClick={() => router.push("/analyze")} 
              className="px-6 py-3 bg-indigo-700 text-black rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-indigo-800 transition-all shadow-lg shadow-indigo-200 flex items-center gap-2"
            >
              <Rocket size={14} /> Deep Analysis
            </button>
          </div>
        </header>

        {/* 🔹 TOP ROW: GRADIENT COMPACT METRICS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Momentum Box */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="bg-white border border-slate-200 p-7 rounded-[2.5rem] shadow-xl shadow-slate-200/60 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 via-blue-50/30 to-transparent z-0"/>
            <div className="relative z-10 flex justify-between items-start">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-800">Growth Momentum</span>
                <h3 className="text-6xl font-black text-indigo-700 mt-2 tracking-tighter">
                    {data.growthRate}
                </h3>
              </div>
              <div className="p-3 bg-indigo-100 rounded-xl text-indigo-700 border border-indigo-200 shadow-sm">
                <TrendingUp size={24} />
              </div>
            </div>
            <div className="relative z-10 mt-7 h-2 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200">
              <motion.div initial={{ width: 0 }} animate={{ width: "75%" }} className="h-full bg-indigo-600 shadow-[0_0_12px_rgba(79,70,229,0.4)]" />
            </div>
          </motion.div>

          {/* AI Intelligence Box */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.1 }} 
            className="bg-white border border-slate-200 p-7 rounded-[2.5rem] flex flex-col justify-center shadow-xl shadow-slate-200/60 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-50/40 to-transparent z-0"/>
            <div className="relative z-10 flex items-center gap-2.5 mb-4">
              <div className="p-2.5 bg-emerald-100 rounded-lg text-emerald-800 border border-emerald-200 shadow-sm">
                <Cpu size={18} />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-900">Core Intelligence</span>
            </div>
            <p className="relative z-10 text-slate-950 leading-relaxed italic text-sm font-bold">
              "{data.analysis}"
            </p>
          </motion.div>
        </div>

        {/* 🔹 MIDDLE SECTION: SKILL STACK */}
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 0.2 }} 
          className="bg-white/95 border border-slate-200 p-8 rounded-[2.5rem] backdrop-blur-md shadow-2xl shadow-slate-200/50"
        >
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-amber-100 rounded-2xl border border-amber-300 text-amber-800 shadow-sm">
                <Lightbulb size={20} />
              </div>
              <div>
                <h2 className="text-lg font-black uppercase tracking-tight text-slate-950">Critical Skill Evolution</h2>
                <p className="text-[10px] text-slate-700 font-black uppercase tracking-[0.2em] mt-0.5">Ver: 2026.03</p>
              </div>
            </div>
            <span className="text-[9px] font-black text-slate-800 uppercase bg-slate-200 px-3 py-1 rounded-full border border-slate-300 shadow-sm">Network Synced</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {data.skills?.map((skill, i) => (
              <span key={i} className="px-6 py-3.5 bg-white border border-slate-300 rounded-2xl text-sm font-black text-slate-800 hover:border-indigo-600 hover:text-indigo-700 hover:shadow-lg transition-all cursor-default shadow-sm">
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        {/* 🔹 BOTTOM SECTION: MARKET ANALYSIS */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.3 }}
          className="bg-white border border-slate-200 rounded-[3rem] p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.06)] relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-50/40 to-transparent z-0"/>
          
          <div className="relative z-10 flex items-center gap-5 mb-10">
            <div className="p-4 bg-indigo-100 rounded-3xl border border-indigo-300 text-indigo-800 shadow-sm">
              <Activity size={26} />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase tracking-tight text-slate-950">Market Target Analysis</h2>
              <p className="text-[10px] text-slate-700 font-black uppercase tracking-widest">Global Position Availability</p>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.topRoles?.map((role, i) => (
              <div key={i} className="p-6 rounded-[2rem] bg-white border border-slate-200 hover:border-indigo-500 hover:bg-indigo-50/30 hover:shadow-xl transition-all group overflow-hidden shadow-sm">
                <div className="flex justify-between items-center mb-5">
                  <span className={`text-[9px] font-black px-2.5 py-1 rounded-lg uppercase tracking-wider shadow-sm ${role.trend === 'UP' ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' : 'bg-slate-100 text-slate-800 border border-slate-300'}`}>
                    {role.trend === "UP" ? "Demand Surge" : "Active"}
                  </span>
                  <div className="w-9 h-9 flex items-center justify-center bg-slate-100 rounded-xl group-hover:bg-indigo-100 transition-all border border-slate-200 group-hover:border-indigo-300 shadow-sm">
                    <Award size={16} className="text-slate-700 group-hover:text-indigo-700 transition-colors" />
                  </div>
                </div>
                <h4 className="font-black text-slate-950 text-sm mb-5 leading-snug h-10 line-clamp-2">{role.role}</h4>
                <div className="flex items-end justify-between border-t border-slate-200 pt-4 group-hover:border-indigo-300 transition-all">
                  <p className="text-3xl font-black text-indigo-700 tabular-nums">{role.count}</p>
                  <span className="text-[10px] font-black text-slate-700 uppercase pb-1 group-hover:text-indigo-950 transition-all">Positions</span>
                </div>
              </div>
            ))}
          </div>

          
        </motion.div>

      </div>
    </div>
  );
}