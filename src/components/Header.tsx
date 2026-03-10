import { Activity } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-rose-100 p-2 rounded-lg">
            <Activity className="w-6 h-6 text-rose-600" />
          </div>
          <span className="text-xl font-semibold text-slate-900 tracking-tight">HemoScan</span>
        </div>
        <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-slate-900 transition-colors">Dashboard</a>
          <a href="#" className="hover:text-slate-900 transition-colors">History</a>
          <a href="#" className="hover:text-slate-900 transition-colors">Settings</a>
        </nav>
      </div>
    </header>
  );
}
