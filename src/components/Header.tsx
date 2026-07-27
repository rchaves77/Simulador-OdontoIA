import React from 'react';
import { 
  Sparkles, 
  BookOpen, 
  MessageSquareCode, 
  Trophy, 
  BarChart3, 
  Bot,
  Building2,
  User,
  Award
} from 'lucide-react';
import { UserStats } from '../types';

interface HeaderProps {
  activeTab: 'theory' | 'simulator' | 'gamification' | 'manager' | 'assistant';
  setActiveTab: (tab: 'theory' | 'simulator' | 'gamification' | 'manager' | 'assistant') => void;
  userStats: UserStats;
  clinicName: string;
  setClinicName: (name: string) => void;
  secretaryName: string;
  setSecretaryName: (name: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  userStats,
  clinicName,
  setClinicName,
  secretaryName,
  setSecretaryName,
}) => {
  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40 shadow-md">
      {/* Top Banner Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-inner">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                Simulador OdontoIA
              </h1>
              <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                MVP Gamificado
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Treinador de Secretárias de Clínicas Odontológicas
            </p>
          </div>
        </div>

        {/* Clinic & Secretary Info Bar */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          {/* Clinic Name Selector */}
          <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
            <Building2 className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-slate-400 hidden sm:inline">Clínica:</span>
            <input
              type="text"
              value={clinicName}
              onChange={(e) => setClinicName(e.target.value)}
              className="bg-transparent text-white font-medium focus:outline-none focus:ring-1 focus:ring-emerald-500 rounded px-1 w-28 sm:w-36"
              title="Clique para editar o nome da clínica"
            />
          </div>

          {/* Secretary Name Input */}
          <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
            <User className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-slate-400 hidden sm:inline">Secretária:</span>
            <input
              type="text"
              value={secretaryName}
              onChange={(e) => setSecretaryName(e.target.value)}
              className="bg-transparent text-white font-medium focus:outline-none focus:ring-1 focus:ring-blue-500 rounded px-1 w-28 sm:w-36"
              title="Clique para editar o nome da secretária"
            />
          </div>

          {/* Score & Level Badge */}
          <div className="flex items-center gap-2 bg-emerald-950/60 border border-emerald-800/60 px-3 py-1.5 rounded-lg">
            <Award className="w-4 h-4 text-emerald-400" />
            <div>
              <div className="font-bold text-emerald-300 flex items-center gap-1">
                <span>{userStats.totalScore}</span>
                <span className="text-[10px] text-emerald-400/80 font-normal">pts</span>
              </div>
              <div className="text-[10px] text-emerald-200 font-medium truncate max-w-[120px]">
                {userStats.badge}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-slate-950 border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 flex items-center overflow-x-auto no-scrollbar py-1">
          <button
            onClick={() => setActiveTab('theory')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
              activeTab === 'theory'
                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Módulo 1: Teoria & 4 Regras</span>
          </button>

          <button
            onClick={() => setActiveTab('simulator')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all relative ${
              activeTab === 'simulator'
                ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/20'
                : 'text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            <MessageSquareCode className="w-4 h-4" />
            <span>Módulo 2: Simulador WhatsApp</span>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </button>

          <button
            onClick={() => setActiveTab('gamification')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
              activeTab === 'gamification'
                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Trophy className="w-4 h-4" />
            <span>Módulo 3: Gamificação & Ranking</span>
          </button>

          <button
            onClick={() => setActiveTab('manager')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
              activeTab === 'manager'
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Relatório do Gestor</span>
            <span className="bg-blue-500/20 text-blue-300 text-[9px] px-1.5 py-0.2 rounded border border-blue-500/30 font-semibold">
              Dono
            </span>
          </button>

          <button
            onClick={() => setActiveTab('assistant')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
              activeTab === 'assistant'
                ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Bot className="w-4 h-4" />
            <span>Assistente de Scripts IA</span>
          </button>
        </div>
      </div>
    </header>
  );
};
