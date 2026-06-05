"use client";
import { useEffect, useState } from "react";
import { Users, Activity, BarChart3, BookOpen, RefreshCw } from "lucide-react";

export default function AdminDashboard() {
  const [data, setData] = useState({ totalUsers: 0, totalTests: 0, avgScore: 0, recentActivity: [] });
  const [loading, setLoading] = useState(true);

  const refreshData = async () => {
    setLoading(true);
    const res = await fetch('/api/admin/stats');
    const result = await res.json();
    if (!result.error) setData(result);
    setLoading(false);
  };

  useEffect(() => { refreshData(); }, []);

  return (
    <div className="min-h-screen bg-[#020617] text-white p-8">
      {/* Header with Live Status */}
      <div className="flex justify-between items-start mb-10">
        <div>
          <h1 className="text-4xl font-black uppercase tracking-tight">Admin Dashboard</h1>
          <p className="text-slate-400">Monitoring real user performance on Vidyarthi-Dost.</p>
        </div>
        <button onClick={refreshData} className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all border border-white/10">
          <RefreshCw className={loading ? "animate-spin" : ""} size={20} />
        </button>
      </div>

      {/* Real Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <StatCard label="Total Registered" value={data.totalUsers} icon={<Users />} color="blue" />
        <StatCard label="Active Records" value={data.recentActivity.length} icon={<Activity />} color="purple" />
        <StatCard label="Avg. Platform Score" value={`${data.avgScore}%`} icon={<BarChart3 />} color="indigo" />
        <StatCard label="Total Tests Taken" value={data.totalTests} icon={<BookOpen />} color="orange" />
      </div>

      {/* Verified User Activity */}
      <div className="bg-slate-900/40 border border-white/5 rounded-[2.5rem] p-8 shadow-2xl">
        <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
          <div className="w-2 h-6 bg-blue-500 rounded-full"></div> Global User Activity
        </h3>
        
        <div className="space-y-4">
          {data.recentActivity.map((user, i) => (
            <div key={i} className="flex items-center justify-between p-6 rounded-3xl bg-white/5 border border-transparent hover:border-blue-500/30 transition-all group">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-blue-600/20 text-blue-400 rounded-2xl flex items-center justify-center font-black text-xl border border-blue-500/20">
                  {user.email[0].toUpperCase()}
                </div>
                <div>
                  <p className="font-bold text-slate-100 group-hover:text-blue-400 transition-colors">{user.email}</p>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">
                    Recent Topic: <span className="text-slate-300">{user.lastTopic}</span>
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black text-white">{user.avgAccuracy}%</span>
                <p className="text-[10px] text-blue-500 uppercase font-bold tracking-widest">Avg Accuracy</p>
              </div>
            </div>
          ))}
          {data.recentActivity.length === 0 && (
            <div className="text-center py-20 text-slate-500 font-medium italic">No test data available yet.</div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon, color }) {
  const themes = {
    blue: "text-blue-500 bg-blue-500/10",
    purple: "text-purple-500 bg-purple-500/10",
    indigo: "text-indigo-500 bg-indigo-500/10",
    orange: "text-orange-500 bg-orange-500/10"
  };
  return (
    <div className="bg-slate-900/60 p-7 rounded-[2.2rem] border border-white/5">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${themes[color]}`}>
        {icon}
      </div>
      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.15em] mb-1">{label}</p>
      <h2 className="text-4xl font-black tracking-tight">{value}</h2>
    </div>
  );
}