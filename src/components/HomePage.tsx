import React, { useState } from 'react';
import {
  Sparkles,
  ShieldAlert,
  CheckCircle2,
  TrendingUp,
  MessageSquare,
  Bot,
  Mail,
  Key,
  Building2,
  Users,
  Target,
  ArrowRight,
  Copy,
  Check,
  Zap,
  BarChart3,
  Award,
  BookOpen
} from 'lucide-react';

import { AppUser } from '../types';

interface HomePageProps {
  currentUser?: AppUser | null;
  onEnterSystem: (tab?: 'theory' | 'simulator' | 'manager') => void;
  onOpenLoginModal: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  currentUser,
  onEnterSystem,
  onOpenLoginModal,
}) => {
  const [copiedMail, setCopiedMail] = useState(false);

  const developerEmail = 'romulochaves77@gmail.com';
  const defaultSubject = 'Interesse no Simulador OdontoIA para minha Clínica';
  const defaultBody = `Olá Rômulo Chaves,

Tenho interesse em implementar o Simulador OdontoIA na minha clínica odontológica para treinar minha equipe de secretárias e aumentar a conversão de agendamentos pelo WhatsApp.

Por favor, entre em contato comigo para agendarmos uma apresentação:

• Nome da Clínica: 
• Nome do Responsável (Dentista / Gestor): 
• Cidade / Estado: 
• Telefone / WhatsApp: 

Fico no aguardo do retorno!`;

  const mailtoUrl = `mailto:${developerEmail}?subject=${encodeURIComponent(
    defaultSubject
  )}&body=${encodeURIComponent(defaultBody)}`;

  const handleCopyEmailText = () => {
    navigator.clipboard.writeText(defaultBody);
    setCopiedMail(true);
    setTimeout(() => setCopiedMail(false), 2000);
  };

  return (
    <div className="space-y-12 max-w-7xl mx-auto pb-12">
      {/* LOGGED IN USER WELCOME BANNER */}
      {currentUser && (
        <div className="bg-emerald-900 text-white p-5 rounded-2xl border border-emerald-700 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-500 text-slate-950 font-extrabold flex items-center justify-center text-sm border-2 border-white shadow-sm shrink-0">
              {currentUser.name.charAt(0)}
            </div>
            <div>
              <h3 className="font-extrabold text-white text-sm">
                Sessão Ativa: {currentUser.name}
              </h3>
              <p className="text-xs text-emerald-200">
                Você já está logado no sistema como <strong className="text-white">{currentUser.role === 'SUPER_ADMIN' ? 'Gestor Master' : currentUser.role === 'CLINIC_OWNER' ? 'Dono de Clínica' : 'Secretária'}</strong>.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            {(currentUser.role === 'SUPER_ADMIN' || currentUser.role === 'CLINIC_OWNER') && (
              <button
                onClick={() => onEnterSystem('manager')}
                className="flex-1 sm:flex-initial px-5 py-2.5 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
              >
                <BarChart3 className="w-4 h-4" />
                <span>Ir para Painel do Gestor</span>
              </button>
            )}
            <button
              onClick={() => onEnterSystem('simulator')}
              className="flex-1 sm:flex-initial px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl border border-slate-600 transition-all flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Ir para Simulador WhatsApp</span>
            </button>
          </div>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 text-white p-8 sm:p-12 border border-slate-800 shadow-2xl">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>Sistema OdontoIA para Gestores e Donos de Clínicas</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Sua Secretária Perde <span className="text-emerald-400 underline decoration-emerald-500/40 underline-offset-8">Pacientes no WhatsApp</span> sem Você Perceber?
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed font-normal">
            Mais de <strong className="text-white font-bold">60% dos orçamentos</strong> gerados por tráfego pago morrem no primeiro atendimento. O <strong className="text-emerald-400 font-bold">Simulador OdontoIA</strong> treina sua recepção com simulações realistas e Inteligência Artificial para transformar dúvidas em agendamentos presenciais.
          </p>

          {/* Action CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            {currentUser ? (
              <button
                onClick={() => onEnterSystem(currentUser.role === 'SECRETARY' ? 'simulator' : 'manager')}
                className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm rounded-2xl shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 group"
              >
                <Zap className="w-5 h-5 text-slate-950" />
                <span>Entrar no Sistema ({currentUser.name})</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            ) : (
              <button
                onClick={onOpenLoginModal}
                className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm rounded-2xl shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 group"
              >
                <Key className="w-5 h-5" />
                <span>🔑 Acessar o Sistema / Fazer Login</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            )}

            <button
              onClick={() => onEnterSystem('simulator')}
              className="w-full sm:w-auto px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm rounded-2xl border border-slate-700 transition-all flex items-center justify-center gap-2"
            >
              <Zap className="w-5 h-5 text-amber-400" />
              <span>Testar Simulador WhatsApp Agora</span>
            </button>
          </div>

          {/* Direct Email Link Badge */}
          <div className="pt-2 text-xs text-slate-400 flex items-center justify-center gap-2">
            <Mail className="w-4 h-4 text-emerald-400" />
            <span>Contato do Desenvolvedor:</span>
            <a
              href={mailtoUrl}
              className="text-emerald-400 font-bold hover:underline"
            >
              {developerEmail}
            </a>
          </div>
        </div>
      </section>

      {/* METRICS & PROOF BANNER */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-xl bg-red-100 text-red-600 font-bold text-xl">
            68%
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">Perda em Tráfego</h4>
            <p className="text-xs text-slate-500 mt-0.5">dos leads de WhatsApp somem após saber o preço</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-100 text-emerald-600 font-bold text-xl">
            3x
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">Mais Agendamentos</h4>
            <p className="text-xs text-slate-500 mt-0.5">com ancoragem de valor e 4 Regras de Ouro</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-xl bg-blue-100 text-blue-600 font-bold text-xl">
            100%
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">Visibilidade</h4>
            <p className="text-xs text-slate-500 mt-0.5">relatórios automáticos de desempenho para o gestor</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-xl bg-purple-100 text-purple-600 font-bold text-xl">
            IA
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">Análise em Segundos</h4>
            <p className="text-xs text-slate-500 mt-0.5">correção pedagógica imediata via IA Gemini</p>
          </div>
        </div>
      </section>

      {/* PAIN POINTS SECTION - AS DORES DOS DONOS DE CLÍNICAS */}
      <section className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm space-y-8">
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-800 text-xs font-bold uppercase">
            <ShieldAlert className="w-4 h-4 text-red-600" />
            <span>O Desafio do Gestor Odontológico</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            As 5 Principais Dores que Fazem Sua Clínica Perder Faturamento no WhatsApp
          </h2>
          <p className="text-sm text-slate-600">
            Dentistas investem em tecnologia e equipamentos, mas o primeiro ponto de contato com o cliente costuma falhar nesses 5 pilares:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3 relative hover:border-red-300 transition-all">
            <div className="w-10 h-10 rounded-xl bg-red-100 text-red-700 flex items-center justify-center font-bold text-lg">
              1
            </div>
            <h3 className="font-extrabold text-slate-900 text-base">Passar Preço de Cara sem Ancorar Valor</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              O paciente pergunta "Quanto custa a faceta?" e a secretária responde imediatamente "R$ 1.500 cada". O paciente compara apenas o preço e busca um concorrente mais barato.
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3 relative hover:border-red-300 transition-all">
            <div className="w-10 h-10 rounded-xl bg-red-100 text-red-700 flex items-center justify-center font-bold text-lg">
              2
            </div>
            <h3 className="font-extrabold text-slate-900 text-base">Diagnóstico Precoce pelo WhatsApp</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Tentar explicar tratamentos complexos (como implantes ou ortodontia) por mensagem em vez de priorizar o exame clínico presencial no consultório.
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3 relative hover:border-red-300 transition-all">
            <div className="w-10 h-10 rounded-xl bg-red-100 text-red-700 flex items-center justify-center font-bold text-lg">
              3
            </div>
            <h3 className="font-extrabold text-slate-900 text-base">Uso Excessivo de "Dentistaês"</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Mensagens cheias de termos difíceis como "exodontia", "anamnese" ou "tratamento endodôntico" que assustam o paciente e diminuem o acolhimento.
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3 relative hover:border-red-300 transition-all">
            <div className="w-10 h-10 rounded-xl bg-red-100 text-red-700 flex items-center justify-center font-bold text-lg">
              4
            </div>
            <h3 className="font-extrabold text-slate-900 text-base">Mensagens Abertas sem CTA de Fechamento</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Terminar a conversa com "Qualquer dúvida estamos à disposição" em vez de direcionar ativamente com duas opções de horários de consulta.
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3 relative hover:border-red-300 transition-all">
            <div className="w-10 h-10 rounded-xl bg-red-100 text-red-700 flex items-center justify-center font-bold text-lg">
              5
            </div>
            <h3 className="font-extrabold text-slate-900 text-base">Falta de Visibilidade para o Gestor</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              O dono da clínica passa o dia na cadeira odontológica e não tem tempo para auditoria contínua de centenas de conversas no WhatsApp.
            </p>
          </div>

          <div className="bg-emerald-900 text-white p-6 rounded-2xl border border-emerald-800 space-y-3 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block">A Solução Definitiva</span>
              <h3 className="font-extrabold text-white text-lg mt-1">Treinamento com Inteligência Artificial</h3>
              <p className="text-xs text-emerald-100 mt-2 leading-relaxed">
                O Simulador OdontoIA resolve esse problema criando uma rotina contínua de aperfeiçoamento prático com métricas claras.
              </p>
            </div>
            <button
              onClick={() => onEnterSystem('simulator')}
              className="py-2.5 px-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs rounded-xl transition-all text-center"
            >
              Ver Solução em Ação
            </button>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS / METHODOLOGY SECTION */}
      <section className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 border border-slate-800 shadow-xl space-y-8">
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase">
            <Target className="w-4 h-4 text-emerald-400" />
            <span>Metodologia Comprovada</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Como o Treinamento OdontoIA Transforma Sua Recepção em 4 Passos
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 space-y-3">
            <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl w-fit">
              <BookOpen className="w-6 h-6" />
            </div>
            <h4 className="font-extrabold text-white text-base">1. As 4 Regras de Ouro</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Módulo teórico prático ensinando acolhimento, ancoragem de valor, exame presencial e CTA de fechamento.
            </p>
          </div>

          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 space-y-3">
            <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl w-fit">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h4 className="font-extrabold text-white text-base">2. Simulador Interativo</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Cenários realistas de pacientes (dúvida de preço, medo de dor, paciente sumido, urgência) direto na tela.
            </p>
          </div>

          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 space-y-3">
            <div className="p-3 bg-purple-500/20 text-purple-400 rounded-xl w-fit">
              <Bot className="w-6 h-6" />
            </div>
            <h4 className="font-extrabold text-white text-base">3. Avaliação da IA Gemini</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Análise em tempo real atribuindo pontuação (0 a 100) e apontando exatamente o que melhorar no texto.
            </p>
          </div>

          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 space-y-3">
            <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl w-fit">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h4 className="font-extrabold text-white text-base">4. Painel do Gestor</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Gráficos Recharts de evolução ao longo do tempo e diagnósticos automáticos para o dono da clínica.
            </p>
          </div>
        </div>
      </section>

      {/* DIRECT CONTACT CTA FOR DEVELOPER RÔMULO CHAVES */}
      <section className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-emerald-800/60 shadow-2xl relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase">
              <Mail className="w-4 h-4 text-emerald-400" />
              <span>Implementação Exclusiva</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Quer Implementar o Simulador OdontoIA na Sua Clínica?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
              Fale diretamente com o criador e desenvolvedor do sistema, <strong className="text-emerald-400">Rômulo Chaves</strong>, e receba um plano de implementação personalizado para sua equipe de secretárias.
            </p>
          </div>

          {/* Direct CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={mailtoUrl}
              className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm rounded-2xl shadow-xl shadow-emerald-500/30 transition-all flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5" />
              <span>Enviar E-mail Pré-Formatado Agora</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmailText}
              className="w-full sm:w-auto px-6 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm rounded-2xl border border-slate-700 transition-all flex items-center justify-center gap-2"
            >
              {copiedMail ? (
                <>
                  <Check className="w-5 h-5 text-emerald-400" />
                  <span>Mensagem Copiada!</span>
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5 text-slate-400" />
                  <span>Copiar Texto Padrão</span>
                </>
              )}
            </button>
          </div>

          {/* Pre-formatted Message Preview */}
          <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 text-xs space-y-2">
            <div className="flex items-center justify-between text-slate-400 font-bold">
              <span>✉️ Modelo de Mensagem de Contato Direto:</span>
              <span className="text-emerald-400 font-mono">romulochaves77@gmail.com</span>
            </div>
            <pre className="text-slate-300 font-sans whitespace-pre-wrap leading-relaxed bg-slate-900 p-3 rounded-xl border border-slate-800">
              {defaultBody}
            </pre>
          </div>

          {/* Bottom Actions */}
          <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2 text-slate-400">
              <Building2 className="w-4 h-4 text-emerald-400" />
              <span>Atendimento a clínicas individuais e redes multiclínicas em todo o Brasil.</span>
            </div>

            <button
              onClick={() => onEnterSystem('manager')}
              className="text-emerald-400 font-bold hover:underline flex items-center gap-1"
            >
              <span>Ir direto para o Dashboard do Gestor</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
