import React, { useState } from 'react';
import { 
  Trophy, 
  Award, 
  Sparkles, 
  CheckCircle2, 
  Printer, 
  Download, 
  X, 
  Star,
  Users,
  Building2,
  Lock,
  ArrowRight
} from 'lucide-react';
import { UserStats, LeaderboardEntry } from '../types';

interface GamificationViewProps {
  userStats: UserStats;
  clinicName: string;
  secretaryName: string;
}

export const GamificationView: React.FC<GamificationViewProps> = ({
  userStats,
  clinicName,
  secretaryName,
}) => {
  const [showCertificateModal, setShowCertificateModal] = useState(false);

  // Mock Leaderboard
  const leaderboardData: LeaderboardEntry[] = [
    {
      id: '1',
      secretaryName: secretaryName || 'Maria Silva',
      clinicName: clinicName || 'Clínica Sorriso Real',
      score: userStats.totalScore,
      badge: userStats.badge,
      conversionRate: `${Math.min(95, Math.max(60, Math.round(userStats.totalScore / 10)))}%`,
      status: userStats.totalScore >= 800 ? 'Pronta' : 'Em Treinamento',
    },
    {
      id: '2',
      secretaryName: 'Ana Paula Costa',
      clinicName: 'Odonto Excellence',
      score: 920,
      badge: '🥇 Mestre dos Agendamentos',
      conversionRate: '94%',
      status: 'Pronta',
    },
    {
      id: '3',
      secretaryName: 'Camila Fernandes',
      clinicName: 'Clínica Dentes & Arte',
      score: 680,
      badge: '🥈 Guardiã do Valor',
      conversionRate: '78%',
      status: 'Em Treinamento',
    },
    {
      id: '4',
      secretaryName: 'Juliana Mendes',
      clinicName: 'Sorriso Prime',
      score: 410,
      badge: '🥈 Guardiã do Valor',
      conversionRate: '65%',
      status: 'Em Treinamento',
    },
  ];

  // Sort leaderboard by score descending
  const sortedLeaderboard = [...leaderboardData].sort((a, b) => b.score - a.score);

  // Calculate percentage to next level
  const maxScore = 1000;
  const scorePercent = Math.min(100, Math.round((userStats.totalScore / maxScore) * 100));

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      {/* Level XP Header Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-500/30">
              <Trophy className="w-3.5 h-3.5" /> Gamificação & Trilha de Conquistas
            </div>
            <h2 className="text-2xl font-bold tracking-tight">
              Progresso da Secretária: <span className="text-emerald-400">{secretaryName || 'Aluna'}</span>
            </h2>
            <p className="text-xs text-slate-400">
              {clinicName || 'Sua Clínica Odontológica'} • Nível {userStats.level} de 3
            </p>
          </div>

          <div className="flex items-center gap-3 bg-slate-800/80 p-3.5 rounded-xl border border-slate-700">
            <div className="p-3 bg-amber-500/20 rounded-xl text-amber-400 border border-amber-500/30">
              <Award className="w-7 h-7 animate-bounce" />
            </div>
            <div>
              <span className="text-xs text-slate-400 block font-medium">Pontuação Total</span>
              <span className="text-2xl font-extrabold text-amber-400">{userStats.totalScore} pts</span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-slate-300 flex items-center gap-1.5">
              <span>Status Atual:</span>
              <span className="text-emerald-400">{userStats.badge}</span>
            </span>
            <span className="text-amber-400">{userStats.totalScore} / 1000 XP</span>
          </div>

          <div className="w-full h-3.5 bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 via-amber-400 to-amber-500 rounded-full transition-all duration-500 shadow-sm"
              style={{ width: `${scorePercent}%` }}
            ></div>
          </div>
          <p className="text-[11px] text-slate-400 text-right">
            {1000 - userStats.totalScore > 0
              ? `Faltam ${1000 - userStats.totalScore} pontos para atingir a pontuação máxima!`
              : '🎉 Parabéns! Você atingiu a pontuação máxima no treinamento!'}
          </p>
        </div>
      </div>

      {/* 3 Level Status Badges Grid */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-600" />
          Níveis de Conquista e Prontidão
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Level 1 */}
          <div
            className={`rounded-2xl p-5 border transition-all ${
              userStats.totalScore >= 0
                ? 'bg-white border-amber-400/80 shadow-sm ring-1 ring-amber-400/20'
                : 'bg-slate-50 border-slate-200 opacity-60'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-2xl">🥉</span>
              <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
                0 a 300 pts
              </span>
            </div>
            <h4 className="font-bold text-slate-900 text-base">Nível 1: Atendente Acolhedora</h4>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Domina a recepção humanizada e a tradução simples dos termos técnicos do dentista.
            </p>
            <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-emerald-600 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Desbloqueado!
            </div>
          </div>

          {/* Level 2 */}
          <div
            className={`rounded-2xl p-5 border transition-all ${
              userStats.totalScore >= 301
                ? 'bg-white border-amber-400/80 shadow-sm ring-1 ring-amber-400/20'
                : 'bg-slate-50 border-slate-200 opacity-60'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-2xl">🥈</span>
              <span className="text-xs font-bold text-slate-800 bg-slate-200 px-2.5 py-0.5 rounded-full">
                301 a 700 pts
              </span>
            </div>
            <h4 className="font-bold text-slate-900 text-base">Nível 2: Guardiã do Valor</h4>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Sabe contornar objeções de preço e convênio sem perder o paciente para concorrentes.
            </p>
            <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold">
              {userStats.totalScore >= 301 ? (
                <span className="text-emerald-600 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Desbloqueado!
                </span>
              ) : (
                <span className="text-slate-400 flex items-center gap-1">
                  <Lock className="w-4 h-4" /> Bloqueado (Atingir 301 pts)
                </span>
              )}
            </div>
          </div>

          {/* Level 3 */}
          <div
            className={`rounded-2xl p-5 border transition-all ${
              userStats.totalScore >= 701
                ? 'bg-white border-amber-500 shadow-md ring-2 ring-amber-500/30'
                : 'bg-slate-50 border-slate-200 opacity-60'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-2xl">🥇</span>
              <span className="text-xs font-bold text-amber-900 bg-amber-200 px-2.5 py-0.5 rounded-full">
                701 a 1000 pts
              </span>
            </div>
            <h4 className="font-bold text-slate-900 text-base">Nível 3: Mestre dos Agendamentos</h4>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Transforma 80%+ das dúvidas frias de WhatsApp em consultas presenciais confirmadas.
            </p>
            <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold">
              {userStats.totalScore >= 701 ? (
                <span className="text-emerald-600 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Desbloqueado com Sucesso!
                </span>
              ) : (
                <span className="text-slate-400 flex items-center gap-1">
                  <Lock className="w-4 h-4" /> Bloqueado (Atingir 701 pts)
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Certificate Unlocked Card Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-slate-950 p-6 rounded-2xl shadow-lg border border-amber-400/60 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-slate-950 text-amber-400 rounded-2xl shadow-inner shrink-0">
            <Award className="w-8 h-8" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider bg-slate-950/20 text-slate-950 px-2.5 py-0.5 rounded-full">
              {userStats.totalScore >= 800 ? '🎉 Certificado Prontidão Liberado!' : '🔒 Certificado Oficial de Capacitação'}
            </span>
            <h3 className="text-lg font-extrabold text-slate-950 mt-1">
              Certificado em Atendimento Odontológico de Alta Conversão
            </h3>
            <p className="text-xs text-slate-900 font-medium">
              Emitido para secretárias que atingem pontuação igual ou superior a 800 pontos no simulador.
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowCertificateModal(true)}
          className="bg-slate-950 hover:bg-slate-900 text-amber-400 font-bold px-5 py-3 rounded-xl shadow-md shrink-0 flex items-center gap-2 transition-all text-xs sm:text-sm"
        >
          <span>Visualizar / Emitir Certificado</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Clinic Leaderboard Table */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600" />
              Ranking das Secretárias de Clínicas Odontológicas
            </h3>
            <p className="text-xs text-slate-500">
              Desempenho comparativo e taxa estimada de conversão em agendamentos
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider bg-slate-50">
                <th className="py-3 px-4">Posição</th>
                <th className="py-3 px-4">Secretária</th>
                <th className="py-3 px-4">Clínica</th>
                <th className="py-3 px-4 text-center">Nível / Badge</th>
                <th className="py-3 px-4 text-center">Pontuação</th>
                <th className="py-3 px-4 text-center">Conversão Est.</th>
                <th className="py-3 px-4 text-right">Status do Gestor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {sortedLeaderboard.map((entry, index) => {
                const isCurrentUser = entry.secretaryName === secretaryName;
                return (
                  <tr
                    key={entry.id}
                    className={`hover:bg-slate-50 transition-colors ${
                      isCurrentUser ? 'bg-amber-50/60 font-bold' : ''
                    }`}
                  >
                    <td className="py-3.5 px-4">
                      {index === 0 && <span className="text-lg">🥇 #1</span>}
                      {index === 1 && <span className="text-lg">🥈 #2</span>}
                      {index === 2 && <span className="text-lg">🥉 #3</span>}
                      {index > 2 && <span className="text-slate-500">#{index + 1}</span>}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-900">
                      {entry.secretaryName} {isCurrentUser && '(Você)'}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-slate-400" />
                      {entry.clinicName}
                    </td>
                    <td className="py-3.5 px-4 text-center font-semibold text-slate-800">
                      {entry.badge}
                    </td>
                    <td className="py-3.5 px-4 text-center font-bold text-emerald-700 text-sm">
                      {entry.score} pts
                    </td>
                    <td className="py-3.5 px-4 text-center font-semibold text-blue-700">
                      {entry.conversionRate}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          entry.status === 'Pronta'
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : 'bg-amber-100 text-amber-800 border border-amber-300'
                        }`}
                      >
                        {entry.status === 'Pronta' ? '✅ Pronta' : '⏳ Treinando'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Official Certificate Modal */}
      {showCertificateModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-10 max-w-3xl w-full border-4 border-amber-400 shadow-2xl space-y-6 relative my-auto">
            <button
              onClick={() => setShowCertificateModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 bg-slate-100 p-2 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Print Friendly Certificate Container */}
            <div id="certificate-print-area" className="border-2 border-slate-900 p-8 rounded-2xl space-y-6 text-center bg-amber-50/20 relative overflow-hidden">
              <div className="space-y-2">
                <div className="flex justify-center text-amber-500 mb-2">
                  <Award className="w-16 h-16" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500">
                  RECONHECIMENTO DE EXCELÊNCIA ODONTOLÓGICA
                </span>
                <h2 className="text-3xl font-extrabold text-slate-900 font-serif tracking-tight">
                  CERTIFICADO DE CAPACITAÇÃO
                </h2>
                <p className="text-xs text-slate-600 uppercase font-semibold">
                  Atendimento e Conversão de Pacientes via WhatsApp
                </p>
              </div>

              <div className="space-y-3 py-4 border-y border-slate-200">
                <p className="text-xs text-slate-600">Certificamos que a secretária odontológica</p>
                <h3 className="text-2xl font-bold text-slate-950 font-serif underline decoration-amber-400 underline-offset-8">
                  {secretaryName || 'Maria Silva'}
                </h3>
                <p className="text-xs text-slate-700 max-w-xl mx-auto leading-relaxed">
                  Concluiu com êxito a trilha de treinamento e simulador interativo por Inteligência Artificial na <span className="font-bold">{clinicName || 'Clínica Odontológica'}</span>, demonstrando domínio pleno nas <span className="font-bold">4 Regras de Ouro</span> de acolhimento, contorno de objeções de preço e técnicas de agendamento presencial.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 text-xs">
                <div className="text-left">
                  <span className="text-slate-400 block text-[10px]">PONTUAÇÃO ATINGIDA:</span>
                  <span className="font-bold text-emerald-700 text-sm">{userStats.totalScore} Pontos (Nível Máximo)</span>
                </div>

                <div className="text-center space-y-1">
                  <div className="w-32 border-b border-slate-900 mx-auto"></div>
                  <span className="font-bold text-slate-900 block text-[11px]">Dono / Gestor da Clínica</span>
                  <span className="text-slate-500 text-[10px]">{clinicName}</span>
                </div>

                <div className="text-right">
                  <span className="text-slate-400 block text-[10px]">DATA DE EMISSÃO:</span>
                  <span className="font-semibold text-slate-800">{new Date().toLocaleDateString('pt-BR')}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                onClick={() => window.print()}
                className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-md"
              >
                <Printer className="w-4 h-4" />
                <span>Imprimir / Salvar PDF</span>
              </button>
              <button
                onClick={() => setShowCertificateModal(false)}
                className="bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold px-4 py-2.5 rounded-xl"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
