import React from 'react';
import { 
  Home,
  Sparkles, 
  BookOpen, 
  MessageSquareCode, 
  Trophy, 
  BarChart3, 
  Bot,
  Building2,
  User,
  Award,
  ChevronDown,
  Users,
  Settings,
  Crown,
  Lock,
  Key,
  LogOut
} from 'lucide-react';
import { UserStats, Clinic, SecretaryProfile, AppUser } from '../types';

interface HeaderProps {
  activeTab: 'home' | 'theory' | 'simulator' | 'gamification' | 'manager' | 'assistant';
  setActiveTab: (tab: 'home' | 'theory' | 'simulator' | 'gamification' | 'manager' | 'assistant') => void;
  userStats: UserStats;
  clinics: Clinic[];
  secretaries: SecretaryProfile[];
  activeClinicId: string;
  activeSecretaryId: string;
  currentUser: AppUser | null;
  onSelectClinicAndSecretary: (clinicId: string, secretaryId: string) => void;
  onOpenManageModal: () => void;
  onOpenLoginModal: () => void;
  onLogout?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  userStats,
  clinics,
  secretaries,
  activeClinicId,
  activeSecretaryId,
  currentUser,
  onSelectClinicAndSecretary,
  onOpenManageModal,
  onOpenLoginModal,
  onLogout,
}) => {
  const currentClinic = clinics.find((c) => c.id === activeClinicId) || clinics[0];
  const currentSecretary = secretaries.find((s) => s.id === activeSecretaryId) || secretaries[0];

  // Filter secretaries for active clinic
  const availableSecretaries = secretaries.filter((s) => s.clinicId === activeClinicId);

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
                Simulador IA para Clínicas
              </h1>
              <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Multiclínica Pro
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Treinamento de Atendimento & Painel do Gestor (Odonto, Fisio, Fono, Med, Psico)
            </p>
          </div>
        </div>

        {/* Clinic & Secretary Selectors & Management */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs">
          {/* Clinic Selector */}
          {currentUser && currentUser.role !== 'SUPER_ADMIN' ? (
            <div className="flex items-center gap-1.5 bg-slate-800/90 px-3 py-1.5 rounded-xl border border-slate-700/80">
              <Building2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="text-white font-semibold text-xs truncate max-w-[160px]">
                {currentClinic?.name || 'Sua Clínica'}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 bg-slate-800/90 px-3 py-1.5 rounded-xl border border-slate-700/80">
              <Building2 className="w-3.5 h-3.5 text-emerald-400" />
              <select
                value={activeClinicId}
                onChange={(e) => {
                  const newClinicId = e.target.value;
                  const firstSec = secretaries.find((s) => s.clinicId === newClinicId) || secretaries[0];
                  onSelectClinicAndSecretary(newClinicId, firstSec ? firstSec.id : activeSecretaryId);
                }}
                className="bg-transparent text-white font-medium focus:outline-none cursor-pointer border-none text-xs"
                title="Alternar Clínica"
              >
                {clinics.map((c) => (
                  <option key={c.id} value={c.id} className="bg-slate-900 text-white">
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Secretary Selector */}
          <div className="flex items-center gap-1.5 bg-slate-800/90 px-3 py-1.5 rounded-xl border border-slate-700/80">
            <User className="w-3.5 h-3.5 text-blue-400" />
            <select
              value={activeSecretaryId}
              onChange={(e) => onSelectClinicAndSecretary(activeClinicId, e.target.value)}
              className="bg-transparent text-white font-medium focus:outline-none cursor-pointer border-none text-xs"
              title="Alternar Secretária em Treinamento"
            >
              {availableSecretaries.map((s) => (
                <option key={s.id} value={s.id} className="bg-slate-900 text-white">
                  {s.name} ({s.role})
                </option>
              ))}
            </select>
          </div>

          {/* Login / Role / Logout Section */}
          {currentUser ? (
            <div className="flex items-center gap-1.5">
              <button
                onClick={onOpenLoginModal}
                className={`px-3 py-1.5 rounded-xl flex items-center gap-1.5 font-bold transition-all shadow-sm border ${
                  currentUser.role === 'SUPER_ADMIN'
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30'
                    : currentUser.role === 'CLINIC_OWNER'
                    ? 'bg-blue-500/20 text-blue-300 border-blue-500/40 hover:bg-blue-500/30'
                    : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30'
                }`}
                title="Sessão de Usuário e Troca de Conta"
              >
                {currentUser.role === 'SUPER_ADMIN' ? (
                  <Crown className="w-3.5 h-3.5 text-amber-400" />
                ) : currentUser.role === 'CLINIC_OWNER' ? (
                  <Building2 className="w-3.5 h-3.5 text-blue-400" />
                ) : (
                  <Key className="w-3.5 h-3.5 text-emerald-400" />
                )}
                <span className="truncate max-w-[110px]">
                  {currentUser.name}
                </span>
              </button>

              {onLogout && (
                <button
                  onClick={onLogout}
                  className="px-2.5 py-1.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 font-bold transition-all flex items-center gap-1 text-xs shadow-sm hover:text-white"
                  title="Sair da conta (Logout)"
                >
                  <LogOut className="w-3.5 h-3.5 text-red-400" />
                  <span>Sair</span>
                </button>
              )}
            </div>
          ) : (
            <button
              onClick={onOpenLoginModal}
              className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 font-bold transition-all shadow-sm flex items-center gap-1.5 text-xs"
              title="Fazer Login no Sistema"
            >
              <Key className="w-3.5 h-3.5 text-emerald-400" />
              <span>Entrar</span>
            </button>
          )}

          {/* Manage Profiles Trigger Button */}
          <button
            onClick={onOpenManageModal}
            className="bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-700 hover:border-emerald-500/50 text-xs font-semibold px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-all shadow-sm"
            title="Incluir ou Excluir Clínicas e Secretárias"
          >
            <Settings className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Gerenciar Perfis</span>
          </button>

          {/* Score & Level Badge */}
          <div className="flex items-center gap-2 bg-emerald-950/60 border border-emerald-800/60 px-3 py-1.5 rounded-xl">
            <Award className="w-4 h-4 text-emerald-400" />
            <div>
              <div className="font-bold text-emerald-300 flex items-center gap-1">
                <span>{userStats.totalScore}</span>
                <span className="text-[10px] text-emerald-400/80 font-normal">pts</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-slate-950 border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 flex items-center overflow-x-auto no-scrollbar py-1">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
              activeTab === 'home'
                ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                : 'text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Home className="w-4 h-4" />
            <span>Apresentação & Dores do Gestor</span>
          </button>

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
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30 font-bold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Dashboard do Gestor & IA</span>
            <span className="bg-blue-500/20 text-blue-300 text-[9px] px-1.5 py-0.2 rounded border border-blue-500/30 font-semibold">
              Dono / Admin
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

