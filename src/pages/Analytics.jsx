import { LineChart, Activity, Target, Zap } from 'lucide-react';

export default function Analytics() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Performance Analytics</h1>
        <p className="text-slate-400">Track your progress over time across different skill domains.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="glass-panel p-6 border-l-4 border-l-primary">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-slate-400 text-sm font-medium">Technical Score</p>
              <h3 className="text-3xl font-bold text-white mt-1">92%</h3>
            </div>
            <div className="bg-primary/20 p-3 rounded-lg text-primary">
              <Zap size={24} />
            </div>
          </div>
          <p className="text-green-400 text-sm flex items-center gap-1">+5% from last month</p>
        </div>

        <div className="glass-panel p-6 border-l-4 border-l-purple-500">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-slate-400 text-sm font-medium">Behavioral Score</p>
              <h3 className="text-3xl font-bold text-white mt-1">78%</h3>
            </div>
            <div className="bg-purple-500/20 p-3 rounded-lg text-purple-400">
              <Target size={24} />
            </div>
          </div>
          <p className="text-green-400 text-sm flex items-center gap-1">+12% from last month</p>
        </div>

        <div className="glass-panel p-6 border-l-4 border-l-green-500">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-slate-400 text-sm font-medium">STAR Framework Usage</p>
              <h3 className="text-3xl font-bold text-white mt-1">8/10</h3>
            </div>
            <div className="bg-green-500/20 p-3 rounded-lg text-green-400">
              <Activity size={24} />
            </div>
          </div>
          <p className="text-slate-400 text-sm flex items-center gap-1">Consistent performance</p>
        </div>
      </div>

      {/* Mock Chart Area */}
      <div className="glass-panel p-8">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold text-white">Score History</h3>
          <select className="bg-slate-800 border border-slate-700 text-white text-sm rounded-lg px-4 py-2 focus:outline-none focus:border-primary">
            <option>Last 30 Days</option>
            <option>Last 3 Months</option>
            <option>All Time</option>
          </select>
        </div>
        
        <div className="h-64 w-full bg-slate-800/50 rounded-xl border border-slate-700/50 flex flex-col items-center justify-center text-slate-500 gap-4">
          <LineChart size={48} className="opacity-50" />
          <p className="text-sm font-medium">Chart visualization requires external charting library (e.g. Recharts)</p>
          <div className="flex items-end gap-4 h-32 mt-4 px-8 w-full max-w-lg opacity-50">
            <div className="w-1/5 bg-primary/40 rounded-t h-1/2"></div>
            <div className="w-1/5 bg-primary/60 rounded-t h-2/3"></div>
            <div className="w-1/5 bg-primary/80 rounded-t h-3/4"></div>
            <div className="w-1/5 bg-primary rounded-t h-full"></div>
            <div className="w-1/5 bg-primary rounded-t h-[90%]"></div>
          </div>
        </div>
      </div>
    </div>
  );
}