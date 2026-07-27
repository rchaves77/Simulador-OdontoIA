import { PatientScenario } from '../types';

export const PATIENT_SCENARIOS: PatientScenario[] = [
  {
    id: 'limpeza-preco',
    title: 'Pergunta Direta de Preço de Limpeza',
    category: 'Limpeza',
    difficulty: 'Fácil',
    patientName: 'Juliana Paes',
    patientAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    initialMessage: 'Olá! Boa tarde, quanto custa a limpeza de dente na clínica de vocês?',
    contextDescription: 'Paciente interessada em limpeza periódica. Tende a sumir se receber o preço direto sem explicação de valor.',
    expectedObjections: ['Só queria saber o preço mesmo...', 'Tá caro em comparação com a clínica do centro.', 'Vou ver e aviso!']
  },
  {
    id: 'urgencia-dor',
    title: 'Urgência com Dor Aguda no Dente',
    category: 'Urgência',
    difficulty: 'Fácil',
    patientName: 'Roberto Carlos',
    patientAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    initialMessage: 'Socorro, tô com uma dor insuportável no dente de trás há 2 dias! Vocês fazem canal? Quanto fica pra resolver hoje?',
    contextDescription: 'Paciente com dor forte e ansioso. Exige acolhimento com urgência, sem dar diagnóstico antecipado nem passar valor fixo de canal.',
    expectedObjections: ['Mas é canal ou não é?', 'Preciso saber o valor antes de ir!', 'Tomo algum remédio agora?']
  },
  {
    id: 'convenio-reembolso',
    title: 'Dúvida se Aceita Convênio',
    category: 'Convênio',
    difficulty: 'Médio',
    patientName: 'Carla Diaz',
    patientAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    initialMessage: 'Oi! Vocês aceitam o plano Amil Dental ou Bradesco para fazer obturação?',
    contextDescription: 'A clínica opera em modelo particular premium com sistema de Reembolso do Convênio. Precisa contornar a objeção sem perder a consulta.',
    expectedObjections: ['Ah, se é particular não quero...', 'Como funciona esse tal de reembolso?', 'Vocês não cobram nada do plano?']
  },
  {
    id: 'ortodontia-aparelho',
    title: 'Orçamento de Aparelho Invisível / Fixo',
    category: 'Aparelho',
    difficulty: 'Médio',
    patientName: 'Lucas Lucco',
    patientAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    initialMessage: 'Boa tarde! Gostaria de colocar aparelho transparente (Invisalign). Qual é a mensalidade e a entrada?',
    contextDescription: 'Busca estético e pensa apenas em valor mensal. Precisa explicar avaliação ortodôntica e opções tecnológicas.',
    expectedObjections: ['Outra clínica me passou R$ 150 por mês...', 'Tem que pagar a avaliação?', 'Demora quanto tempo o tratamento?']
  },
  {
    id: 'implante-orcamento',
    title: 'Paciente Frio de Implante Dentário',
    category: 'Implante',
    difficulty: 'Avançado',
    patientName: 'Dona Neide',
    patientAvatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150&auto=format&fit=crop&q=80',
    initialMessage: 'Olá, perdi um dente na frente e quero saber o preço do implante. Quanto é cada parafuso?',
    contextDescription: 'Paciente idosa ou insegura com medo do procedimento e preocupada com custo. Requer paciência, tradução de termos e valorização estética/funcional.',
    expectedObjections: ['Dói pra colocar implante?', 'Minha vizinha disse que rejeita...', 'Não tenho todo esse dinheiro agora!']
  },
  {
    id: 'clareamento-duvida',
    title: 'Interesse em Clareamento Dental',
    category: 'Clareamento',
    difficulty: 'Médio',
    patientName: 'Mariana Rios',
    patientAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    initialMessage: 'Oi meninas! Tenho um casamento no mês que vem e queria fazer clareamento a laser. Quanto custa e dá tempo?',
    contextDescription: 'Paciente motivada por evento próximo. Oportunidade perfeita para vender avaliação e pacote estético rápido.',
    expectedObjections: ['Laser dá muita sensibilidade?', 'Qual a diferença pro caseiro?', 'Consigo parcelar em quantas vezes?']
  }
];
