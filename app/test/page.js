"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";

export default function AssessmentPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();
  const topic = searchParams.get("topic") || "General Coding";

  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState({});
  const [finalScore, setFinalScore] = useState(0);

  useEffect(() => {
    if (session?.user?.email) {
      async function getTest() {
        try {
          const res = await fetch(`/api/test?userId=${session.user.email}&topic=${encodeURIComponent(topic)}`);
          const data = await res.json();
          setQuestions(data.questions || []);
        } catch (err) {
          console.error("Failed to load test:", err);
        } finally {
          setLoading(false);
        }
      }
      getTest();
    }
  }, [topic, session]);

  const handleSubmit = async () => {
    let score = 0;
    questions.forEach((q, i) => {
      if (answers[i]?.trim() === q.correctAnswer?.trim()) score++;
    });

    setFinalScore(score);
    setShowResult(true);

    // Sync to database
    try {
      await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          userId: session.user.email, 
          score, 
          total: questions.length,
          difficulty: topic 
        })
      });
    } catch (err) {
      console.error("Progress sync failed:", err);
    }
  };

  if (loading) return (
    <div className="h-screen bg-[#020617] flex flex-col items-center justify-center">
      <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-blue-400 font-medium tracking-widest animate-pulse text-sm uppercase">Generating Questions...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 p-6 flex items-center justify-center">
      <div className="max-w-3xl w-full">
        {!showResult ? (
          <div className="space-y-8">
            <header className="text-center mb-12">
              <span className="text-blue-500 text-xs font-bold uppercase tracking-[0.3em] bg-blue-500/10 px-4 py-2 rounded-full">
                Assessment: {topic}
              </span>
              <h1 className="text-4xl font-black text-white mt-4">Knowledge Check</h1>
            </header>

            {questions.map((q, i) => (
              <div key={i} className="bg-slate-900/40 border border-white/5 p-8 rounded-[2rem]">
                <h3 className="text-xl font-semibold text-white mb-6">{q.question}</h3>
                <div className="grid gap-3">
                  {q.options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setAnswers({ ...answers, [i]: opt })}
                      className={`w-full text-left p-4 rounded-2xl border transition-all ${
                        answers[i] === opt ? 'bg-blue-600 border-blue-400 text-white' : 'bg-white/5 border-transparent text-slate-400 hover:bg-white/10'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            
            <button 
              onClick={handleSubmit} 
              disabled={Object.keys(answers).length < questions.length}
              className="w-full py-5 font-black rounded-2xl bg-blue-600 text-white hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500"
            >
              Finish Assessment
            </button>
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-900/50 rounded-[4rem] border border-blue-500/20">
            <h2 className="text-6xl font-black text-white mb-4">{finalScore}/{questions.length}</h2>
            <h2 className="text-2xl font-bold text-white mb-2">Assessment Complete</h2>
            <p className="text-slate-400 mb-10">Your progress has been synced.</p>
            {/* Redirecting to Student Progress Dashboard */}
            <button 
              onClick={() => router.push('/progress')} 
              className="bg-white text-black px-12 py-4 rounded-full font-bold hover:bg-blue-500 transition-all shadow-lg"
            >
              View My Progress
            </button>
          </div>
        )}
      </div>
    </div>
  );
}