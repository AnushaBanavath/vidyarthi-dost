'use client';
import { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import ReactMarkdown from 'react-markdown';

function CodingTutorContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const topic = searchParams.get("topic") || "General Coding"; 
  
  const [sessions, setSessions] = useState([]);
  const [currentChatId, setCurrentChatId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  const refreshSidebar = async () => {
    try {
      const res = await fetch('/api/tutor/history');
      const data = await res.json();
      setSessions(Array.isArray(data) ? data : []);
    } catch (err) { console.error("Sidebar load error", err); }
  };

  useEffect(() => { refreshSidebar(); }, []);

  const loadChat = async (id) => {
    if (loading) return;
    setCurrentChatId(id);
    setLoading(true);
    try {
      const res = await fetch(`/api/tutor/history?id=${id}`);
      const data = await res.json();
      setMessages(data.history || []);
    } catch (err) { console.error("Failed to load chat:", err); }
    finally { setLoading(false); }
  };

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, loading]);

  const startNewChat = () => {
    setCurrentChatId(null);
    setMessages([]);
  };

  const handleSend = async (e) => {
    if (e) e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = { role: 'user', content: input };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setLoading(true);
    setInput('');

    try {
      const response = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updatedMessages, chatId: currentChatId, topic: topic }),
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.text }]);
      if (!currentChatId && data.chatId) setCurrentChatId(data.chatId);
      refreshSidebar();
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: "⚠️ Connection error. Please try again." }]);
    } finally { setLoading(false); }
  };

  return (
    <div className="flex h-screen bg-[#020617] text-slate-200 font-sans overflow-hidden">
      
      {/* SIDEBAR */}
      <div className="w-80 bg-slate-900/50 backdrop-blur-xl border-r border-white/10 flex flex-col p-6 shadow-2xl">
        
        {/* LOGO & TOPIC */}
        <div className="mb-8">
          <h2 className="text-blue-500 text-2xl font-black tracking-tighter uppercase tracking-wider">Vidyarthi-Dost</h2>
          <div className="mt-1 px-2 py-0.5 bg-blue-500/10 border border-blue-500/20 rounded-md inline-block">
            <p className="text-[10px] text-blue-400 font-bold tracking-widest uppercase">{topic}</p>
          </div>
        </div>

        {/* TAKE TEST CARD - UPDATED REDIRECTION ONLY */}
        <div 
          onClick={() => router.push(`/test?topic=${encodeURIComponent(topic)}`)} 
          className="mb-8 p-5 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-700 border border-white/10 cursor-pointer transition-all hover:scale-[1.02] active:scale-95 shadow-lg group relative overflow-hidden"
        >
          <div className="relative z-10">
            <div className="text-2xl mb-2 group-hover:animate-bounce">📝</div>
            <h3 className="text-white font-bold text-lg leading-tight">Take Assessment</h3>
            <p className="text-indigo-100 text-xs mt-1 opacity-80">Validate your expertise & earn badges.</p>
          </div>
          <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-white/10 rounded-full blur-2xl transition-all group-hover:bg-white/20"></div>
        </div>

        <button 
          onClick={startNewChat} 
          className="w-full py-3 mb-6 rounded-xl border border-dashed border-slate-700 text-slate-400 font-bold text-sm hover:border-blue-500 hover:text-blue-400 transition-all bg-slate-800/30"
        >
          + Initialize New Chat
        </button>

        {/* HISTORY LIST */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4">Recent Sessions</p>
          {sessions.map((s) => (
            <div 
              key={s._id} 
              onClick={() => loadChat(s._id)} 
              className={`p-4 cursor-pointer rounded-xl text-sm font-medium border transition-all ${
                currentChatId === s._id 
                  ? 'bg-blue-600/10 border-blue-500/50 text-blue-400 shadow-[0_0_15px_rgba(37,99,235,0.1)]' 
                  : 'bg-transparent border-transparent text-slate-400 hover:bg-white/5 hover:text-slate-200'
              }`}
            >
              <span className="mr-2">📚</span> {s.title || "Untitled Session"}
            </div>
          ))}
        </div>

        <button 
          onClick={() => router.push('/analyze')} 
          className="mt-6 p-4 rounded-xl border border-white/5 bg-slate-800/50 text-slate-300 font-bold text-xs hover:bg-slate-700 transition-all text-center"
        >
          ← Return to Analyzer
        </button>
      </div>

      {/* MAIN CHAT AREA */}
      <div className="flex-1 flex flex-col p-6 lg:p-10 relative">
        
        {/* BG Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>

        {/* MESSAGES CONTAINER */}
        <div 
          ref={scrollRef} 
          className="flex-1 overflow-y-auto bg-slate-900/40 border border-white/5 rounded-[2.5rem] p-8 mb-6 shadow-inner relative z-10 custom-scrollbar backdrop-blur-sm"
        >
          {messages.length === 0 && !loading && (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-40">
              <div className="text-6xl group-hover:scale-110 transition-transform">🎓</div>
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-white tracking-tight">Vidyarthi-Dost AI Tutor</h3>
                <p className="text-sm">Ready to dive into <span className="text-blue-400 font-bold">{topic}</span>? Ask anything.</p>
              </div>
            </div>
          )}
          
          <div className="space-y-6">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-5 rounded-2xl leading-relaxed text-sm lg:text-base shadow-lg transition-all ${
                  m.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none border border-blue-500 shadow-blue-900/20' 
                    : 'bg-slate-800/80 text-slate-200 rounded-tl-none border border-white/5 backdrop-blur-md'
                }`}>
                  <div className="prose prose-invert prose-sm max-w-none prose-pre:bg-slate-950 prose-pre:border prose-pre:border-white/10">
                    <ReactMarkdown>
                      {m.content}
                    </ReactMarkdown>
                  </div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-3 text-blue-400 font-bold text-xs animate-pulse italic">
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
                Dost is formulating a response...
              </div>
            )}
          </div>
        </div>

        {/* INPUT FORM */}
        <form 
          onSubmit={handleSend} 
          className="relative z-10 flex gap-4 bg-slate-900/80 p-2 rounded-2xl border border-white/10 shadow-2xl backdrop-blur-xl"
        >
          <input 
            className="flex-1 bg-transparent p-4 outline-none text-sm font-medium placeholder:text-slate-600 ml-2" 
            value={input} 
            onChange={(e) => setInput(e.target.value)} 
            placeholder={`Master ${topic}—type your query here...`} 
          />
          <button 
            type="submit" 
            disabled={loading} 
            className={`px-8 rounded-xl font-black uppercase tracking-widest text-xs transition-all ${
              loading 
                ? 'bg-slate-800 text-slate-600 cursor-not-allowed' 
                : 'bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-900/40 active:scale-95'
            }`}
          >
            {loading ? "..." : "Send"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function CodingTutor() {
  return (
    <Suspense fallback={
      <div className="h-screen bg-[#020617] flex items-center justify-center text-blue-500 font-bold animate-pulse uppercase tracking-[0.3em]">
        Initializing AI Tutor...
      </div>
    }>
      <CodingTutorContent />
    </Suspense>
  );
}