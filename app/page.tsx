'use client';

import { useState } from 'react';
import WelcomePortal from '@/components/WelcomePortal';
import SimulationLab from '@/components/SimulationLab';
import AIArchitect from '@/components/AIArchitect';
import Leaderboard from '@/components/Leaderboard';
import { LayoutDashboard, Microscope, Cpu, BarChart3, Binary } from 'lucide-react';

const TABS = [
  { id: 'portal', label: 'Welcome Portal', icon: LayoutDashboard },
  { id: 'lab', label: 'Simulation Lab', icon: Microscope },
  { id: 'architect', label: 'AI Architect', icon: Cpu },
  { id: 'leaderboard', label: 'Leaderboard', icon: BarChart3 }
];

export default function Home() {
  const [activeTab, setActiveTab] = useState('portal');

  return (
    <div className="min-h-screen bg-black text-white selection:bg-emerald-500 selection:text-black">
      {/* Header / Sidebar Navigation */}
      <aside className="fixed left-0 top-0 bottom-0 w-80 bg-zinc-950 border-r border-zinc-800 p-8 hidden lg:flex flex-col z-50">
        <div className="flex items-center gap-3 mb-16">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
            <Binary className="w-6 h-6 text-black" />
          </div>
          <h1 className="text-2xl font-black uppercase tracking-tighter">PCE PORTAL</h1>
        </div>

        <nav className="space-y-2 flex-1">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 font-bold ${activeTab === tab.id
                  ? 'bg-zinc-800 text-white shadow-[0_4px_20px_rgba(0,0,0,0.5)]'
                  : 'text-zinc-500 hover:text-zinc-200 hover:bg-zinc-900'
                }`}
            >
              <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-emerald-400' : ''}`} />
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="bg-zinc-900/50 p-6 rounded-3xl border border-zinc-800">
          <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-4">Community Impact</p>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-zinc-300 text-sm">CO2 Offset</span>
              <span className="text-emerald-400 font-mono text-sm">+52.4t</span>
            </div>
            <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
              <div className="w-2/3 h-full bg-emerald-500"></div>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Nav Top */}
      <div className="lg:hidden p-6 border-b border-zinc-800 flex justify-between items-center bg-zinc-950 sticky top-0 z-50">
        <h1 className="text-lg font-black uppercase">PCE PORTAL</h1>
        <div className="flex gap-4">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={activeTab === tab.id ? 'text-emerald-400' : 'text-zinc-600'}
            >
              <tab.icon className="w-6 h-6" />
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <main className="lg:ml-80 p-6 lg:p-12">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Active Component Rendering */}
          <div className="animate-in fade-in slide-in-from-top-4 duration-500">
            {activeTab === 'portal' && <WelcomePortal />}
            {activeTab === 'lab' && <SimulationLab />}
            {activeTab === 'architect' && <AIArchitect />}
            {activeTab === 'leaderboard' && <Leaderboard />}
          </div>
        </div>
      </main>

      {/* Background Decorative Elements */}
      <div className="fixed top-0 right-0 -z-10 w-[500px] h-[500px] bg-emerald-500/5 blur-[120px] rounded-full"></div>
      <div className="fixed bottom-0 left-0 -z-10 w-[500px] h-[500px] bg-blue-500/5 blur-[120px] rounded-full"></div>
    </div>
  );
}
