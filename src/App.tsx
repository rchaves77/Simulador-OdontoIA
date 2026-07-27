import React, { useState } from 'react';
import { Header } from './components/Header';
import { TheoryModule } from './components/TheoryModule';
import { WhatsAppSimulator } from './components/WhatsAppSimulator';
import { GamificationView } from './components/GamificationView';
import { ManagerDashboard } from './components/ManagerDashboard';
import { AiScriptAssistant } from './components/AiScriptAssistant';
import { UserStats } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<
    'theory' | 'simulator' | 'gamification' | 'manager' | 'assistant'
  >('theory');

  const [clinicName, setClinicName] = useState('Clínica Sorriso Real');
  const [secretaryName, setSecretaryName] = useState('Maria Silva');

  const [userStats, setUserStats] = useState<UserStats>({
    secretaryName: 'Maria Silva',
    clinicName: 'Clínica Sorriso Real',
    totalScore: 420, // Initial demonstration score
    completedScenarios: 3,
    level: 2,
    levelTitle: 'Nível 2: Guardiã do Valor',
    badge: '🥈 Guardiã do Valor',
    ruleScores: {
      rule1: 85,
      rule2: 70,
      rule3: 90,
      rule4: 80,
    },
    evaluationHistory: [],
  });

  const handleScoreUpdate = (
    additionalScore: number,
    ruleScores: number[],
    scenarioTitle: string
  ) => {
    setUserStats((prev) => {
      const newScore = Math.min(1000, prev.totalScore + Math.round(additionalScore / 2));
      let newLevel: 1 | 2 | 3 = 1;
      let newLevelTitle = 'Nível 1: Atendente Acolhedora';
      let newBadge: UserStats['badge'] = '🥉 Atendente Acolhedora';

      if (newScore >= 701) {
        newLevel = 3;
        newLevelTitle = 'Nível 3: Mestre dos Agendamentos';
        newBadge = '🥇 Mestre dos Agendamentos';
      } else if (newScore >= 301) {
        newLevel = 2;
        newLevelTitle = 'Nível 2: Guardiã do Valor';
        newBadge = '🥈 Guardiã do Valor';
      }

      // Update average rule scores
      const updatedRuleScores = {
        rule1: Math.round(((prev.ruleScores.rule1 || 75) + (ruleScores[0] || 20) * 4) / 2),
        rule2: Math.round(((prev.ruleScores.rule2 || 60) + (ruleScores[1] || 15) * 4) / 2),
        rule3: Math.round(((prev.ruleScores.rule3 || 90) + (ruleScores[2] || 25) * 4) / 2),
        rule4: Math.round(((prev.ruleScores.rule4 || 80) + (ruleScores[3] || 20) * 4) / 2),
      };

      return {
        ...prev,
        totalScore: newScore,
        completedScenarios: prev.completedScenarios + 1,
        level: newLevel,
        levelTitle: newLevelTitle,
        badge: newBadge,
        ruleScores: updatedRuleScores,
        evaluationHistory: [
          ...prev.evaluationHistory,
          {
            date: new Date().toLocaleDateString('pt-BR'),
            scenarioTitle,
            score: additionalScore,
            ruleScores,
          },
        ],
      };
    });
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans flex flex-col selection:bg-emerald-500 selection:text-white">
      {/* Top Application Header Bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userStats={userStats}
        clinicName={clinicName}
        setClinicName={setClinicName}
        secretaryName={secretaryName}
        setSecretaryName={setSecretaryName}
      />

      {/* Main Content Body */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        {activeTab === 'theory' && (
          <TheoryModule onStartSimulation={() => setActiveTab('simulator')} />
        )}

        {activeTab === 'simulator' && (
          <WhatsAppSimulator
            onScoreUpdate={handleScoreUpdate}
            secretaryName={secretaryName}
          />
        )}

        {activeTab === 'gamification' && (
          <GamificationView
            userStats={userStats}
            clinicName={clinicName}
            secretaryName={secretaryName}
          />
        )}

        {activeTab === 'manager' && (
          <ManagerDashboard
            userStats={userStats}
            clinicName={clinicName}
            secretaryName={secretaryName}
          />
        )}

        {activeTab === 'assistant' && <AiScriptAssistant />}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-6 text-center text-xs border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© 2026 Simulador de Secretárias Odontológicas — Treinador de Atendimento via IA Gemini</p>
          <div className="flex items-center gap-4 text-slate-400">
            <button onClick={() => setActiveTab('theory')} className="hover:text-emerald-400">
              4 Regras de Ouro
            </button>
            <button onClick={() => setActiveTab('simulator')} className="hover:text-emerald-400">
              Simulador WhatsApp
            </button>
            <button onClick={() => setActiveTab('manager')} className="hover:text-emerald-400">
              Relatório do Gestor
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
