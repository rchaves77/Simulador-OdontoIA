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
  BookOpen,
  LogOut
} from 'lucide-react';

import { AppUser } from '../types';

interface HomePageProps {
  currentUser?: AppUser | null;
  onEnterSystem: (tab?: 'theory' | 'simulator' | 'manager') => void;
  onOpenLoginModal: () => void;
  onLogout?: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  currentUser,
  onEnterSystem,
  onOpenLoginModal,
  onLogout,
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

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            {(currentUser.role === 'SUPER_ADMIN' || currentUser.role === 'CLINIC_OWNER') && (
              <button
                onClick={() => onEnterSystem('manager')}
                className="flex-1 sm:flex-initial px-4 py-2 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
              >
                <BarChart3 className="w-4 h-4" />
                <span>Painel do Gestor</span>
              </button>
            )}
            <button
              onClick={() => onEnterSystem('simulator')}
              className="flex-1 sm:flex-initial px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl border border-slate-600 transition-all flex items-center justify-center gap-1.5"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Simulador</span>
            </button>
            {onLogout && (
              <button
                onClick={onLogout}
                className="px-3 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-200 hover:text-white font-bold text-xs rounded-xl border border-red-500/40 transition-all flex items-center justify-center gap-1"
                title="Encerrar sessão atual"
              >
                <LogOut className="w-3.5 h-3.5 text-red-300" />
                <span>Sair</span>
              </button>
            )}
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
            <span>Plataforma Multi-Segmento • Odontologia, Fisioterapia, Psicologia & Saúde</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Eleve o Atendimento da Sua Recepção e <span className="text-emerald-400 underline decoration-emerald-500/40 underline-offset-8">Multiplique os Agendamentos</span> no WhatsApp
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed font-normal">
            Capacite sua equipe com o <strong className="text-emerald-400 font-bold">Simulador de Atendimento com IA</strong>. Treinamento prático para Odontologia, Fisioterapia, Psicologia e clínicas de saúde para transformar contatos em consultas e procedimentos presenciais agendados.
          </p>

          {/* Action CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            {currentUser ? (
              <button
                onClick={() => onEnterSystem(currentUser.role === 'SECRETARY' ? 'simulator' : 'manager')}
                className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm rounded-2xl shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 group"
              >
                <Zap className="w-5 h-5 text-slate-950" />
                <span>Acessar Meu Painel ({currentUser.name})</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            ) : (
              <button
                onClick={onOpenLoginModal}
                className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm rounded-2xl shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 group"
              >
                <Key className="w-5 h-5" />
                <span>🔑 Entrar no Sistema</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            )}

            <button
              onClick={() => onEnterSystem('simulator')}
              className="w-full sm:w-auto px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm rounded-2xl border border-slate-700 transition-all flex items-center justify-center gap-2"
            >
              <Zap className="w-5 h-5 text-amber-400" />
              <span>Experimentar Simulador WhatsApp</span>
            </button>
          </div>

          {/* Contact Developer badge */}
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

      {/* PROVA SOCIAL / VALIDAÇÃO SOCIAL SECTION */}
      <section className="bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white rounded-3xl p-8 sm:p-10 border border-slate-800 shadow-xl space-y-8">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-wider">
            <Award className="w-4 h-4 text-amber-400" />
            <span>Validação Social e Parceiros Oficiais</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Instituições e Clínicas de Referência que Utilizam Nossos Treinamentos
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Aprovado por líderes de mercado que buscam a máxima taxa de conversão e excelência no atendimento via WhatsApp.
          </p>
        </div>

