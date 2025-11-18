
import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Search, Loader2, Activity, Zap } from 'lucide-react';
import { generateBusinessReport } from './services/gemini';
import { AppState, GeneratedReport } from './types';
import TrendChart from './components/TrendChart';
import GroundingSources from './components/GroundingSources';
import InsightCard from './components/InsightCard';

const App: React.FC = () => {
  const [status, setStatus] = useState<AppState>(AppState.IDLE);
  const [report, setReport] = useState<GeneratedReport | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loadingMessage, setLoadingMessage] = useState('Initializing agent...');
  
  const messages = [
    "Scanning global news feeds...",
    "Reading Reddit & Discord communities...",
    "Identifying market pain points...",
    "Calculating revenue potential...",
    "Generating visual concepts...",
    "Finalizing opportunities..."
  ];

  const messageIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (status === AppState.LOADING) {
      let i = 0;
      setLoadingMessage(messages[0]);
      messageIntervalRef.current = window.setInterval(() => {
        i = (i + 1) % messages.length;
        setLoadingMessage(messages[i]);
      }, 2000);
    } else {
      if (messageIntervalRef.current) clearInterval(messageIntervalRef.current);
    }
    return () => {
      if (messageIntervalRef.current) clearInterval(messageIntervalRef.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  const handleGenerate = async () => {
    if (!process.env.API_KEY) {
      alert("Please set your API_KEY in the environment.");
      return;
    }
    
    setStatus(AppState.LOADING);
    setReport(null);
    
    try {
      const result = await generateBusinessReport(searchQuery);
      setReport(result);
      setStatus(AppState.SUCCESS);
    } catch (error) {
      console.error(error);
      setStatus(AppState.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 relative overflow-x-hidden selection:bg-indigo-500/30 font-sans">
      {/* Background Ambient Effects */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 py-12 relative z-10">
        
        {/* Header */}
        <header className="flex flex-col items-center text-center mb-16 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800/50 text-xs font-medium text-zinc-400 shadow-lg backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Live Market Intelligence
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-medium tracking-tight text-white">
            Market <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Insights.</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl leading-relaxed">
            Uncover hidden market opportunities by analyzing Reddit, Facebook Groups, and global news in real-time.
          </p>
        </header>

        {/* Input & Action Section */}
        <div className={`max-w-2xl mx-auto mb-20 flex flex-col gap-4 transition-all duration-500 ${status === AppState.SUCCESS ? 'opacity-0 h-0 overflow-hidden mb-0' : 'opacity-100'}`}>
          <div className="relative group">
             <div className="absolute -inset-0.5 bg-gradient-to-r from-zinc-700 to-zinc-600 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
             <div className="relative bg-zinc-900 border border-zinc-800 rounded-xl flex items-center transition-all focus-within:ring-1 focus-within:ring-zinc-700">
                <div className="pl-4 pr-3 text-zinc-500">
                  <Search size={18} />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Analyze a specific niche? (e.g. Sustainable Fashion, Web3 Gaming) - Optional"
                  className="flex-1 bg-transparent border-none outline-none text-zinc-200 placeholder-zinc-600 py-3.5 text-sm"
                  onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                />
             </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={status === AppState.LOADING}
            className="w-full bg-white hover:bg-zinc-200 text-zinc-950 h-16 rounded-xl font-bold text-lg transition-all transform active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-[0_0_40px_-10px_rgba(255,255,255,0.15)] group"
          >
            {status === AppState.LOADING ? (
              <>
                <Loader2 className="animate-spin text-indigo-600" size={24} />
                <span className="text-zinc-600">{loadingMessage}</span>
              </>
            ) : (
              <>
                <div className="bg-zinc-900 rounded-full p-1 group-hover:rotate-12 transition-transform">
                   <Sparkles size={18} className="text-yellow-300 fill-yellow-300" />
                </div>
                <span>Generate Tomorrow's Idea</span>
              </>
            )}
          </button>
        </div>

        {/* Success View */}
        {status === AppState.SUCCESS && report && (
          <div className="animate-fade-in-up space-y-12">
            
            {/* Global Pulse Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               <div className="lg:col-span-2">
                  <div className="flex items-center justify-between mb-6">
                     <h2 className="text-2xl font-serif text-white flex items-center gap-2">
                        <Activity className="text-indigo-400" size={24} />
                        Global Trend Pulse
                     </h2>
                     <button onClick={() => setStatus(AppState.IDLE)} className="text-xs text-zinc-400 hover:text-white underline">
                        New Search
                     </button>
                  </div>
                  <div className="bg-zinc-900/30 border border-white/5 rounded-2xl p-6">
                     <TrendChart data={report.globalTrends} />
                  </div>
               </div>
               
               <div className="lg:col-span-1 flex flex-col justify-end">
                  <div className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6 h-full flex flex-col">
                     <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-widest mb-4">Analysis Sources</h3>
                     <p className="text-zinc-400 text-sm mb-4">
                        These insights were derived from real-time analysis of the following live data streams:
                     </p>
                     <GroundingSources sources={report.rawGroundingChunks || []} />
                  </div>
               </div>
            </div>

            {/* Market Insights Grid */}
            <div>
               <h2 className="text-2xl font-serif text-white mb-8 flex items-center gap-2">
                  <Zap className="text-yellow-400" size={24} />
                  Market Opportunities
               </h2>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {report.insights.map((insight, index) => (
                     <div key={index} className="h-full">
                        <InsightCard insight={insight} />
                     </div>
                  ))}
               </div>
            </div>
          </div>
        )}

        {/* Error View */}
        {status === AppState.ERROR && (
          <div className="max-w-md mx-auto text-center p-8 bg-rose-500/5 border border-rose-500/20 rounded-2xl mt-12 animate-fade-in-up">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-rose-500/10 text-rose-400 mb-4">
              <Activity size={24} />
            </div>
            <h3 className="text-white font-semibold mb-2">Trend Analysis Failed</h3>
            <p className="text-zinc-400 text-sm">
              We couldn't connect to the global trend database. Please verify your API key and try again.
            </p>
            <button 
               onClick={() => setStatus(AppState.IDLE)}
               className="mt-6 px-6 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm text-white font-medium transition-colors"
            >
               Try Again
            </button>
          </div>
        )}

      </div>
      
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
