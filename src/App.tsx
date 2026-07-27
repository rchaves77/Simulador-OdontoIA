import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { TheoryModule } from './components/TheoryModule';
import { WhatsAppSimulator } from './components/WhatsAppSimulator';
import { GamificationView } from './components/GamificationView';
import { ManagerDashboard } from './components/ManagerDashboard';
import { AiScriptAssistant } from './components/AiScriptAssistant';
import { ManageProfilesModal } from './components/ManageProfilesModal';
import { LoginModal } from './components/LoginModal';
import { 
  Clinic, 
  SecretaryProfile, 
  ImprovementSuggestion, 
  UserStats,
  AppUser
} from './types';
import { 
  INITIAL_CLINICS, 
  INITIAL_SECRETARIES, 
  INITIAL_SUGGESTIONS,
  INITIAL_USERS
} from './data/mockDatabase';

export default function App() {
  const [activeTab, setActiveTab] = useState<
    'home' | 'theory' | 'simulator' | 'gamification' | 'manager' | 'assistant'
  >('home');

  // Persistence State for Users, Clinics, Secretaries, Suggestions
  const [users, setUsers] = useState<AppUser[]>(() => {
    const saved = localStorage.getItem('odonto_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [currentUser, setCurrentUser] = useState<AppUser | null>(() => {
    const saved = localStorage.getItem('odonto_current_user');
    return saved ? JSON.parse(saved) : INITIAL_USERS[0]; // Default to Super Admin Master
  });

  const [clinics, setClinics] = useState<Clinic[]>(() => {
    const saved = localStorage.getItem('odonto_clinics');
    return saved ? JSON.parse(saved) : INITIAL_CLINICS;
  });

  const [secretaries, setSecretaries] = useState<SecretaryProfile[]>(() => {
    const saved = localStorage.getItem('odonto_secretaries');
    return saved ? JSON.parse(saved) : INITIAL_SECRETARIES;
  });

  const [suggestions, setSuggestions] = useState<ImprovementSuggestion[]>(() => {
    const saved = localStorage.getItem('odonto_suggestions');
    return saved ? JSON.parse(saved) : INITIAL_SUGGESTIONS;
  });

  // Active Clinic & Active Secretary State
  const [activeClinicId, setActiveClinicId] = useState<string>(() => clinics[0]?.id || 'c1');
  const [activeSecretaryId, setActiveSecretaryId] = useState<string>(() => secretaries[0]?.id || 's1');

  // Modal open states
  const [isManageModalOpen, setIsManageModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('odonto_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('odonto_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('odonto_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('odonto_clinics', JSON.stringify(clinics));
  }, [clinics]);

  useEffect(() => {
    localStorage.setItem('odonto_secretaries', JSON.stringify(secretaries));
  }, [secretaries]);

  useEffect(() => {
    localStorage.setItem('odonto_suggestions', JSON.stringify(suggestions));
  }, [suggestions]);

  // Active objects
  const activeClinicObj = clinics.find((c) => c.id === activeClinicId) || clinics[0] || {
    id: 'c1',
    name: 'Clínica Sorriso Real',
    city: 'São Paulo',
    ownerName: 'Dr. Carlos',
    ownerEmail: 'carlos@sorriso.com',
    phone: '1199999999',
    createdAt: '2026-01-01',
  };

  const activeSecretaryObj = secretaries.find((s) => s.id === activeSecretaryId) || secretaries[0] || {
    id: 's1',
    clinicId: 'c1',
    name: 'Maria Silva',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    role: 'Secretária Principal',
    totalScore: 850,
    completedScenarios: 8,
    level: 3,
    levelTitle: 'Nível 3: Mestre dos Agendamentos',
    badge: '🥇 Mestre dos Agendamentos' as const,
    ruleScores: { rule1: 90, rule2: 82, rule3: 95, rule4: 88 },
    status: 'Pronta' as const,
    lastActive: 'Hoje',
  };

  // Convert active secretary data into UserStats format for downstream components
  const userStats: UserStats = {
    secretaryName: activeSecretaryObj.name,
    clinicName: activeClinicObj.name,
    totalScore: activeSecretaryObj.totalScore,
    completedScenarios: activeSecretaryObj.completedScenarios,
    level: activeSecretaryObj.level,
    levelTitle: activeSecretaryObj.levelTitle,
    badge: activeSecretaryObj.badge,
    ruleScores: activeSecretaryObj.ruleScores,
    evaluationHistory: [],
  };

  // Switch clinic and secretary
  const handleSelectClinicAndSecretary = (cId: string, sId: string) => {
    setActiveClinicId(cId);
    setActiveSecretaryId(sId);
  };

  // Handle Score Updates from Simulator for Active Secretary
  const handleScoreUpdate = (
    additionalScore: number,
    ruleScores: number[],
    scenarioTitle: string
  ) => {
    setSecretaries((prev) =>
      prev.map((sec) => {
        if (sec.id !== activeSecretaryId) return sec;

        const newScore = Math.min(1000, sec.totalScore + Math.round(additionalScore / 2));
        let newLevel: 1 | 2 | 3 = 1;
        let newLevelTitle = 'Nível 1: Atendente Acolhedora';
        let newBadge: SecretaryProfile['badge'] = '🥉 Atendente Acolhedora';
        let newStatus: SecretaryProfile['status'] = 'Em Treinamento';

        if (newScore >= 800) {
          newLevel = 3;
          newLevelTitle = 'Nível 3: Mestre dos Agendamentos';
          newBadge = '🥇 Mestre dos Agendamentos';
          newStatus = 'Pronta';
        } else if (newScore >= 400) {
          newLevel = 2;
          newLevelTitle = 'Nível 2: Guardiã do Valor';
          newBadge = '🥈 Guardiã do Valor';
          newStatus = 'Em Treinamento';
        }

        const updatedRuleScores = {
          rule1: Math.round((sec.ruleScores.rule1 + (ruleScores[0] || 20) * 4) / 2),
          rule2: Math.round((sec.ruleScores.rule2 + (ruleScores[1] || 15) * 4) / 2),
          rule3: Math.round((sec.ruleScores.rule3 + (ruleScores[2] || 25) * 4) / 2),
          rule4: Math.round((sec.ruleScores.rule4 + (ruleScores[3] || 20) * 4) / 2),
        };

        const existingHistory = sec.scoreHistory || [];
        const newHistoryPoint = {
          date: new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
          sessionName: `Sessão ${sec.completedScenarios + 1}`,
          score: newScore,
          rule1: updatedRuleScores.rule1,
          rule2: updatedRuleScores.rule2,
          rule3: updatedRuleScores.rule3,
          rule4: updatedRuleScores.rule4,
        };

        return {
          ...sec,
          totalScore: newScore,
          completedScenarios: sec.completedScenarios + 1,
          level: newLevel,
          levelTitle: newLevelTitle,
          badge: newBadge,
          status: newStatus,
          ruleScores: updatedRuleScores,
          lastActive: 'Hoje',
          scoreHistory: [...existingHistory, newHistoryPoint],
        };
      })
    );

    // If score is low, automatically generate an improvement suggestion for manager
    if (additionalScore < 70) {
      const newSug: ImprovementSuggestion = {
        id: `sug-${Date.now()}`,
        clinicId: activeClinicId,
        secretaryId: activeSecretaryId,
        secretaryName: activeSecretaryObj.name,
        date: new Date().toLocaleDateString('pt-BR'),
        category: scenarioTitle,
        ruleTitle: 'Regra de Conversão de WhatsApp',
        severity: additionalScore < 50 ? 'Alta' : 'Média',
        flawDescription: `Obteve nota ${additionalScore}/100 na simulação de "${scenarioTitle}". Apresentou hesitação e necessita de reforço nos scripts de valor.`,
        aiRecommendation: 'Sugerido realizar nova rodada no simulador e praticar ancoragem de valor antes de citar preços.',
        suggestedScript: 'Entendemos sua busca por saúde bucal. A avaliação do doutor é personalizada e sem compromisso para indicar a melhor solução.',
        status: 'Pendente',
      };
      setSuggestions((prev) => [newSug, ...prev]);
    }
  };

  // CRUD Operations for Clinics
  const handleAddClinic = (newClinicData: Omit<Clinic, 'id' | 'createdAt'>) => {
    const newId = `c_${Date.now()}`;
    const newC: Clinic = {
      ...newClinicData,
      id: newId,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setClinics((prev) => [...prev, newC]);
    setActiveClinicId(newId);
  };

  const handleUpdateClinic = (updatedC: Clinic) => {
    setClinics((prev) => prev.map((c) => (c.id === updatedC.id ? updatedC : c)));
  };

  const handleDeleteClinic = (clinicId: string) => {
    setClinics((prev) => prev.filter((c) => c.id !== clinicId));
    setSecretaries((prev) => prev.filter((s) => s.clinicId !== clinicId));
    if (activeClinicId === clinicId) {
      const remaining = clinics.filter((c) => c.id !== clinicId);
      if (remaining.length > 0) {
        setActiveClinicId(remaining[0].id);
      }
    }
  };

  // CRUD Operations for Secretaries
  const handleAddSecretary = (
    newSecData: Omit<SecretaryProfile, 'id' | 'completedScenarios' | 'totalScore' | 'level' | 'levelTitle' | 'badge' | 'ruleScores' | 'lastActive'>
  ) => {
    const newId = `s_${Date.now()}`;
    const newS: SecretaryProfile = {
      ...newSecData,
      id: newId,
      totalScore: 300,
      completedScenarios: 0,
      level: 1,
      levelTitle: 'Nível 1: Atendente Acolhedora',
      badge: '🥉 Atendente Acolhedora',
      ruleScores: { rule1: 70, rule2: 50, rule3: 75, rule4: 60 },
      lastActive: 'Hoje',
    };
    setSecretaries((prev) => [...prev, newS]);
    setActiveSecretaryId(newId);
  };

  const handleUpdateSecretary = (updatedS: SecretaryProfile) => {
    setSecretaries((prev) => prev.map((s) => (s.id === updatedS.id ? updatedS : s)));
  };

  const handleDeleteSecretary = (secretaryId: string) => {
    setSecretaries((prev) => prev.filter((s) => s.id !== secretaryId));
    if (activeSecretaryId === secretaryId) {
      const remaining = secretaries.filter((s) => s.id !== secretaryId);
      if (remaining.length > 0) {
        setActiveSecretaryId(remaining[0].id);
      }
    }
  };

  // User Account CRUD
  const handleAddUser = (newUser: Omit<AppUser, 'id' | 'createdAt'>) => {
    const id = `u_${Date.now()}`;
    const userWithId: AppUser = {
      ...newUser,
      id,
      avatar: newUser.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      createdAt: new Date().toISOString().split('T')[0],
    };
    setUsers((prev) => [...prev, userWithId]);
  };

  const handleDeleteUser = (userId: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== userId));
    if (currentUser?.id === userId) {
      const remaining = users.filter((u) => u.id !== userId);
      setCurrentUser(remaining[0] || null);
    }
  };

  const handleResetPassword = (email: string, newPassword: string): boolean => {
    const targetEmail = email.trim().toLowerCase();
    const userExists = users.some((u) => u.email.toLowerCase() === targetEmail);
    if (!userExists) return false;

    setUsers((prev) =>
      prev.map((u) => (u.email.toLowerCase() === targetEmail ? { ...u, password: newPassword } : u))
    );

    if (currentUser && currentUser.email.toLowerCase() === targetEmail) {
      setCurrentUser((prev) => (prev ? { ...prev, password: newPassword } : null));
    }
    return true;
  };

  const handleLogin = (user: AppUser) => {
    setCurrentUser(user);
    if (user.clinicId) {
      setActiveClinicId(user.clinicId);
    }
    if (user.secretaryId) {
      setActiveSecretaryId(user.secretaryId);
    }
    // Redirect immediately away from landing banner to main system tab
    if (user.role === 'SUPER_ADMIN' || user.role === 'CLINIC_OWNER') {
      setActiveTab('manager');
    } else {
      setActiveTab('simulator');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  // Toggle Improvement Suggestion Status
  const handleUpdateSuggestionStatus = (
    sugId: string,
    newStatus: ImprovementSuggestion['status']
  ) => {
    setSuggestions((prev) =>
      prev.map((s) => (s.id === sugId ? { ...s, status: newStatus } : s))
    );
  };

  // Reset all training metrics and restore clean initial state
  const handleResetAllData = () => {
    localStorage.removeItem('odonto_clinics');
    localStorage.removeItem('odonto_secretaries');
    localStorage.removeItem('odonto_suggestions');
    localStorage.removeItem('odonto_users');
    setUsers(INITIAL_USERS);
    setCurrentUser(INITIAL_USERS[0]);
    setClinics(INITIAL_CLINICS);
    setSecretaries(INITIAL_SECRETARIES);
    setSuggestions(INITIAL_SUGGESTIONS);
    setActiveClinicId(INITIAL_CLINICS[0].id);
    setActiveSecretaryId(INITIAL_SECRETARIES[0].id);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans flex flex-col selection:bg-emerald-500 selection:text-white">
      {/* Top Application Header Bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userStats={userStats}
        clinics={clinics}
        secretaries={secretaries}
        activeClinicId={activeClinicId}
        activeSecretaryId={activeSecretaryId}
        currentUser={currentUser}
        onSelectClinicAndSecretary={handleSelectClinicAndSecretary}
        onOpenManageModal={() => setIsManageModalOpen(true)}
        onOpenLoginModal={() => setIsLoginModalOpen(true)}
        onLogout={handleLogout}
      />

      {/* Main Content Body */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        {activeTab === 'home' && (
          <HomePage
            currentUser={currentUser}
            onEnterSystem={(tab) => setActiveTab(tab || (currentUser?.role === 'SECRETARY' ? 'simulator' : 'manager'))}
            onOpenLoginModal={() => setIsLoginModalOpen(true)}
            onLogout={handleLogout}
          />
        )}

        {activeTab === 'theory' && (
          <TheoryModule onStartSimulation={() => setActiveTab('simulator')} />
        )}

        {activeTab === 'simulator' && (
          <WhatsAppSimulator
            onScoreUpdate={handleScoreUpdate}
            secretaryName={activeSecretaryObj.name}
          />
        )}

        {activeTab === 'gamification' && (
          <GamificationView
            userStats={userStats}
            clinicName={activeClinicObj.name}
            secretaryName={activeSecretaryObj.name}
          />
        )}

        {activeTab === 'manager' && (
          <ManagerDashboard
            currentUser={currentUser}
            userStats={userStats}
            clinics={clinics}
            secretaries={secretaries}
            suggestions={suggestions}
            activeClinicId={activeClinicId}
            activeSecretaryId={activeSecretaryId}
            onSelectClinicAndSecretary={handleSelectClinicAndSecretary}
            onOpenManageModal={() => setIsManageModalOpen(true)}
            onUpdateSuggestionStatus={handleUpdateSuggestionStatus}
            onResetAllData={handleResetAllData}
          />
        )}

        {activeTab === 'assistant' && <AiScriptAssistant />}
      </main>

      {/* Login & Access Control Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        currentUser={currentUser}
        users={users}
        clinics={clinics}
        onLogin={handleLogin}
        onLogout={handleLogout}
        onAddUser={handleAddUser}
        onDeleteUser={handleDeleteUser}
        onResetPassword={handleResetPassword}
      />

      {/* Manage Profiles & Clinics Modal */}
      <ManageProfilesModal
        currentUser={currentUser}
        isOpen={isManageModalOpen}
        onClose={() => setIsManageModalOpen(false)}
        clinics={clinics}
        secretaries={secretaries}
        activeClinicId={activeClinicId}
        activeSecretaryId={activeSecretaryId}
        onSelectClinicAndSecretary={handleSelectClinicAndSecretary}
        onAddClinic={handleAddClinic}
        onUpdateClinic={handleUpdateClinic}
        onDeleteClinic={handleDeleteClinic}
        onAddSecretary={handleAddSecretary}
        onUpdateSecretary={handleUpdateSecretary}
        onDeleteSecretary={handleDeleteSecretary}
        onResetAllData={handleResetAllData}
      />

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-6 text-center text-xs border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© 2026 Simulador OdontoIA — Sistema Multiclínico de Treinamento e Análise por IA - Desenvolvido por Rômulo Chaves</p>
          <div className="flex items-center gap-4 text-slate-400">
            <button onClick={() => setActiveTab('home')} className="hover:text-emerald-400">
              Apresentação
            </button>
            <button onClick={() => setActiveTab('theory')} className="hover:text-emerald-400">
              4 Regras de Ouro
            </button>
            <button onClick={() => setActiveTab('simulator')} className="hover:text-emerald-400">
              Simulador WhatsApp
            </button>
            <button onClick={() => setActiveTab('manager')} className="hover:text-emerald-400">
              Dashboard do Gestor
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