        {/* Brand Logos / Partner Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Partner 1: Instituto Serclin */}
          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 hover:border-emerald-500/50 transition-all flex flex-col justify-between space-y-4 relative overflow-hidden group">
            <div className="absolute -right-8 -top-8 w-28 h-28 bg-emerald-500/10 rounded-full blur-xl"></div>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-emerald-500/40 p-2.5 flex items-center justify-center shrink-0 shadow-lg">
                {/* Visual Emblem Logo for Serclin */}
                <div className="text-center">
                  <span className="block text-emerald-400 font-black text-lg leading-none tracking-tighter">SER</span>
                  <span className="block text-white font-extrabold text-[9px] tracking-widest uppercase">CLIN</span>
                </div>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  Odontologia & Saúde
                </span>
                <h3 className="font-extrabold text-white text-lg mt-1">Instituto Serclin</h3>
                <p className="text-xs text-slate-400">Referência em tratamentos odontológicos e ensino de saúde</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 italic leading-relaxed bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
              "A implementação da metodologia OdontoIA padronizou a comunicação da nossa recepção. Hoje nossos agendamentos no WhatsApp são ágeis, profissionais e focados na valorização da consulta."
            </p>

            <div className="flex items-center justify-between text-[11px] font-semibold text-emerald-400">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Equipe Treinada
              </span>
              <span className="text-slate-400">Parceiro Oficial</span>
            </div>
          </div>

          {/* Partner 2: Juciliano Castro Fisioterapia */}
          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 hover:border-blue-500/50 transition-all flex flex-col justify-between space-y-4 relative overflow-hidden group">
            <div className="absolute -right-8 -top-8 w-28 h-28 bg-blue-500/10 rounded-full blur-xl"></div>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-blue-500/40 p-2 flex items-center justify-center shrink-0 shadow-lg">
                {/* Visual Emblem Logo for Juciliano Castro */}
                <div className="text-center">
                  <span className="block text-blue-400 font-black text-base leading-none">JC</span>
                  <span className="block text-slate-300 font-bold text-[8px] tracking-tighter uppercase mt-0.5">FISIO</span>
                </div>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                  Fisioterapia & Alta Performance
                </span>
                <h3 className="font-extrabold text-white text-lg mt-1">Juciliano Castro Fisioterapia</h3>
                <p className="text-xs text-slate-400">Clínica especializada em reabilitação e bem-estar</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 italic leading-relaxed bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
              "O simulador com inteligência artificial mudou o jogo das nossas secretárias. A agilidade em responder e conduzir os pacientes aumentou expressivamente a taxa de presença nas avaliações."
            </p>

            <div className="flex items-center justify-between text-[11px] font-semibold text-blue-400">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Equipe Treinada
              </span>
              <span className="text-slate-400">Parceiro Oficial</span>
            </div>
          </div>
        </div>
      </section>

