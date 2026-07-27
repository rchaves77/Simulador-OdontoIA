import React, { useState } from 'react';
import { 
  MessageSquare, 
  ShieldAlert, 
  Stethoscope, 
  CalendarCheck, 
  Copy, 
  Check, 
  BookOpen, 
  Lightbulb, 
  ArrowRight, 
  CheckCircle2, 
  XCircle,
  HelpCircle,
  Sparkles
} from 'lucide-react';
import { GOLDEN_RULES, SCRIPTS_CHEAT_SHEET } from '../data/theoryData';

interface TheoryModuleProps {
  onStartSimulation: () => void;
}

export const TheoryModule: React.FC<TheoryModuleProps> = ({ onStartSimulation }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [selectedRuleId, setSelectedRuleId] = useState<number>(1);

  const handleCopyScript = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const getRuleIcon = (id: number) => {
    switch (id) {
      case 1:
        return <MessageSquare className="w-6 h-6 text-emerald-600" />;
      case 2:
        return <ShieldAlert className="w-6 h-6 text-amber-600" />;
      case 3:
        return <Stethoscope className="w-6 h-6 text-blue-600" />;
      case 4:
        return <CalendarCheck className="w-6 h-6 text-purple-600" />;
      default:
        return <BookOpen className="w-6 h-6 text-slate-600" />;
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      {/* Hero Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-700/60 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
            <Sparkles className="w-3.5 h-3.5" /> Módulo 1: Metodologia de Conversão para Saúde e Clínicas
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            As 4 Regras de Ouro do Atendimento de Alta Performance no WhatsApp
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Secretárias comuns apenas respondem dúvidas e passam preços. Secretárias <span className="text-emerald-400 font-semibold">Mestres dos Agendamentos</span> acolhem, encantam, contornam objeções e transformam mensagens frias em consultas confirmadas na agenda do doutor.
          </p>
          <div className="pt-2 flex flex-wrap gap-4 items-center">
            <button
              onClick={onStartSimulation}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-6 py-3 rounded-xl shadow-lg shadow-emerald-500/20 flex items-center gap-2 transition-all transform hover:-translate-y-0.5 text-sm"
            >
              <span>Ir para o Modo Desafio (Simulador)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <span className="text-xs text-slate-400">
              ⏱️ Leitura rápida: 3 minutos de teoria antes de praticar
            </span>
          </div>
        </div>
      </div>

      {/* The 4 Golden Rules Cards Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-600" />
            As 4 Regras de Ouro
          </h3>
          <span className="text-xs text-slate-500">Clique nas regras para ver detalhes</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {GOLDEN_RULES.map((rule) => {
            const isSelected = selectedRuleId === rule.id;
            return (
              <div
                key={rule.id}
                onClick={() => setSelectedRuleId(rule.id)}
                className={`cursor-pointer rounded-2xl p-5 border transition-all duration-200 ${
                  isSelected
                    ? 'bg-white border-emerald-500 shadow-md ring-2 ring-emerald-500/20'
                    : 'bg-slate-50/80 border-slate-200 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-slate-100 border border-slate-200 shrink-0">
                    {getRuleIcon(rule.id)}
                  </div>
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                        Regra #{rule.id}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">
                        {rule.shortTitle}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-slate-900">{rule.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {rule.description}
                    </p>
                  </div>
                </div>

                {/* Expanded details when selected */}
                {isSelected && (
                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-3 animate-fadeIn">
                    {/* Wrong Example */}
                    <div className="bg-red-50/70 border border-red-200/80 rounded-xl p-3 text-xs space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-red-700">
                        <XCircle className="w-4 h-4" />
                        <span>O QUE NUNCA FAZER (Erro Comum):</span>
                      </div>
                      <p className="text-red-900 font-mono italic">"{rule.exampleBad}"</p>
                    </div>

                    {/* Right Example */}
                    <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-xl p-3 text-xs space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-emerald-800">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>EXEMPLO IDEAL DE CONVERSÃO:</span>
                      </div>
                      <p className="text-emerald-950 font-medium">"{rule.exampleGood}"</p>
                    </div>

                    {/* Why it works */}
                    <div className="bg-amber-50/80 border border-amber-200/80 rounded-xl p-3 text-xs flex items-start gap-2 text-amber-900">
                      <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold">Por que funciona: </span>
                        <span>{rule.whyItWorks}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Copyable Scripts Cheat Sheet */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-600" />
              Guia Prático de Scripts para Copiar e Usar
            </h3>
            <p className="text-xs text-slate-500">
              Modelos validados de respostas para as dúvidas mais frequentes de pacientes de clínica odontológica
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SCRIPTS_CHEAT_SHEET.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-50 rounded-xl p-4 border border-slate-200/80 space-y-3 flex flex-col justify-between hover:shadow-sm transition-all"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md">
                    {item.category}
                  </span>
                  <HelpCircle className="w-4 h-4 text-slate-400" />
                </div>
                <p className="text-xs font-semibold text-slate-800 italic">
                  Dúvida do Paciente: "{item.question}"
                </p>
                <div className="bg-white p-3 rounded-lg border border-slate-200 text-xs text-slate-700 leading-relaxed font-sans shadow-inner">
                  {item.script}
                </div>
              </div>

              <button
                onClick={() => handleCopyScript(item.script, idx)}
                className={`w-full py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                  copiedIndex === idx
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-200 hover:bg-slate-300 text-slate-800'
                }`}
              >
                {copiedIndex === idx ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Script Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copiar Script</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action to Simulator */}
      <div className="bg-emerald-900 text-white p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 border border-emerald-800 shadow-md">
        <div className="space-y-1 text-center sm:text-left">
          <h4 className="text-lg font-bold">Pronta para colocar a teoria em prática?</h4>
          <p className="text-xs text-emerald-200">
            Acesse o Simulador WhatsApp por IA para testar suas respostas em cenários reais de pacientes!
          </p>
        </div>
        <button
          onClick={onStartSimulation}
          className="bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold px-6 py-3 rounded-xl shadow-md shrink-0 flex items-center gap-2 transition-all text-sm"
        >
          <span>Iniciar Modo Desafio</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
