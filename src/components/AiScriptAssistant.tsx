import React, { useState } from 'react';
import { Bot, Send, Sparkles, HelpCircle, Lightbulb, Copy, Check, MessageSquare } from 'lucide-react';

export const AiScriptAssistant: React.FC = () => {
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const sampleQuestions = [
    'Como responder quando o paciente diz que a clínica concorrente faz mais barato?',
    'O paciente exige saber o valor do implante por WhatsApp antes de ir. O que dizer?',
    'O paciente diz que o plano de saúde dele deveria cobrir tudo e não quer pagar avaliação.',
    'Como retomar o contato com um paciente que sumiu após mandar o orçamento?'
  ];

  const handleSubmitQuestion = async (qText?: string) => {
    const textToQuery = qText || question;
    if (!textToQuery.trim() || loading) return;

    setQuestion(textToQuery);
    setLoading(true);
    setResponse(null);

    try {
      const res = await fetch('/api/gemini/script-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userQuestion: textToQuery }),
      });

      const data = await res.json();
      if (data.answer) {
        setResponse(data.answer);
      } else {
        setResponse('Não foi possível gerar a resposta. Tente novamente.');
      }
    } catch (err) {
      console.error('Erro ao consultar assistente:', err);
      setResponse('Erro ao conectar com a IA. Tente novamente em instantes.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!response) return;
    navigator.clipboard.writeText(response);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-xl space-y-3">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-purple-500/20 text-purple-400 rounded-2xl border border-purple-500/30">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Assistente Virtual de Scripts Odontológicos</h2>
            <p className="text-xs text-slate-400">
              Tire dúvidas em tempo real de como responder qualquer objeção difícil de pacientes no WhatsApp
            </p>
          </div>
        </div>
      </div>

      {/* Suggested Questions Quick Chips */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-purple-600" />
          Perguntas Frequentes / Objeções Comuns:
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {sampleQuestions.map((sq, idx) => (
            <button
              key={idx}
              onClick={() => handleSubmitQuestion(sq)}
              className="text-left text-xs p-3 rounded-xl bg-purple-50/60 hover:bg-purple-100/80 border border-purple-200/80 text-purple-950 font-medium transition-all flex items-start gap-2"
            >
              <HelpCircle className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
              <span>"{sq}"</span>
            </button>
          ))}
        </div>
      </div>

      {/* Custom Question Form */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
          Digite a situação ou pergunta do seu paciente real:
        </label>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ex: O paciente disse que vai ver com o marido e não respondeu mais..."
            className="flex-1 bg-slate-50 border border-slate-300 text-slate-900 text-xs sm:text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button
            onClick={() => handleSubmitQuestion()}
            disabled={!question.trim() || loading}
            className="bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-bold px-5 py-3 rounded-xl shadow-md flex items-center gap-2 text-xs sm:text-sm shrink-0 transition-all"
          >
            {loading ? (
              <span>Gerando...</span>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Consultar IA</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Answer Display */}
      {loading && (
        <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center space-y-3 animate-pulse">
          <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto">
            <Bot className="w-6 h-6 animate-spin" />
          </div>
          <p className="text-xs font-bold text-slate-700">
            A IA está estruturando o script perfeito baseado nas 4 Regras de Ouro...
          </p>
        </div>
      )}

      {response && !loading && (
        <div className="bg-white rounded-2xl p-6 border border-purple-200 shadow-md space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 text-purple-900 font-bold text-sm">
              <Lightbulb className="w-5 h-5 text-purple-600" />
              <span>Resposta Recomendada do Especialista</span>
            </div>
            <button
              onClick={handleCopy}
              className="text-xs text-purple-700 bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-lg border border-purple-200 font-bold flex items-center gap-1.5 transition-all"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copiado!' : 'Copiar Resposta'}</span>
            </button>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl text-xs sm:text-sm text-slate-800 leading-relaxed font-sans whitespace-pre-wrap border border-slate-200 shadow-inner">
            {response}
          </div>
        </div>
      )}
    </div>
  );
};