      {/* METRICS & HIGH CONVERSION BANNER */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-100 text-emerald-700 font-bold text-xl">
            3x
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">Mais Agendamentos</h4>
            <p className="text-xs text-slate-500 mt-0.5">com ancoragem de valor e 4 Regras de Ouro</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-xl bg-blue-100 text-blue-700 font-bold text-xl">
            100%
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">Visibilidade</h4>
            <p className="text-xs text-slate-500 mt-0.5">relatórios automáticos de desempenho para o gestor</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-xl bg-purple-100 text-purple-700 font-bold text-xl">
            IA
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">Análise em Segundos</h4>
            <p className="text-xs text-slate-500 mt-0.5">correção pedagógica imediata via IA Gemini</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-xl bg-amber-100 text-amber-700 font-bold text-xl">
            ★
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">Encantamento</h4>
            <p className="text-xs text-slate-500 mt-0.5">atendimento humano, atencioso e de autoridade</p>
          </div>
        </div>
      </section>

      {/* 5 PILARS OF HIGH CONVERSION - POSITIVE MARKETING LANGUAGE */}
      <section className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm space-y-8">
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            <span>Atendimento de Elite no WhatsApp</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Os 5 Pilares do Atendimento que Transforma Contatos em Agendamentos Confirmados
          </h2>
          <p className="text-sm text-slate-600">
            Confira as melhores práticas de comunicação odontológica treinadas continuamente pelo Simulador OdontoIA:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3 relative hover:border-emerald-300 transition-all">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-lg">
              1
            </div>
            <h3 className="font-extrabold text-slate-900 text-base">Ancoragem de Valor Elegante</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Apresentar os diferenciais técnicos, segurança e qualidade do tratamento antes de citar investimentos, elevando a percepção do paciente.
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3 relative hover:border-emerald-300 transition-all">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-lg">
              2
            </div>
            <h3 className="font-extrabold text-slate-900 text-base">Foco na Consulta Presencial</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Conduzir a conversa com elegância para agendar a avaliação médica completa na cadeira, onde o plano de tratamento é assertivo.
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3 relative hover:border-emerald-300 transition-all">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-lg">
              3
            </div>
            <h3 className="font-extrabold text-slate-900 text-base">Linguagem Acolhedora e Clara</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Substituir jargões técnicos difíceis por explicações calorosas, empáticas e simples, transmitindo total confiança e tranquilidade.
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3 relative hover:border-emerald-300 transition-all">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-lg">
              4
            </div>
            <h3 className="font-extrabold text-slate-900 text-base">Chamada de Ação (CTA) Irresistível</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Oferecer proativamente opções objetivas de datas e horários, facilitando a decisão e fechamento rápido da consulta pelo paciente.
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3 relative hover:border-emerald-300 transition-all">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-lg">
              5
            </div>
            <h3 className="font-extrabold text-slate-900 text-base">Acompanhamento e Gestão de Alta Performance</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Relatórios detalhados com pontuações em tempo real para o gestor acompanhar o salto de qualidade do atendimento da equipe.
            </p>
          </div>

          <div className="bg-emerald-900 text-white p-6 rounded-2xl border border-emerald-800 space-y-3 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block">Solução Completa</span>
              <h3 className="font-extrabold text-white text-lg mt-1">Garantia de Excelência no Atendimento</h3>
              <p className="text-xs text-emerald-100 mt-2 leading-relaxed">
                Transforme sua recepção em uma força ativa de agendamento e encantamento com a Inteligência Artificial.
              </p>
            </div>
            <button
              onClick={() => onEnterSystem('simulator')}
              className="py-2.5 px-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs rounded-xl transition-all text-center"
            >
              Testar Agora na Prática
            </button>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS / METHODOLOGY SECTION */}
      <section className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 border border-slate-800 shadow-xl space-y-8">
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase">
            <Target className="w-4 h-4 text-emerald-400" />
            <span>Metodologia OdontoIA</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Como o Treinamento Transforma Sua Recepção em 4 Passos Práticos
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
              Gráficos de evolução ao longo do tempo e diagnósticos automáticos para o dono da clínica.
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
              <span>Solicite Acesso e Demonstração</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Garanta o Acesso do Simulador OdontoIA para Sua Clínica
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
              Fale diretamente com o criador e desenvolvedor do sistema, <strong className="text-emerald-400">Rômulo Chaves</strong>, e agende a implantação na sua equipe.
            </p>
          </div>

          {/* Direct CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={mailtoUrl}
              className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm rounded-2xl shadow-xl shadow-emerald-500/30 transition-all flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5" />
              <span>Solicitar Acesso Via E-mail</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmailText}
              className="w-full sm:w-auto px-6 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm rounded-2xl border border-slate-700 transition-all flex items-center justify-center gap-2"
            >
              {copiedMail ? (
                <>
                  <Check className="w-5 h-5 text-emerald-400" />
                  <span>Copiado com Sucesso!</span>
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5 text-slate-400" />
                  <span>Copiar Mensagem de Contato</span>
                </>
              )}
            </button>
          </div>

          {/* Message Preview */}
          <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 text-xs space-y-2">
            <div className="flex items-center justify-between text-slate-400 font-bold">
              <span>✉️ Mensagem Direta para Rômulo Chaves:</span>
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
              <span>Implantação rápida e personalizada para clínicas em todo o Brasil.</span>
            </div>

            <button
              onClick={() => onEnterSystem('manager')}
              className="text-emerald-400 font-bold hover:underline flex items-center gap-1"
            >
              <span>Acessar Painel do Gestor</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
