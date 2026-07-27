import { PatientScenario } from '../types';

export const PATIENT_SCENARIOS: PatientScenario[] = [
  // ODONTOLOGIA
  {
    id: 'limpeza-preco',
    title: 'Pergunta Direta de Preço de Limpeza Dental',
    category: 'Odontologia',
    difficulty: 'Fácil',
    patientName: 'Juliana Paes',
    patientAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    initialMessage: 'Olá! Boa tarde, quanto custa a limpeza de dente na clínica de vocês?',
    contextDescription: 'Paciente interessada em limpeza periódica. Tende a sumir se receber o preço direto sem explicação de valor e diferenciais.',
    expectedObjections: ['Só queria saber o preço mesmo...', 'Tá caro em comparação com a clínica do centro.', 'Vou ver e aviso!']
  },
  {
    id: 'urgencia-dor',
    title: 'Urgência com Dor Aguda de Dente',
    category: 'Odontologia',
    difficulty: 'Fácil',
    patientName: 'Roberto Carlos',
    patientAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    initialMessage: 'Socorro, tô com uma dor insuportável no dente de trás há 2 dias! Vocês fazem canal? Quanto fica pra resolver hoje?',
    contextDescription: 'Paciente com dor forte e ansioso. Exige acolhimento com urgência, sem dar diagnóstico antecipado nem passar valor fixo.',
    expectedObjections: ['Mas é canal ou não é?', 'Preciso saber o valor antes de ir!', 'Tomo algum remédio agora?']
  },

  // FISIOTERAPIA & REABILITAÇÃO
  {
    id: 'fisio-dor-costas',
    title: 'Avaliação de Dor Lombar / Hernia de Disco',
    category: 'Fisioterapia',
    difficulty: 'Fácil',
    patientName: 'Marcos Vinícius',
    patientAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    initialMessage: 'Boa tarde! Estou com uma dor muito forte na lombar travada. Quanto custa a sessão de fisioterapia ou Pilates?',
    contextDescription: 'Paciente travado que busca alívio. Requer explicação sobre a avaliação cinesiológica funcional antes de citar preços de sessões.',
    expectedObjections: ['Quantas sessões vou ter que fazer?', 'Precisa de encaminhamento médico?', 'Se eu fizer só uma sessão resolve?']
  },
  {
    id: 'fisio-pos-operatorio',
    title: 'Reabilitação Pós-Operatória (Joelho/Ombro)',
    category: 'Fisioterapia',
    difficulty: 'Médio',
    patientName: 'Luciana Mello',
    patientAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    initialMessage: 'Olá! Fiz cirurgia no joelho semana passada e o médico mandou começar fisioterapia urgente. Vocês atendem particular?',
    contextDescription: 'Paciente com pedido médico e necessidade imediata. Excelente oportunidade para fechar protocolo de reabilitação e agendar primeira sessão.',
    expectedObjections: ['Vocês aceitam convênio por reembolso?', 'Dói muito a fisioterapia pós-cirúrgica?', 'Qual o horário do especialista?']
  },

  // PSICOLOGIA & SAÚDE MENTAL
  {
    id: 'psico-primeira-sessao',
    title: 'Busca por Terapia / Ansiedade',
    category: 'Psicologia',
    difficulty: 'Fácil',
    patientName: 'Camila Pitanga',
    patientAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    initialMessage: 'Olá, boa tarde. Gostaria de saber como funciona a primeira consulta de psicologia e qual o valor da sessão.',
    contextDescription: 'Paciente receosa e em momento delicado de ansiedade. Exige acolhimento extremamente empático, sigilo profissional e agendamento acolhedor.',
    expectedObjections: ['É presencial ou online?', 'Como sei se o terapeuta vai dar certo comigo?', 'Tem pacote mensal?']
  },

  // MEDICA / CONVÊNIO / REEMBOLSO
  {
    id: 'convenio-reembolso',
    title: 'Dúvida sobre Convênio e Reembolso',
    category: 'Geral / Convênios',
    difficulty: 'Médio',
    patientName: 'Carla Diaz',
    patientAvatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150&auto=format&fit=crop&q=80',
    initialMessage: 'Oi! Vocês aceitam o plano Bradesco Saúde ou Sulamérica para consulta e procedimentos?',
    contextDescription: 'A clínica opera em modelo particular premium com auxílio de Reembolso. Precisa contornar a falta de convênio direto sem perder a consulta.',
    expectedObjections: ['Ah, se é particular não quero...', 'Como funciona esse tal de reembolso?', 'Vocês ajudam na emissão do recibo?']
  }
];
