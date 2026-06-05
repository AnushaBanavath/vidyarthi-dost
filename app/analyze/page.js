"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AnalyzePage() {
  const router = useRouter();

  const [file, setFile] = useState(null);
  const [github, setGithub] = useState("");
  const [role, setRole] = useState("");
  const [jobDesc, setJobDesc] = useState(""); 
  const [roles, setRoles] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const res = await fetch("/api/trends");
        const data = await res.json();
        setRoles(data.topRoles || []);
      } catch (err) {
        console.error("Failed to fetch roles", err);
      }
    };
    fetchRoles();
  }, []);

  const handleAnalyze = async () => {
    if (!file || (!role && !jobDesc)) {
      return alert("Please upload a resume and either select a role or paste a job description.");
    }
    setLoading(true);
    const formData = new FormData();
    formData.append("resume", file);
    formData.append("githubUsername", github);
    const finalRequirements = jobDesc.trim() ? jobDesc : `Target Role: ${role}`;
    formData.append("jobDescription", finalRequirements);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Server error");
      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error("Analysis failed:", error);
      alert("Analysis failed. Please check your API configuration.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-blue-500/30">
      
      {/* Ambient Background Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute top-[20%] -right-[10%] w-[30%] h-[30%] bg-indigo-600/10 blur-[100px] rounded-full"></div>
      </div>

      <div className="relative z-10 p-6 md:p-12 max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-5xl font-black tracking-tighter mb-2">
              Skill Gap <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Analyzer</span>
            </h1>
            <p className="text-slate-500 font-medium">Precision AI Audit for your Professional Roadmap</p>
          </div>
          <button onClick={() => router.push("/trends")} className="text-xs font-bold text-slate-500 hover:text-white transition-all uppercase tracking-widest bg-white/5 px-4 py-2 rounded-lg border border-white/10">
            ← Back to Trends
          </button>
        </div>

        {/* Input Section */}
        <div className="bg-white/[0.02] border border-white/10 rounded-[2.5rem] p-8 md:p-10 mb-10 backdrop-blur-3xl shadow-2xl">
          <div className="grid md:grid-cols-3 gap-8 mb-10">
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-widest font-black text-blue-400/80">01. Resume (PDF)</label>
              <input type="file" accept=".pdf" onChange={(e) => setFile(e.target.files[0])} className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-500 transition-all bg-slate-900/50 p-1.5 rounded-2xl border border-white/5" />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-widest font-black text-blue-400/80">02. GitHub Profile</label>
              <input type="text" placeholder="e.g. dev_user" value={github} onChange={(e) => setGithub(e.target.value)} className="w-full p-4 bg-slate-900/50 border border-white/5 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/40 transition-all text-sm" />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-widest font-black text-blue-400/80">03. Target Role</label>
              <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full p-4 bg-slate-900/50 border border-white/5 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/40 text-sm font-semibold appearance-none">
                <option value="" className="bg-slate-950">Select Role</option>
                {roles.map((r, i) => <option key={i} value={r.role} className="bg-slate-950">{r.role}</option>)}
              </select>
            </div>
          </div>
          <div className="space-y-3 border-t border-white/5 pt-8">
            <label className="text-[10px] uppercase tracking-widest font-black text-blue-400/80">04. Custom Job Description (Optional)</label>
            <textarea placeholder="Paste the job description here for a hyper-personalized gap analysis..." value={jobDesc} onChange={(e) => setJobDesc(e.target.value)} className="w-full p-6 bg-slate-900/50 border border-white/5 rounded-[2rem] outline-none min-h-[150px] text-sm focus:ring-2 focus:ring-blue-500/40 transition-all resize-none" />
          </div>
        </div>

        <button onClick={handleAnalyze} disabled={loading} className={`w-full py-6 rounded-3xl text-xl font-black uppercase tracking-[0.2em] transition-all transform active:scale-95 mb-16 shadow-2xl ${loading ? "bg-slate-800 text-slate-600" : "bg-blue-600 hover:bg-blue-500 text-white shadow-blue-900/20"}`}>
          {loading ? "AI is Analyzing..." : "Analyze My Skills"}
        </button>

        {/* Results Dashboard */}
        {result && (
          <div className="space-y-8 animate-in slide-in-from-bottom-10 duration-700">
            
            <div className="grid md:grid-cols-12 gap-6">
              {/* MATCH SCORE */}
              <div className="md:col-span-4 bg-gradient-to-br from-blue-600 to-indigo-800 p-10 rounded-[3rem] shadow-xl flex flex-col justify-center items-center text-center">
                <p className="text-[10px] uppercase tracking-widest font-black text-blue-100 mb-2">Match Accuracy</p>
                <h2 className="text-8xl font-black text-white">{result.score}%</h2>
              </div>

              {/* STRENGTHS & GAPS */}
              <div className="md:col-span-8 grid md:grid-cols-2 gap-6">
                <div className="bg-emerald-500/5 border border-emerald-500/20 p-8 rounded-[2.5rem]">
                  <h3 className="text-emerald-400 font-black uppercase text-xs tracking-widest mb-6 flex items-center gap-2">
                    <span className="bg-emerald-500/20 px-2 py-1 rounded-lg">✔</span> Existing Strengths
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {result.matchingSkills?.map((s, i) => <span key={i} className="bg-emerald-500/10 text-emerald-300 px-3 py-1.5 rounded-xl text-xs font-bold border border-emerald-500/10">{s}</span>)}
                  </div>
                </div>
                <div className="bg-rose-500/5 border border-rose-500/20 p-8 rounded-[2.5rem]">
                  <h3 className="text-rose-400 font-black uppercase text-xs tracking-widest mb-6 flex items-center gap-2">
                    <span className="bg-rose-500/20 px-2 py-1 rounded-lg">✖</span> Critical Gaps
                  </h3>
                  <div className="space-y-3">
                    {result.missingSkills?.map((s, i) => (
                      <div key={i} className="flex justify-between items-center bg-white/5 p-3 rounded-2xl border border-white/5">
                        <span className="text-xs font-bold text-slate-300 ml-1">{s}</span>
                        <button onClick={() => router.push(`/tutor?topic=${s}`)} className="text-[9px] font-black uppercase bg-rose-600 px-3 py-1.5 rounded-lg hover:bg-white hover:text-rose-600 transition-all">Fix →</button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* CERTIFICATIONS & PROJECTS SECTION */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* GLOBAL CERTIFICATIONS */}
              <div className="bg-amber-400/5 border border-amber-400/20 p-8 rounded-[3rem]">
                <h3 className="text-amber-300 font-black uppercase text-xs tracking-widest mb-6">🏆 Recommended Certifications</h3>
                <div className="grid grid-cols-1 gap-3">
                  {result.certifications?.map((cert, i) => (
                    <div key={i} className="flex items-center gap-4 bg-slate-900/50 p-4 rounded-2xl border border-white/5 hover:border-amber-400/40 transition-all">
                      <div className="h-2 w-2 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]"></div>
                      <span className="text-xs font-bold text-slate-300">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* ROADMAP PROJECTS */}
              <div className="bg-indigo-500/5 border border-indigo-500/20 p-8 rounded-[3rem]">
                <h3 className="text-indigo-300 font-black uppercase text-xs tracking-widest mb-6">🚀 Recommended Projects</h3>
                <div className="space-y-4">
                  {result.miniProjects?.map((p, i) => (
                    <div key={i} className="bg-slate-900/50 p-5 rounded-2xl border border-white/5">
                      <p className="text-xs font-black text-indigo-400 mb-2">{p.split(":")[0]}</p>
                      <p className="text-[10px] text-slate-500 leading-relaxed italic">{p.split(":")[1] || p}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* STRATEGIC RESUME TIPS - FULL WIDTH */}
            <div className="bg-blue-500/5 border border-blue-500/20 p-10 rounded-[3.5rem]">
              <h3 className="text-blue-300 font-black uppercase text-xs tracking-widest mb-8 flex items-center gap-3">
                <span className="bg-blue-500/20 p-2 rounded-xl text-sm">💡</span> AI-Generated Resume Optimization Tips
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {result.resumeTips?.map((tip, i) => (
                  <div key={i} className="flex gap-4 group">
                    <span className="text-blue-500 font-black">0{i+1}</span>
                    <p className="text-xs text-slate-400 leading-relaxed group-hover:text-slate-200 transition-colors">{tip}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}