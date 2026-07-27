import React, { useState } from 'react';
import { 
  Send, 
  RefreshCw, 
  Sparkles, 
  MessageCircle, 
  CheckCheck, 
  User, 
  Volume2, 
  VolumeX, 
  Zap, 
  Info,
  Award,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { PATIENT_SCENARIOS } from '../data/scenarios';
import { PatientScenario, ChatMessage, EvaluationResult } from '../types';
import { EvaluationCard } from './EvaluationCard';

// Local rule-based fallback evaluation engine for maximum reliability
function generateLocalEvaluation(secretaryResponse: string, scenario: PatientScenario): EvaluationResult {
  const textLower = (secretaryResponse || '').toLowerCase();

  // Rule 1: Dentistaês (Linguagem Acolhedora)
  const r1Greeting = /olá|oi|tudo bem|seja bem-vindo|boa tarde|bom dia|prazer|ótimo/.test(textLower);
  const r1TechnicalJargon = /endodontia|exodontia|periodontia|anamnese|unirradicular|oclusal/.test(textLower);
  const rule1Passed = r1Greeting && !r1TechnicalJargon;
  const rule1Score = rule1Passed ? 25 : (r1Greeting ? 18 : 10);

  // Rule 2: Nunca passar preço de cara
  const r2PriceMention = /r\$|\d+\s*reais|custas?\s*\d+|valor é \d+/.test(textLower);
  const r2ValueMention = /avaliação|plano de tratamento|personaliz|diagnóstico|consulta|exame/.test(textLower);
  const rule2Passed = !r2PriceMention && r2ValueMention;
  const rule2Score = rule2Passed ? 25 : (!r2PriceMention ? 15 : 5);

  // Rule 3: Jamais diagnosticar pelo WhatsApp
  const r3Presencial = /presencial|examinar|consultório|cadeira|especialista|doutor|médico|fisioterapeuta|psicólogo|exame clínico|consulta/i.test(textLower);
  const rule3Passed = r3Presencial;
  const rule3Score = rule3Passed ? 25 : 12;

  // Rule 4: Sempre encerrar com Próximo Passo (CTA)
  const r4CTA = /\?|horário|agend|prefer|manhã|tarde|hoje|amanhã|qual o melhor/i.test(textLower);
  const rule4Passed = r4CTA;
  const rule4Score = rule4Passed ? 25 : 10;

  const totalScore = rule1Score + rule2Score + rule3Score + rule4Score;

  const whatRight: string[] = [];
  if (rule1Passed) whatRight.push('Usou tom empático e acolhedor sem jargões técnicos.');
  if (rule2Passed) whatRight.push('Ancorou o valor do atendimento antes de citar qualquer valor.');
  if (rule3Passed) whatRight.push('Explicou a necessidade da consulta presencial com clareza.');
  if (rule4Passed) whatRight.push('Finalizou com uma pergunta aberta direcionando para a agenda.');

  const whatToImprove: string[] = [];
  if (!rule1Passed) whatToImprove.push('Faltou uma recepção acolhedora e calorosa no início.');
  if (!rule2Passed) whatToImprove.push('Lembre-se de ancorar o valor da avaliação individual antes de tratar custos.');
  if (!rule3Passed) whatToImprove.push('Reforce que o diagnóstico preciso exige avaliação presencial com o especialista.');
  if (!rule4Passed) whatToImprove.push('Sempre encerre a mensagem sugerindo 2 opções de horários (CTA).');

  let overallRating: 'Iniciante' | 'Atenciosa' | 'Especialista' | 'Mestre dos Agendamentos' = 'Iniciante';
  if (totalScore >= 85) overallRating = 'Mestre dos Agendamentos';
  else if (totalScore >= 70) overallRating = 'Especialista';
  else if (totalScore >= 50) overallRating = 'Atenciosa';

  return {
    score: totalScore,
    whatRight: whatRight.length > 0 ? whatRight : ['Atendimento ativo e cortês.'],
    whatToImprove: whatToImprove.length > 0 ? whatToImprove : ['Incorpore uma pergunta aberta no fechamento.'],
    idealResponse: `Olá! Que bom seu contato. Cada atendimento é personalizado para garantir sua total segurança. Nosso especialista realiza uma avaliação individual completa antes de indicar o melhor protocolo. Qual o melhor dia para você: terça às 14h ou quinta às 10h?`,
    ruleBreakdown: [
      { ruleId: 1, ruleTitle: 'Linguagem Simples & Acolhedora', passed: rule1Passed, score: rule1Score, feedback: rule1Passed ? 'Tom empático e acessível.' : 'Pode tornar o tom mais caloroso.' },
      { ruleId: 2, ruleTitle: 'Nunca passar preço de cara', passed: rule2Passed, score: rule2Score, feedback: rule2Passed ? 'Ancorou valor antes do preço.' : 'Foque na consulta de avaliação.' },
      { ruleId: 3, ruleTitle: 'Jamais diagnosticar no WhatsApp', passed: rule3Passed, score: rule3Score, feedback: rule3Passed ? 'Explicou necessidade presencial.' : 'Mencione a consulta presencial.' },
      { ruleId: 4, ruleTitle: 'Sempre encerrar com Próximo Passo', passed: rule4Passed, score: rule4Score, feedback: rule4Passed ? 'Fez pergunta para agendar.' : 'Encerre com convite para horário.' },
    ],
    patientReaction: totalScore >= 70 ? 'O paciente sentiu confiança e atenção no atendimento.' : 'O paciente aguarda sugestões de horários.',
    nextPatientMessage: totalScore >= 70 ? 'Perfeito! Quinta-feira às 10h seria ótimo para mim.' : 'Entendi. Vocês teriam horário essa semana?',
    overallRating,
  };
}

interface WhatsAppSimulatorProps {
  onScoreUpdate: (
    additionalScore: number,
    ruleScores: number[],
    scenarioTitle: string
  ) => void;
  secretaryName: string;
}

export const WhatsAppSimulator: React.FC<WhatsAppSimulatorProps> = ({
  onScoreUpdate,
  secretaryName,
}) => {
  const [selectedScenario, setSelectedScenario] = useState<PatientScenario>(
    PATIENT_SCENARIOS[0]
  );
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'patient',
      text: PATIENT_SCENARIOS[0].initialMessage,
      timestamp: '14:30',
      patientName: PATIENT_SCENARIOS[0].patientName,
      scenarioTitle: PATIENT_SCENARIOS[0].title,
    },
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentEvaluation, setCurrentEvaluation] = useState<EvaluationResult | null>(null);
  const [evaluatedSecretaryText, setEvaluatedSecretaryText] = useState('');
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Play audio click sound if enabled
  const playSound = (type: 'send' | 'score') => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === 'send') {
        osc.frequency.setValueAtTime(600, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.1);
      } else {
        osc.frequency.setValueAtTime(800, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.25);
      }
    } catch {
      // Audio fallback silent
    }
  };

  // Switch scenario
  const handleSelectScenario = (scenario: PatientScenario) => {
    setSelectedScenario(scenario);
    setMessages([
      {
        id: `init-${Date.now()}`,
        sender: 'patient',
        text: scenario.initialMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        patientName: scenario.patientName,
        scenarioTitle: scenario.title,
      },
    ]);
    setCurrentEvaluation(null);
  };

  // Reset conversation
  const handleResetChat = () => {
    setMessages([
      {
        id: `init-${Date.now()}`,
        sender: 'patient',
        text: selectedScenario.initialMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        patientName: selectedScenario.patientName,
        scenarioTitle: selectedScenario.title,
      },
    ]);
    setCurrentEvaluation(null);
  };

  // Quick prompt snippet injectors
  const handleInjectSnippet = (snippet: string) => {
    setInputMessage((prev) => (prev ? `${prev} ${snippet}` : snippet));
  };

  // Submit Secretary Message & Request Gemini Evaluation
  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputMessage.trim() || isLoading) return;

    const secretaryText = inputMessage.trim();
    setInputMessage('');
    playSound('send');

    // Append Secretary Message to chat UI
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: `sec-${Date.now()}`,
      sender: 'secretary',
      text: secretaryText,
      timestamp: timeNow,
    };

    const updatedHistory = [...messages, userMsg];
    setMessages(updatedHistory);
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini/evaluate-response', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          secretaryResponse: secretaryText,
          scenario: selectedScenario,
          conversationHistory: updatedHistory,
        }),
      });

      let evalData: EvaluationResult;

      if (response.ok) {
        evalData = await response.json();
      } else {
        console.warn('Servidor respondeu com status não-OK. Utilizando avaliação de backup.');
        evalData = generateLocalEvaluation(secretaryText, selectedScenario);
      }

      setCurrentEvaluation(evalData);
      setEvaluatedSecretaryText(secretaryText);
      playSound('score');

      // Update global user stats
      const ruleScoresArray = evalData.ruleBreakdown.map((r) => r.score);
      onScoreUpdate(evalData.score, ruleScoresArray, selectedScenario.title);
    } catch (error) {
      console.error('Erro na requisição, utilizando avaliação local resiliente:', error);
      const evalData = generateLocalEvaluation(secretaryText, selectedScenario);
      setCurrentEvaluation(evalData);
      setEvaluatedSecretaryText(secretaryText);
      playSound('score');

      const ruleScoresArray = evalData.ruleBreakdown.map((r) => r.score);
      onScoreUpdate(evalData.score, ruleScoresArray, selectedScenario.title);
    } finally {
      setIsLoading(false);
    }
  };

  // Continue after evaluation modal
  const handleContinueAfterEvaluation = () => {
    if (!currentEvaluation) return;

    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Add Patient Reaction / Reply to chat
    const patientReplyText =
      currentEvaluation.nextPatientMessage || currentEvaluation.patientReaction;

    const nextPatientMsg: ChatMessage = {
      id: `pat-${Date.now()}`,
      sender: 'patient',
      text: patientReplyText,
      timestamp: timeNow,
      patientName: selectedScenario.patientName,
    };

    setMessages((prev) => [...prev, nextPatientMsg]);
    setCurrentEvaluation(null);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Top Bar / Scenario Filter Picker */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-emerald-600" />
            <h3 className="text-base font-bold text-slate-900">
              Escolha o Cenário de Atendimento
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="text-xs text-slate-600 hover:text-slate-900 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 flex items-center gap-1.5"
              title="Ativar/Desativar Efeitos Sonoros"
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-emerald-600" /> Som Ativo
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-slate-400" /> Som Mudo
                </>
              )}
            </button>
            <button
              onClick={handleResetChat}
              className="text-xs text-slate-600 hover:text-slate-900 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Reiniciar Conversa
            </button>
          </div>
        </div>

        {/* Scenario Buttons Scrollable Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {PATIENT_SCENARIOS.map((sc) => {
            const isSelected = selectedScenario.id === sc.id;
            return (
              <button
                key={sc.id}
                onClick={() => handleSelectScenario(sc)}
                className={`p-2.5 rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'bg-emerald-50 border-emerald-500 shadow-sm text-emerald-950 font-bold ring-2 ring-emerald-500/20'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] uppercase font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded">
                    {sc.category}
                  </span>
                  <span className="text-[9px] text-slate-400 font-medium">
                    {sc.difficulty}
                  </span>
                </div>
                <div className="text-xs font-semibold truncate" title={sc.title}>
                  {sc.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main WhatsApp Phone Simulation Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left / Center WhatsApp Phone Container */}
        <div className="lg:col-span-2 bg-slate-900 rounded-3xl p-3 sm:p-4 shadow-2xl border border-slate-800">
          {/* Smartphone Bezel Header */}
          <div className="bg-[#075E54] text-white rounded-2xl p-3.5 flex items-center justify-between shadow-md mb-2">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={selectedScenario.patientAvatar}
                  alt={selectedScenario.patientName}
                  className="w-10 h-10 rounded-full object-cover border-2 border-white/40 shadow-sm"
                />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-[#075E54] rounded-full"></span>
              </div>
              <div>
                <h4 className="font-bold text-sm tracking-wide leading-tight">
                  {selectedScenario.patientName}
                </h4>
                <p className="text-[11px] text-emerald-100/80">online no WhatsApp da Clínica</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs bg-emerald-900/60 px-3 py-1 rounded-full border border-emerald-700/50">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              <span className="font-medium text-emerald-200 hidden sm:inline">
                Simulador IA Ativo
              </span>
            </div>
          </div>

          {/* WhatsApp Chat Messages Canvas */}
          <div
            className="rounded-2xl p-4 min-h-[380px] max-h-[460px] overflow-y-auto space-y-3 shadow-inner"
            style={{
              backgroundColor: '#e5ddd5',
              backgroundImage:
                'radial-gradient(#cbd5e1 0.75px, transparent 0.75px)',
              backgroundSize: '16px 16px',
            }}
          >
            {/* System Encryption Banner */}
            <div className="text-center my-2">
              <span className="bg-[#fff2c6] text-[#715c26] text-[10px] px-3 py-1 rounded-lg font-medium shadow-sm inline-block max-w-xs">
                🔒 Simulador de Atendimento WhatsApp. Responda como se estivesse no atendimento oficial!
              </span>
            </div>

            {/* Chat Messages */}
            {messages.map((msg) => {
              const isPatient = msg.sender === 'patient';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isPatient ? 'justify-start' : 'justify-end'} animate-fadeIn`}
                >
                  <div
                    className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-3 shadow-sm relative ${
                      isPatient
                        ? 'bg-white text-slate-900 rounded-tl-none border border-slate-200/60'
                        : 'bg-[#dcf8c6] text-slate-900 rounded-tr-none border border-emerald-200/80'
                    }`}
                  >
                    {!isPatient && (
                      <span className="text-[10px] font-bold text-emerald-800 block mb-0.5">
                        {secretaryName || 'Secretária'}
                      </span>
                    )}
                    <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-sans">
                      {msg.text}
                    </p>

                    <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-slate-500">
                      <span>{msg.timestamp}</span>
                      {!isPatient && <CheckCheck className="w-3.5 h-3.5 text-blue-500" />}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Typing Indicator while loading */}
            {isLoading && (
              <div className="flex justify-start animate-pulse">
                <div className="bg-white rounded-2xl rounded-tl-none p-3 shadow-sm border border-slate-200 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce"></div>
                  <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce [animation-delay:0.4s]"></div>
                  <span className="text-xs text-slate-500 font-medium ml-1">
                    A IA está analisando sua resposta...
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Quick Helper Snippet Toolbar */}
          <div className="bg-slate-800/90 rounded-xl p-2.5 my-2 border border-slate-700/80 space-y-1.5">
            <span className="text-[10px] uppercase font-semibold tracking-wider text-slate-400 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-emerald-400" />
              Atalhos de Conversão (4 Regras):
            </span>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() =>
                  handleInjectSnippet(
                    'Para sua total segurança e conforto, o doutor realiza uma avaliação presencial completa antes de definir qualquer valor!'
                  )
                }
                className="bg-slate-700 hover:bg-slate-600 text-slate-200 text-[11px] px-2.5 py-1 rounded-md transition-all border border-slate-600"
              >
                + Regra #2 (Valor da Avaliação)
              </button>
              <button
                onClick={() =>
                  handleInjectSnippet(
                    'Fica melhor para você vir hoje às 15h ou amanhã às 09h30?'
                  )
                }
                className="bg-slate-700 hover:bg-slate-600 text-slate-200 text-[11px] px-2.5 py-1 rounded-md transition-all border border-slate-600"
              >
                + Regra #4 (Próximo Passo CTA)
              </button>
              <button
                onClick={() =>
                  handleInjectSnippet(
                    'Nosso procedimento é feito com anestesia computadorizada sem dor!'
                  )
                }
                className="bg-slate-700 hover:bg-slate-600 text-slate-200 text-[11px] px-2.5 py-1 rounded-md transition-all border border-slate-600"
              >
                + Regra #1 (Linguagem Acolhedora)
              </button>
            </div>
          </div>

          {/* Message Input Box Form */}
          <form onSubmit={handleSendMessage} className="flex items-center gap-2">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Digite a resposta que você mandaria no WhatsApp..."
              disabled={isLoading}
              className="flex-1 bg-slate-800 border border-slate-700 text-white placeholder-slate-400 text-xs sm:text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button
              type="submit"
              disabled={!inputMessage.trim() || isLoading}
              className="bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 font-bold p-3 rounded-xl transition-all shadow-md shadow-emerald-500/20 shrink-0"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>

        {/* Right Panel: Scenario Context & Live Guidance */}
        <div className="space-y-4">
          {/* Scenario Info Box */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Contexto da Paciente
              </span>
              <span className="text-xs font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                {selectedScenario.category}
              </span>
            </div>

            <div className="space-y-2">
              <h4 className="text-base font-bold text-slate-900">
                {selectedScenario.title}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                {selectedScenario.contextDescription}
              </p>
            </div>

            <div className="space-y-1.5 pt-1">
              <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
                ⚠️ Objeções Esperadas nesta Simulação:
              </span>
              <ul className="space-y-1 text-xs text-slate-600">
                {selectedScenario.expectedObjections.map((obj, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-amber-500">•</span>
                    <span>"{obj}"</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Quick Golden Rules Reference Card */}
          <div className="bg-gradient-to-br from-slate-900 to-emerald-950 text-white rounded-2xl p-5 border border-slate-800 space-y-3 shadow-md">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
              <Award className="w-4 h-4" />
              <span>Checklist de Pontuação</span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between bg-slate-800/60 p-2 rounded-lg border border-slate-700/60">
                <span className="text-slate-300">1. Dentistaês Traduzido</span>
                <span className="text-emerald-400 font-bold">+25 pts</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/60 p-2 rounded-lg border border-slate-700/60">
                <span className="text-slate-300">2. Valor antes do Preço</span>
                <span className="text-emerald-400 font-bold">+25 pts</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/60 p-2 rounded-lg border border-slate-700/60">
                <span className="text-slate-300">3. Sem Diagnóstico Whats</span>
                <span className="text-emerald-400 font-bold">+25 pts</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/60 p-2 rounded-lg border border-slate-700/60">
                <span className="text-slate-300">4. Pergunta Aberta / CTA</span>
                <span className="text-emerald-400 font-bold">+25 pts</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Instant Evaluation Results Overlay Card */}
      {currentEvaluation && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="max-w-3xl w-full my-auto">
            <EvaluationCard
              evaluation={currentEvaluation}
              onContinue={handleContinueAfterEvaluation}
              secretaryResponseText={evaluatedSecretaryText}
            />
          </div>
        </div>
      )}
    </div>
  );
};
