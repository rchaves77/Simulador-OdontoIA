import React, { useState } from 'react';
import { 
  BarChart3, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  Share2, 
  Copy, 
  Check, 
  Printer, 
  TrendingUp, 
  ShieldCheck, 
  Award, 
  Building2, 
  User, 
  Lightbulb,
  FileText
} from 'lucide-react';
import { UserStats } from '../types';

interface ManagerDashboardProps {
  userStats: UserStats;
  clinicName: string;
  secretaryName: string;
}

export const ManagerDashboard: React.FC<ManagerDashboardProps> = ({
  userStats,
  clinicName,
  secretaryName,
}) => {
  const [copiedDigest, setCopiedDigest] = useState(false);

  const isApproved = userStats.totalScore >= 800;

  // Calculate percentage per rule based on ruleScores
  const r1Score = userStats.ruleScores.rule1 || 75;
  const r2Score = userStats.ruleScores.rule2 || 60;
  const r3Score = userStats.ruleScores.rule3 || 90;
  const r4Score = userStats.ruleScores.rule4 || 80;

  // Generate WhatsApp summary text for manager
  const generateWhatsAppDigest = () => {
    return `📊 *RELATÓRIO DE DESEMPENHO E DESEMPENHO DE ATENDIMENTO*
🏥 *Clínica:* ${clinicName || 'Clínica Odontológica'}
👩‍⚕️ *Secretária:* ${secretaryName || 'Maria Silva'}
🏆 *Pontuação Obtida:* ${userStats.totalScore} / 1000 pts
🎖️ *Nível:* ${userStats.badge}
${isApproved ? '✅ *STATUS:* APROVADA - Pronta para atender no WhatsApp Oficial!' : '⏳ *STATUS:* Em Treinamento (Recomendado praticar mais no simulador)'}

*DESEMPENHO NAS 4 REGRAS DE OURO:*
1️⃣ Linguagem Acolhedora (Dentistaês): ${r1Score}%
2️⃣ Valor Antes do Preço: ${r2Score}%
3️⃣ Limite do Diagnóstico: ${r3Score}%
4️⃣ Chamada para Ação (CTA Agendamento): ${r4Score}%

💡 *Diferencial:* Treinamento com validação por Inteligência Artificial no Simulador OdontoIA.`;
  };

  const handleCopyDigest = () => {
    navigator.clipboard.writeText(generateWhatsAppDigest());
    setCopiedDigest(true);
    setTimeout(() => setCopiedDigest(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      {/* Top Banner for Clinic Owner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white rounded-2xl p-6 sm:p-8 border border-blue-800/60 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold border border-blue-500/30">
              <BarChart3 className="w-3.5 h-3.5" /> Módulo Gestor: Painel do Dono da Clínica
            </div>
            <h2 className="text-2xl font-bold tracking-tight">
              Relatório de Prontidão e Desempenho Odontológico
            </h2>
            <p className="text-xs text-blue-200">
              Gestão baseada em dados reais de atendimento e conversão de WhatsApp
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl border border-slate-700 flex items-center gap-2 shadow-sm"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimir Relatório</span>
            </button>
            <button
              onClick={handleCopyDigest}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-md shadow-emerald-500/20"
            >
              {copiedDigest ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
              <span>{copiedDigest ? 'Copiado para Whats!' : 'Enviar ao Gestor'}</span>
            </button>
          </div>
        </div>

        {/* Readiness Status Banner */}
        <div
          className={`p-4 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-4 ${
            isApproved
              ? 'bg-emerald-950/80 border-emerald-500/80 text-emerald-100'
              : 'bg-amber-950/80 border-amber-500/80 text-amber-100'
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`p-3 rounded-xl border ${
                isApproved
                  ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                  : 'bg-amber-500/20 text-amber-400 border-amber-500/40'
              }`}
            >
              {isApproved ? <ShieldCheck className="w-7 h-7" /> : <AlertTriangle className="w-7 h-7" />}
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider opacity-80 block">
                PARECER DO SIMULADOR IA DE ATENDIMENTO
              </span>
              <h3 className="text-base font-extrabold">
                {isApproved
                  ? `A secretária ${secretaryName || 'Maria'} atingiu ${userStats.totalScore} pontos e está PRONTA para o WhatsApp oficial!`
                  : `A secretária ${secretaryName || 'Maria'} acumula ${userStats.totalScore} pontos e precisa praticar mais no simulador.`}
              </h3>
            </div>
          </div>

          <span
            className={`px-3 py-1.5 rounded-full text-xs font-extrabold uppercase shrink-0 ${
              isApproved ? 'bg-emerald-500 text-slate-950' : 'bg-amber-400 text-slate-950'
            }`}
          >
            {isApproved ? 'Aprovada para Vendas' : 'Em Formação'}
          </span>
        </div>
      </div>

      {/* KPI Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Pontuação Total</span>
            <Award className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">{userStats.totalScore} pts</div>
          <p className="text-[11px] text-emerald-600 font-medium">Meta para aprovação: 800 pts</p>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Conversão Estimada</span>
            <TrendingUp className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-extrabold text-blue-600">
            {Math.min(95, Math.max(50, Math.round(userStats.totalScore / 10)))}%
          </div>
          <p className="text-[11px] text-slate-500 font-medium">Das mensagens em consultas</p>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Nível do Atendimento</span>
            <Building2 className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-base font-extrabold text-slate-900 truncate">
            {userStats.badge}
          </div>
          <p className="text-[11px] text-purple-600 font-medium">Validação contínua por IA</p>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Atendimentos Concluídos</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">
            {userStats.completedScenarios || 4} Casos
          </div>
          <p className="text-[11px] text-slate-500 font-medium">Simulados com sucesso</p>
        </div>
      </div>

      {/* Golden Rules Adherence Bar Chart Breakdown */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
        <div>
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            Aderência às 4 Regras de Ouro Odontológicas
          </h3>
          <p className="text-xs text-slate-500">
            Mapeamento do comportamento da secretária em cada pilar essencial de vendas
          </p>
        </div>

        <div className="space-y-4">
          {/* Rule 1 Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-800">1. Traduzir o Dentistaês (Linguagem Acolhedora)</span>
              <span className="text-emerald-700">{r1Score}% de precisão</span>
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                style={{ width: `${r1Score}%` }}
              ></div>
            </div>
          </div>

          {/* Rule 2 Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-800">2. Nunca Passar Preço de Cara (Apresentação de Valor)</span>
              <span className="text-amber-700">{r2Score}% de precisão</span>
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-500 rounded-full transition-all duration-500"
                style={{ width: `${r2Score}%` }}
              ></div>
            </div>
          </div>

          {/* Rule 3 Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-800">3. Jamais Diagnosticar pelo WhatsApp (Presencial)</span>
              <span className="text-blue-700">{r3Score}% de precisão</span>
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full transition-all duration-500"
                style={{ width: `${r3Score}%` }}
              ></div>
            </div>
          </div>

          {/* Rule 4 Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-800">4. Encerrar com o Próximo Passo (CTA / Pergunta Aberta)</span>
              <span className="text-purple-700">{r4Score}% de precisão</span>
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-purple-500 rounded-full transition-all duration-500"
                style={{ width: `${r4Score}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Specific Weaknesses & AI Action Plan for Clinic Owner */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Oportunidades de Melhoria */}
        <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-6 space-y-3">
          <h4 className="text-sm font-bold uppercase tracking-wider text-amber-900 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            Falhas Identificadas no Atendimento:
          </h4>
          <ul className="space-y-2 text-xs text-amber-950">
            <li className="flex items-start gap-2 bg-white p-3 rounded-xl border border-amber-200/60 shadow-sm">
              <span className="text-amber-600 font-bold">•</span>
              <div>
                <span className="font-bold">Passar preço de profilaxia sem detalhar diferenciais:</span> Em 2 simulações a secretária citou valores sem ressaltar o uso do ultrassom e polimento.
              </div>
            </li>
            <li className="flex items-start gap-2 bg-white p-3 rounded-xl border border-amber-200/60 shadow-sm">
              <span className="text-amber-600 font-bold">•</span>
              <div>
                <span className="font-bold">Esquecimento ocasional de CTA no final:</span> Algumas respostas terminaram em ponto final sem dar 2 opções de horários.
              </div>
            </li>
          </ul>
        </div>

        {/* Recomendação do Consultor de IA */}
        <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-6 space-y-3">
          <h4 className="text-sm font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-emerald-600" />
            Recomendações do Consultor de Vendas Odontológicas:
          </h4>
          <ul className="space-y-2 text-xs text-emerald-950">
            <li className="flex items-start gap-2 bg-white p-3 rounded-xl border border-emerald-200/60 shadow-sm">
              <span className="text-emerald-600 font-bold">1.</span>
              <span>
                Orientar a secretária a colar o script de <span className="font-bold">Contorno de Valor</span> no teclado do WhatsApp antes de mandar preços.
              </span>
            </li>
            <li className="flex items-start gap-2 bg-white p-3 rounded-xl border border-emerald-200/60 shadow-sm">
              <span className="text-emerald-600 font-bold">2.</span>
              <span>
                Reforçar a regra de <span className="font-bold">Sempre terminar com Pergunta Aberta</span> ("Manhã ou Tarde?") para dobrar a taxa de resposta dos pacientes.
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Shareable WhatsApp Text Preview */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-600" />
            Resumo Formatado para Envio via WhatsApp
          </h3>
          <button
            onClick={handleCopyDigest}
            className="text-xs bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all"
          >
            {copiedDigest ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedDigest ? 'Copiado!' : 'Copiar Texto'}</span>
          </button>
        </div>

        <pre className="bg-slate-900 text-emerald-300 p-4 rounded-xl text-xs font-mono whitespace-pre-wrap leading-relaxed overflow-x-auto shadow-inner border border-slate-800">
          {generateWhatsAppDigest()}
        </pre>
      </div>
    </div>
  );
};
