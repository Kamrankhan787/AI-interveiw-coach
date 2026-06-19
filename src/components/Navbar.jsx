import { Link, useLocation } from 'react-router-dom';
import { Bot, Home, Upload, Mic, BarChart2, PieChart } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: 'Dashboard', icon: Home },
    { path: '/upload', label: 'Upload', icon: Upload },
    { path: '/interview', label: 'Interview', icon: Mic },
    { path: '/results', label: 'Results', icon: BarChart2 },
    { path: '/analytics', label: 'Analytics', icon: PieChart },
  ];

  return (
    <nav className="border-b border-slate-800 bg-dark/50 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-white font-bold text-xl tracking-tight">
          <div className="bg-primary/20 p-2 rounded-lg text-primary">
            <Bot size={24} />
          </div>
          AI Interview Coach
        </Link>
        <div className="flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive 
                    ? 'bg-slate-800 text-white' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <Icon size={18} />
                <span className="hidden md:inline">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}