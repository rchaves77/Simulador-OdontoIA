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
  FileText,
  Filter,
  Plus,
  ArrowRight,
  Clock,
  ThumbsUp,
  Settings,
  ListFilter,
  RotateCcw
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  PieChart, 
  Pie, 
  Cell, 
  Legend 
} from 'recharts';
import { UserStats, Clinic, SecretaryProfile, ImprovementSuggestion } from '../types';

interface ManagerDashboardProps {
  userStats: UserStats;
  clinics: Clinic[];
  secretaries: SecretaryProfile[];
  suggestions: ImprovementSuggestion[];
  activeClinicId: string;
  activeSecretaryId: string;
  onSelectClinicAndSecretary: (clinicId: string, secretaryId: string) => void;
  onOpenManageModal: () => void;
  onUpdateSuggestionStatus: (suggestionId: string, status: ImprovementSuggestion['status']) => void;
  onResetAllData?: () => void;
}

export const ManagerDashboard: React.FC<ManagerDashboardProps> = ({
  userStats,
  clinics,
  secretaries,
  suggestions,
  activeClinicId,
  activeSecretaryId,
  onSelectClinicAndSecretary,
  onOpenManageModal,
  onUpdateSuggestionStatus,
  onResetAllData,
}) => {
  const [selectedClinicFilter, setSelectedClinicFilter] = useState<string>('all');
  const [severityFilter, setSeverityFilter] = useState<'Todas' | 'Alta' | 'Média' | 'Baixa'>('Todas');
  const [copiedDigest, setCopiedDigest] = useState(false);
  const [selectedSuggestionDetail, setSelectedSuggestionDetail] = useState<ImprovementSuggestion | null>(null);

  // Active filter logic
  const filteredSecretaries = selectedClinicFilter === 'all'
    ? secretaries
    : secretaries.filter((s) => s.clinicId === selectedClinicFilter);

  const filteredSuggestions = suggestions.filter((s) => {
    const matchesClinic = selectedClinicFilter === 'all' || s.clinicId === selectedClinicFilter;
    const matchesSeverity = severityFilter === 'Todas' || s.severity === severityFilter;
    return matchesClinic && matchesSeverity;
  });

  const selectedClinicObj = clinics.find((c) => c.id === selectedClinicFilter) || clinics[0];

  // Aggregated KPIs
  const totalSecretaries = filteredSecretaries.length;
  const readySecretaries = filteredSecretaries.filter((s) => s.status === 'Pronta').length;
  const avgScore = totalSecretaries > 0 
    ? Math.round(filteredSecretaries.reduce((acc, s) => acc + s.totalScore, 0) / totalSecretaries)
    : 0;
  const totalScenariosSimulated = filteredSecretaries.reduce((acc, s) => acc + s.completedScenarios, 0);

  // Chart Data: Rule Performance across filtered secretaries
  const ruleAverageData = [
    {
      name: 'Regra 1: Linguagem',
      score: Math.round(filteredSecretaries.reduce((acc, s) => acc + s.ruleScores.rule1, 0) / (totalSecretaries || 1)),
      fill: '#10b981',
    },
    {
      name: 'Regra 2: Valor s/ Preço',
      score: Math.round(filteredSecretaries.reduce((acc, s) => acc + s.ruleScores.rule2, 0) / (totalSecretaries || 1)),
      fill: '#f59e0b',
    },
    {
      name: 'Regra 3: Limite Exame',
      score: Math.round(filteredSecretaries.reduce((acc, s) => acc + s.ruleScores.rule3, 0) / (totalSecretaries || 1)),
      fill: '#3b82f6',
    },
    {
      name: 'Regra 4: CTA Agendamento',
      score: Math.round(filteredSecretaries.reduce((acc, s) => acc + s.ruleScores.rule4, 0) / (totalSecretaries || 1)),
      fill: '#a855f7',
    },
  ];

  // Pie Chart Data: Readiness status
  const pieData = [
    { name: 'Prontas (Aprovadas)', value: readySecretaries, color: '#10b981' },
    { name: 'Em Treinamento', value: filteredSecretaries.filter((s) => s.status === 'Em Treinamento').length, color: '#f59e0b' },
    { name: 'Precisa Atenção', value: filteredSecretaries.filter((s) => s.status === 'Precisa Atenção').length, color: '#ef4444' },
  ].filter((d) => d.value > 0);

  // Generate WhatsApp summary text for manager/owner
  const generateWhatsAppDigest = () => {
    const cName = selectedClinicFilter === 'all' ? 'Rede Multiclínica' : (selectedClinicObj?.name || 'Clínica Odontológica');
    return `📊 *RELATÓRIO DE DESEMPENHO E MELHORIAS - PAINEL DO GESTOR*
🏥 *Clínica / Grupo:* ${cName}
👩‍⚕️ *Secretárias Analisadas:* ${totalSecretaries}
🏆 *Média de Pontuação:* ${avgScore} / 1000 pts
✅ *Secretárias Prontas para WhatsApp:* ${readySecretaries} de ${totalSecretaries}
📈 *Simulações Concluídas:* ${totalScenariosSimulated} casos

*AERÊNCIAS ÀS 4 REGRAS DE OURO:*
1️⃣ Linguagem Acolhedora (Dentistaês): ${ruleAverageData[0].score}%
2️⃣ Valor Antes do Preço: ${ruleAverageData[1].score}%
3️⃣ Limite do Diagnóstico: ${ruleAverageData[2].score}%
4️⃣ Chamada para Ação (CTA Agendamento): ${ruleAverageData[3].score}%

💡 *Sugestões Críticas de IA:* ${suggestions.length} pontos de atenção identificados no atendimento.

*OdontoIA - Validação contínua de secretárias via Inteligência Artificial.*`;
  };

  const handleCopyDigest = () => {
    navigator.clipboard.writeText(generateWhatsAppDigest());
    setCopiedDigest(true);
    setTimeout(() => setCopiedDigest(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      {/* Top Banner for Clinic Owner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-blue-800/60 shadow-xl space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold border border-blue-500/30">
              <BarChart3 className="w-3.5 h-3.5" /> Módulo Gestor: Visão Executiva do Dono da Clínica
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Dashboard de Melhorias Sugeridas por IA
            </h2>
            <p className="text-xs sm:text-sm text-blue-200/90 max-w-2xl">
              Acompanhe o nível das suas secretárias, pontos de atrito no WhatsApp e recomendações práticas para aumentar a conversão de consultas.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {/* Filter Dropdown */}
            <div className="flex items-center gap-2 bg-slate-800/90 px-3 py-2 rounded-xl border border-slate-700 text-xs">
              <Filter className="w-3.5 h-3.5 text-blue-400" />
              <select
                value={selectedClinicFilter}
                onChange={(e) => setSelectedClinicFilter(e.target.value)}
                className="bg-transparent text-white font-bold cursor-pointer focus:outline-none"
              >
                <option value="all" className="bg-slate-900">
                  Todas as Clínicas ({clinics.length})
                </option>
                {clinics.map((c) => (
                  <option key={c.id} value={c.id} className="bg-slate-900">
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={onOpenManageModal}
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-md transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Incluir / Excluir Perfis</span>
            </button>

            {onResetAllData && (
              <button
                onClick={() => {
                  if (confirm('Deseja zerar os dados de pontuação e sugestões para iniciar um novo treinamento limpo?')) {
                    onResetAllData();
                  }
                }}
                className="bg-slate-800 hover:bg-red-900/60 text-slate-200 hover:text-white border border-slate-700 hover:border-red-500/50 text-xs font-bold px-3.5 py-2.5 rounded-xl flex items-center gap-1.5 shadow-md transition-all"
                title="Zerar métricas para iniciar treinamento do zero"
              >
                <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                <span>Zerar Treinamento</span>
              </button>
            )}

            <button
              onClick={handleCopyDigest}
              className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-md transition-all"
            >
              {copiedDigest ? <Check className="w-4 h-4 text-emerald-300" /> : <Share2 className="w-4 h-4" />}
              <span>{copiedDigest ? 'Copiado!' : 'Exportar Whats'}</span>
            </button>
          </div>
        </div>

        {/* Global Overview Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="bg-slate-800/60 border border-slate-700/60 p-3.5 rounded-2xl">
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Total Secretárias</span>
            <div className="text-xl font-bold text-white mt-0.5">{totalSecretaries}</div>
          </div>
          <div className="bg-slate-800/60 border border-slate-700/60 p-3.5 rounded-2xl">
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Aprovadas (Prontas)</span>
            <div className="text-xl font-bold text-emerald-400 mt-0.5">{readySecretaries} / {totalSecretaries}</div>
          </div>
          <div className="bg-slate-800/60 border border-slate-700/60 p-3.5 rounded-2xl">
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Média Geral de Pontos</span>
            <div className="text-xl font-bold text-blue-400 mt-0.5">{avgScore} pts</div>
          </div>
          <div className="bg-slate-800/60 border border-slate-700/60 p-3.5 rounded-2xl">
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Melhorias Recomendadas</span>
            <div className="text-xl font-bold text-amber-400 mt-0.5">{filteredSuggestions.length}</div>
          </div>
        </div>
      </div>

      {/* Visual Analytics Grid Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart 1: Golden Rules Adherence Bar Chart */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-600" />
                Desempenho por Regra de Ouro (Média)
              </h3>
              <p className="text-xs text-slate-500">
                Aderência percentual das secretárias aos 4 pilares de conversão
              </p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ruleAverageData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip
                  formatter={(value: any) => [`${value}%`, 'Precisão Média']}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                />
                <Bar dataKey="score" radius={[8, 8, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Donut Chart - Readiness Status */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              Distribuição de Prontidão
            </h3>
            <p className="text-xs text-slate-500">
              Proporção de secretárias qualificadas vs em treinamento
            </p>
          </div>

          <div className="h-48 w-full flex items-center justify-center">
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={75}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: any) => [`${value} Secretária(s)`, 'Quantidade']} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-xs text-slate-400">Sem dados suficientes</p>
            )}
          </div>

          <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs">
            {pieData.map((d, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-600 font-medium">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }}></span>
                  {d.name}
                </span>
                <span className="font-bold text-slate-900">{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 2: SECRETARIES PERFORMANCE TABLE */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <User className="w-5 h-5 text-purple-600" />
              Quadro Geral de Secretárias ({filteredSecretaries.length})
            </h3>
            <p className="text-xs text-slate-500">
              Acompanhe individualmente a nota de cada atendente e altere a secretária ativa para treino
            </p>
          </div>

          <button
            onClick={onOpenManageModal}
            className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-3 py-2 rounded-xl flex items-center gap-1.5 transition-all self-start sm:self-auto"
          >
            <Settings className="w-3.5 h-3.5 text-slate-600" />
            <span>Gerenciar Perfis</span>
          </button>
        </div>

        {/* Table Responsive Wrapper */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px] border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Secretária / Cargo</th>
                <th className="py-3 px-4">Clínica</th>
                <th className="py-3 px-4">Pontuação Total</th>
                <th className="py-3 px-4">Nível</th>
                <th className="py-3 px-4">Regra 2 (Valor)</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredSecretaries.map((sec) => {
                const secClinic = clinics.find((c) => c.id === sec.clinicId);
                const isSelected = sec.id === activeSecretaryId;

                return (
                  <tr
                    key={sec.id}
                    className={`hover:bg-slate-50/80 transition-colors ${
                      isSelected ? 'bg-emerald-50/40' : ''
                    }`}
                  >
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={sec.avatar}
                          alt={sec.name}
                          className="w-9 h-9 rounded-full object-cover border border-slate-200 shadow-sm"
                        />
                        <div>
                          <div className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                            {sec.name}
                            {isSelected && (
                              <span className="text-[9px] bg-emerald-500 text-white font-bold px-1.5 py-0.2 rounded-full">
                                Ativa no Treino
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] text-slate-500">{sec.role}</span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-slate-600 font-semibold">
                      {secClinic?.name || 'Clínica'}
                    </td>

                    <td className="py-3.5 px-4 font-extrabold text-slate-900 text-sm">
                      {sec.totalScore} pts
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="text-xs font-bold text-slate-800">{sec.badge}</span>
                    </td>

                    <td className="py-3.5 px-4 font-bold text-amber-700">
                      {sec.ruleScores.rule2}%
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                          sec.status === 'Pronta'
                            ? 'bg-emerald-100 text-emerald-800'
                            : sec.status === 'Precisa Atenção'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {sec.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => {
                          onSelectClinicAndSecretary(sec.clinicId, sec.id);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                          isSelected
                            ? 'bg-slate-200 text-slate-700 cursor-default'
                            : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm'
                        }`}
                      >
                        {isSelected ? 'Selecionada' : 'Ativar para Treino'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* SECTION 3: MURAL DE MELHORIAS SUGERIDAS POR IA */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-amber-500" />
              Mural de Melhorias Sugeridas para o Gestor ({filteredSuggestions.length})
            </h3>
            <p className="text-xs text-slate-500">
              Falhas identificadas pela IA durante os atendimentos simulados e scripts recomendados
            </p>
          </div>

          {/* Severity Filter */}
          <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-xl border border-slate-200 text-xs">
            <span className="text-slate-500 font-bold px-2">Gravidade:</span>
            {(['Todas', 'Alta', 'Média', 'Baixa'] as const).map((sev) => (
              <button
                key={sev}
                onClick={() => setSeverityFilter(sev)}
                className={`px-3 py-1 rounded-lg font-bold transition-all ${
                  severityFilter === sev
                    ? 'bg-white text-slate-900 shadow-sm border border-slate-200'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {sev}
              </button>
            ))}
          </div>
        </div>

        {/* Suggestions Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredSuggestions.map((sug) => {
            const isResolved = sug.status === 'Resolvido';
            const isPending = sug.status === 'Pendente';

            return (
              <div
                key={sug.id}
                className={`p-5 rounded-2xl border transition-all space-y-3 ${
                  isResolved
                    ? 'bg-emerald-50/40 border-emerald-200 opacity-80'
                    : sug.severity === 'Alta'
                    ? 'bg-amber-50/70 border-amber-300'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded-full ${
                          sug.severity === 'Alta'
                            ? 'bg-red-500 text-white'
                            : sug.severity === 'Média'
                            ? 'bg-amber-500 text-slate-950'
                            : 'bg-blue-500 text-white'
                        }`}
                      >
                        Gravidade {sug.severity}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium">{sug.date}</span>
                    </div>

                    <h4 className="font-bold text-slate-900 text-sm">{sug.ruleTitle}</h4>
                    <span className="text-xs text-purple-700 font-semibold block">
                      Secretária: {sug.secretaryName} ({sug.category})
                    </span>
                  </div>

                  {/* Status Change Toggle */}
                  <div className="shrink-0">
                    <button
                      onClick={() => {
                        const nextStatus = isResolved
                          ? 'Pendente'
                          : isPending
                          ? 'Em Acompanhamento'
                          : 'Resolvido';
                        onUpdateSuggestionStatus(sug.id, nextStatus);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase transition-all flex items-center gap-1 ${
                        isResolved
                          ? 'bg-emerald-600 text-white'
                          : sug.status === 'Em Acompanhamento'
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                      }`}
                    >
                      {isResolved ? <Check className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                      <span>{sug.status}</span>
                    </button>
                  </div>
                </div>

                {/* Flaw Description */}
                <div className="bg-white p-3 rounded-xl border border-slate-200/80 text-xs text-slate-700 space-y-1">
                  <span className="font-bold text-slate-900 block">Falha Detectada:</span>
                  <p>{sug.flawDescription}</p>
                </div>

                {/* AI Recommendation */}
                <div className="bg-emerald-950 text-emerald-300 p-3 rounded-xl text-xs space-y-1.5 border border-emerald-900">
                  <span className="font-bold text-emerald-400 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Recomendação do Consultor IA:
                  </span>
                  <p className="text-emerald-200">{sug.aiRecommendation}</p>

                  <div className="pt-2 border-t border-emerald-800/80 text-[11px]">
                    <span className="font-bold text-white block mb-0.5">Script Sugerido para o Teclado:</span>
                    <p className="italic bg-slate-900/60 p-2 rounded text-emerald-300 font-mono">
                      "{sug.suggestedScript}"
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Shareable WhatsApp Text Digest Box */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-600" />
            Resumo Formatado para o Dono da Clínica
          </h3>
          <button
            onClick={handleCopyDigest}
            className="text-xs bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 transition-all shadow-sm"
          >
            {copiedDigest ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedDigest ? 'Copiado!' : 'Copiar Texto para Whats'}</span>
          </button>
        </div>

        <pre className="bg-slate-900 text-emerald-300 p-4 rounded-2xl text-xs font-mono whitespace-pre-wrap leading-relaxed overflow-x-auto shadow-inner border border-slate-800">
          {generateWhatsAppDigest()}
        </pre>
      </div>
    </div>
  );
};
