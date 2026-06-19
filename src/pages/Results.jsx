import { CheckCircle2, XCircle, ChevronRight, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Results() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Interview Results</h2>
          <p className="text-slate-400">Session completed on Oct 24, 2026</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-white font-medium transition-colors">
          <Download size={18} />
          Export PDF
        </button>
      </div>

      {/* Score Overview */}
      <div className="glass-panel p-8 flex flex-col md:flex-row items-center gap-8">
        <div className="relative w-40 h-40 shrink-0">
          {/* Circular Progress Mock */}
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="#1E293B" strokeWidth="10" />
            <circle cx="50" cy="50" r="45" fill="none" stroke="#3B82F6" strokeWidth="10" strokeDasharray="283" strokeDashoffset="42.45" strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-black text-white">85</span>
            <span className="text-slate-400 text-xs uppercase tracking-wider font-semibold">Score</span>
          </div>
        </div>
        
        <div className="flex-1 space-y-4">
          <h3 className="text-2xl font-bold text-white">Great Job!</h3>
          <p className="text-slate-300">Your technical knowledge is highly aligned with the Senior Backend Engineer role. However, there is room for improvement in structuring your behavioral answers.</p>
          
          <div className="flex gap-4 pt-4">
            <div className="flex-1 bg-green-500/10 border border-green-500/20 rounded-lg p-4">
              <h4 className="flex items-center gap-2 text-green-400 font-semibold mb-2">
                <CheckCircle2 size={18} /> Strengths
              </h4>
              <ul className="text-sm text-slate-300 list-disc list-inside space-y-1">
                <li>Deep understanding of distributed systems.</li>
                <li>Clear and concise technical explanations.</li>
              </ul>
            </div>
            <div className="flex-1 bg-red-500/10 border border-red-500/20 rounded-lg p-4">
              <h4 className="flex items-center gap-2 text-red-400 font-semibold mb-2">
                <XCircle size={18} /> Areas to Improve
              </h4>
              <ul className="text-sm text-slate-300 list-disc list-inside space-y-1">
                <li>Remember to state the "Result" in STAR format.</li>
                <li>Include more concrete metrics in examples.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Answer Breakdown */}
      <h3 className="text-xl font-bold text-white mt-12 mb-4">Detailed Breakdown</h3>
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="glass-panel p-6">
            <div className="flex justify-between items-start mb-4">
              <h4 className="text-white font-semibold flex-1">Q{i}: How do you optimize a slow API?</h4>
              <span className="px-3 py-1 bg-slate-800 rounded text-sm text-slate-300 font-medium ml-4">Score: 90/100</span>
            </div>
            <div className="bg-slate-900/50 rounded-lg p-4 mb-4 text-sm text-slate-300 border border-slate-800">
              <span className="text-primary font-medium mr-2">Feedback:</span>
              Excellent breakdown of database indexing, caching layers, and load balancing. You successfully utilized the STAR method to structure your response.
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center pt-8">
        <Link to="/analytics" className="flex items-center gap-2 text-primary hover:text-white font-semibold transition-colors">
          View full analytics <ChevronRight size={20} />
        </Link>
      </div>
    </div>
  );
}