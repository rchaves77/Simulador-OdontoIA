import React, { useState } from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  Lightbulb, 
  Copy, 
  Check, 
  ArrowRight,
  TrendingUp,
  Award
} from 'lucide-react';
import { EvaluationResult } from '../types';

interface EvaluationCardProps {
  evaluation: EvaluationResult;
  onContinue: () => void;
  secretaryResponseText: string;
}

export const EvaluationCard: React.FC<EvaluationCardProps> = ({
  evaluation,
  onContinue,
  secretaryResponseText,
}) => {
  const [copiedIdeal, setCopiedIdeal] = useState(false);

  const handleCopyIdeal = () => {
    navigator.clipboard.writeText(evaluation.idealResponse);
    setCopiedIdeal(true);
    setTimeout(() => setCopiedIdeal(false), 2000);
  };

  // Score color helper
  const getScoreBadgeColor = (score: number) => {
    if (score >= 80) return 'bg-emerald-500 text-white shadow-emerald-500/30';
    if (score >= 60) return 'bg-amber-500 text-white shadow-amber-500/30';
    return 'bg-red-500 text-white shadow-red-500/30';
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-slate-900 text-white p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold">Feedback e Avaliação da IA</h3>
              <span className="text-[10px] uppercase font-bold bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full border border-slate-700">
                {evaluation.overallRating}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Análise com base nas 4 Regras de Ouro de conversão odontológica
            </p>
          </div>
        </div>

        {/* Big Score Counter */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-xs text-slate-400 block font-medium">Nota Obtida</span>
            <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1 justify-end">
              <TrendingUp className="w-3.5 h-3.5" /> +{evaluation.score} pts
            </span>
          </div>
          <div
            className={`w-16 h-16 rounded-2xl flex items-center justify-center font-extrabold text-2xl shadow-lg ${getScoreBadgeColor(
              evaluation.score
            )}`}
          >
            {evaluation.score}
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-6">
        {/* Secretary Sent Message Reference */}
        <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200 text-xs">
          <span className="text-slate-500 font-bold uppercase tracking-wider block mb-1">
            Sua Resposta Avaliada:
          </span>
          <p className="text-slate-800 italic bg-white p-2.5 rounded-lg border border-slate-200 font-sans">
            "{secretaryResponseText}"
          </p>
        </div>

        {/* 4 Golden Rules Status Checklist */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            Desempenho nas 4 Regras de Ouro:
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {evaluation.ruleBreakdown.map((rule) => (
              <div
                key={rule.ruleId}
                className={`p-3 rounded-xl border text-xs flex items-start gap-2.5 transition-all ${
                  rule.passed
                    ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                    : 'bg-red-50/70 border-red-200 text-red-950'
                }`}
              >
                {rule.passed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                )}
                <div className="space-y-0.5 flex-1">
                  <div className="flex items-center justify-between font-bold">
                    <span>
                      Regra #{rule.ruleId}: {rule.ruleTitle}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                        rule.passed ? 'bg-emerald-200 text-emerald-800' : 'bg-red-200 text-red-800'
                      }`}
                    >
                      +{rule.score} pts
                    </span>
                  </div>
                  <p className="text-[11px] opacity-90">{rule.feedback}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* What Right & What to Improve Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* ✅ O Que Acertou */}
          <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-xl p-4 space-y-2">
            <h5 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              O QUE VOCÊ ACERTOU:
            </h5>
            <ul className="space-y-1.5">
              {evaluation.whatRight.map((item, idx) => (
                <li key={idx} className="text-xs text-emerald-950 flex items-start gap-1.5">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* ⚠️ O Que Pode Melhorar */}
          <div className="bg-amber-50/80 border border-amber-200/80 rounded-xl p-4 space-y-2">
            <h5 className="text-xs font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
              <XCircle className="w-4 h-4 text-amber-600" />
              O QUE PODE MELHORAR:
            </h5>
            <ul className="space-y-1.5">
              {evaluation.whatToImprove.map((item, idx) => (
                <li key={idx} className="text-xs text-amber-950 flex items-start gap-1.5">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 💡 Resposta Ideal */}
        <div className="bg-blue-50/80 border border-blue-200/80 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h5 className="text-xs font-bold uppercase tracking-wider text-blue-900 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4 text-blue-600" />
              💡 RESPOSTA IDEAL SUGERIDA PELA IA:
            </h5>
            <button
              onClick={handleCopyIdeal}
              className="text-xs text-blue-700 hover:text-blue-900 font-semibold flex items-center gap-1 bg-white px-2.5 py-1 rounded-md border border-blue-200 shadow-sm transition-all"
            >
              {copiedIdeal ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Copiada!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copiar Resposta</span>
                </>
              )}
            </button>
          </div>
          <p className="text-xs text-blue-950 font-medium leading-relaxed bg-white p-3 rounded-lg border border-blue-200/60 shadow-inner">
            "{evaluation.idealResponse}"
          </p>
        </div>

        {/* Patient Simulated Reaction */}
        <div className="bg-slate-100 rounded-xl p-3.5 border border-slate-200 text-xs flex items-center justify-between gap-3">
          <div>
            <span className="font-bold text-slate-700 block text-[11px] uppercase tracking-wider">
              Reação Simulada do Paciente no WhatsApp:
            </span>
            <p className="text-slate-900 font-medium italic mt-0.5">
              "{evaluation.patientReaction}"
            </p>
          </div>
        </div>

        {/* Action Button to Continue */}
        <div className="pt-2">
          <button
            onClick={onContinue}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5 text-sm"
          >
            <span>Continuar com o Próximo Atendimento</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
