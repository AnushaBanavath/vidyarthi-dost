"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

export default function ProgressDashboard() {
  const { data: session } = useSession();
  const [dbData, setDbData] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (session?.user?.email) {
      async function loadStats() {
        try {
          const res = await fetch(`/api/progress?userId=${session.user.email}`);
          const data = await res.json();
          if (data && !data.error) setDbData(data);
        } catch (e) {
          console.error("Dashboard Fetch Error:", e);
        } finally {
          setLoading(false);
        }
      }
      loadStats();
    }
  }, [session]);

  if (loading) return <LoadingSkeleton />;

  // Data processing
  const history = dbData?.testHistory ? [...dbData.testHistory].reverse() : [];
  const lastTest = history[0] || { score: 0, total: 0, percentage: 0, difficulty: "N/A" };

  const getLevel = (count) => {
    if (count === 0) return "Beginner";
    if (count <= 2) return "Intermediate";
    return "Advanced";
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-10 font-sans text-slate-900">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-black text-slate-800 tracking-tighter uppercase">My Journey</h1>
            <p className="text-slate-400 font-medium">Tracking progress for {session?.user?.name || "Student"}</p>
          </div>
          <button 
            // FIXED: Now redirects to the tutor/chat instead of the landing page
            onClick={() => router.push('/tutor')} 
            className="px-6 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-sm hover:bg-slate-50 hover:border-indigo-200 transition-all shadow-sm flex items-center gap-2"
          >
            <span className="text-indigo-600">←</span> Back to Tutor
          </button>
        </div>

        {/* TOP STATS ROW */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <StatCard label="Current Level" value={getLevel(dbData?.testsTaken || 0)} icon="🌱" color="text-blue-600" bg="bg-blue-50" />
          <StatCard label="Tests Taken" value={dbData?.testsTaken || 0} icon="📄" color="text-purple-600" bg="bg-purple-50" />
          <StatCard label="Average Score" value={`${dbData?.averageScore || 0}%`} icon="📊" color="text-indigo-600" bg="bg-indigo-50" />
          <StatCard label="Best Score" value={`${dbData?.bestScore || 0}%`} icon="🏆" color="text-emerald-600" bg="bg-emerald-50" />
          <StatCard label="Last Score" value={`${lastTest.percentage}%`} icon="⏱️" color="text-orange-600" bg="bg-orange-50" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* LEFT COLUMN: PERFORMANCE RADIAL */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col items-center">
              <h3 className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-10">Last Test Accuracy</h3>
              
              <div className="relative w-48 h-48 mb-8">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#F1F5F9" strokeWidth="8" />
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#6366F1" strokeWidth="8" 
                    strokeDasharray="283" 
                    strokeDashoffset={283 - (283 * lastTest.percentage) / 100}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-black text-slate-800">{lastTest.percentage}%</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Accuracy</span>
                </div>
              </div>

              <div className="w-full space-y-5">
                <ProgressBar label="Correct" value={lastTest.score} total={lastTest.total} color="bg-emerald-400" />
                <ProgressBar label="Incorrect" value={lastTest.total - lastTest.score} total={lastTest.total} color="bg-rose-400" />
                <ProgressBar label="Completion" value={lastTest.total > 0 ? 100 : 0} total={100} color="bg-indigo-400" />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: AI INSIGHT & HISTORY */}
          <div className="lg:col-span-2 space-y-6">
            
            <div className="bg-gradient-to-r from-indigo-600 to-violet-600 p-8 rounded-[2.5rem] text-white shadow-lg relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="flex items-center gap-2 font-bold mb-3 text-lg">
                  AI Personal Insight 🤖
                </h3>
                <p className="text-indigo-50 leading-relaxed text-sm opacity-90">
                  {lastTest.percentage >= 80 
                    ? `Excellent mastery of ${lastTest.difficulty}! Your consistent scores suggest you're ready for more complex architectural challenges.`
                    : `You're making steady progress. Reviewing the chat history for ${lastTest.difficulty} will help clear up the conceptual gaps observed in your last test.`}
                </p>
              </div>
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2 mb-6">
                <div className="w-1.5 h-5 bg-indigo-600 rounded-full"></div> Assessment History
              </h3>
              
              <div className="space-y-4 max-h-[420px] overflow-y-auto pr-2 custom-scrollbar">
                {history.length > 0 ? history.map((test, i) => (
                  <div key={i} className="flex items-center justify-between p-5 rounded-2xl bg-slate-50 border border-transparent hover:border-indigo-100 hover:bg-white transition-all group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-xl group-hover:scale-110 transition-transform border border-slate-100">📘</div>
                      <div>
                        <p className="font-bold text-slate-700">{test.difficulty || "Technical Quiz"}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                          {test.date ? new Date(test.date).toLocaleDateString() : 'Recent'} 
                          {' • '} 
                          {test.date ? new Date(test.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-lg font-black text-indigo-600">{test.score}/{test.total}</span>
                      <p className="text-[10px] font-black text-slate-400">{test.percentage}%</p>
                    </div>
                  </div>
                )) : (
                  <div className="text-center py-10 text-slate-400 font-medium">No tests taken yet. Start learning to see your stats!</div>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

// Helper Components
function StatCard({ label, value, icon, color, bg }) {
  return (
    <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-50 flex flex-col items-center text-center hover:shadow-md transition-shadow">
      <div className={`w-12 h-12 ${bg} ${color} rounded-2xl flex items-center justify-center text-xl mb-4 shadow-inner`}>{icon}</div>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</p>
      <p className="text-2xl font-black text-slate-800 tracking-tight">{value}</p>
    </div>
  );
}

function ProgressBar({ label, value, total, color }) {
  const width = total > 0 ? (value / total) * 100 : 0;
  return (
    <div>
      <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider mb-2">
        <span className="text-slate-500">{label}</span>
        <span className="text-slate-800">{value}</span>
      </div>
      <div className="w-full h-1.5 bg-slate-100 rounded-full">
        <div className={`h-full ${color} rounded-full transition-all duration-1000`} style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="h-screen bg-slate-50 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-slate-400 font-bold animate-pulse uppercase tracking-widest text-xs">Analyzing Results...</p>
      </div>
    </div>
  );
}