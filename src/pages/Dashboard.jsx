import { Link } from 'react-router-dom';
import { Play, FileText, TrendingUp, Award } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="mb-10">
        <h1 className="text-4xl font-extrabold text-white mb-2">Welcome back, Alex.</h1>
        <p className="text-slate-400 text-lg">Ready to ace your next technical interview?</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-panel p-6 flex flex-col items-center justify-center text-center">
          <div className="bg-green-500/20 text-green-400 p-4 rounded-full mb-4">
            <Award size={32} />
          </div>
          <h3 className="text-3xl font-bold text-white">85</h3>
          <p className="text-slate-400 text-sm">Avg Interview Score</p>
        </div>
        <div className="glass-panel p-6 flex flex-col items-center justify-center text-center">
          <div className="bg-blue-500/20 text-blue-400 p-4 rounded-full mb-4">
            <TrendingUp size={32} />
          </div>
          <h3 className="text-3xl font-bold text-white">+12%</h3>
          <p className="text-slate-400 text-sm">Improvement this week</p>
        </div>
        <div className="glass-panel p-6 flex flex-col items-center justify-center text-center">
          <div className="bg-purple-500/20 text-purple-400 p-4 rounded-full mb-4">
            <FileText size={32} />
          </div>
          <h3 className="text-3xl font-bold text-white">4</h3>
          <p className="text-slate-400 text-sm">Completed Mocks</p>
        </div>
        <div className="glass-panel p-6 flex flex-col justify-center">
          <Link to="/upload" className="bg-primary hover:bg-primary/90 text-white font-semibold py-4 px-6 rounded-xl flex items-center justify-center gap-2 transition-transform hover:scale-105 active:scale-95">
            <Play size={20} />
            Start New Session
          </Link>
        </div>
      </div>
    </div>
  );
}