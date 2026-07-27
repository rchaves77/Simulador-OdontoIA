import { GoldenRule } from '../types';

export const GOLDEN_RULES: GoldenRule[] = [
  {
    id: 1,
    title: 'Traduzir o "Dentistaês"',
    shortTitle: 'Linguagem Simples',
    description: 'Use uma linguagem acolhedora, humana e de fácil entendimento. O paciente não quer termos técnicos difíceis como "exodontia de 3º molar" ou "raspagem supra-gengival"; ele quer alívio, estética e conforto.',
    iconName: 'MessageHeart',
    exampleBad: 'O doutor precisa realizar uma exodontia inclusa com osteotomia e profilaxia prévia.',
    exampleGood: 'Olá Dona Maria! Para cuidar do seu dente com todo carinho, o doutor faz um procedimento super tranquilo para remover o dente do ciso com anestesia sem dor!',
    whyItWorks: 'Gera identificação imediata, reduz a ansiedade do paciente e cria empatia desde o primeiro contato.'
  },
  {
    id: 2,
    title: 'Nunca Passar Preço de Cara',
    shortTitle: 'Valor Antes do Preço',
    description: 'Sempre explique o valor da avaliação individualizada antes de citar qualquer número. Se você passa o preço direto, o paciente compara você como uma mercadoria barata.',
    iconName: 'ShieldCheck',
    exampleBad: 'O clareamento custa R$ 600 reais.',
    exampleGood: 'O clareamento é maravilhoso! Mas como existem 3 técnicas diferentes (a laser, caseiro com moldeira ou combinado), o doutor faz uma avaliação rápida para descobrir qual vai deixar seu sorriso mais branco sem sensibilidade!',
    whyItWorks: 'Posiciona a clínica como especialista, desperta curiosidade e justifica a necessidade da consulta presencial.'
  },
  {
    id: 3,
    title: 'Jamais Diagnosticar pelo WhatsApp',
    shortTitle: 'Avaliação Presencial',
    description: 'Reforce firmemente que cada caso é único e exige exame clínico com câmera intraoral ou radiografia. Evite dar certezas de tratamentos sem o doutor avaliar.',
    iconName: 'Stethoscope',
    exampleBad: 'Pelo que você falou dessa dor, com certeza é canal.',
    exampleGood: 'Para sua total segurança, dor de dente pode ter vários motivos (desde uma pequena cárie até necessidade de canal). Por isso não podemos dar diagnóstico por mensagem. O doutor precisa examinar de perto para resolver sua dor na hora!',
    whyItWorks: 'Protege a clínica eticamente e transmite profissionalismo, mostrando que a saúde do paciente é levada a sério.'
  },
  {
    id: 4,
    title: 'Sempre Encerrar com o "Próximo Passo"',
    shortTitle: 'Chamada para Ação (CTA)',
    description: 'Nunca deixe a conversa morrer com uma frase afirmativa. Encerre TODAS as mensagens com uma Pergunta Aberta ou ofereça 2 opções de horários específicos.',
    iconName: 'CalendarCheck',
    exampleBad: 'O endereço é Rua XV de Novembro, 100. Tchau!',
    exampleGood: 'O atendimento é super personalizado! Fica melhor para você vir esta semana na Terça às 14h ou na Quinta às 09h30?',
    whyItWorks: 'Mantém o controle do atendimento, evita que o paciente responda "vou ver e aviso" e aumenta a conversão de agendamentos em mais de 70%.'
  }
];

export const SCRIPTS_CHEAT_SHEET = [
  {
    category: 'Preço de Limpeza / Profilaxia',
    question: 'Quanto custa a limpeza dentária?',
    script: 'Olá [Nome]! Tudo bem? Fico muito feliz pelo seu contato! 😁 A nossa profilaxia (limpeza) vai muito além da limpeza tradicional: inclui remoção de tártaro com ultrassom, polimento suave e aplicação de flúor protetor. Como o doutor avalia a saúde da sua gengiva antes de definir a limpeza ideal, temos horários hoje às 15h ou amanhã às 10h. Qual fica melhor para você?'
  },
  {
    category: 'Dor de Dente / Urgência',
    question: 'Tô com muita dor de dente, quanto fica pra arrumar?',
    script: 'Sinto muito que esteja passando por isso, [Nome]! Sei o quanto dor de dente incomoda. 🥺 Para sua segurança, a dor pode ser causada por diferentes fatores e o doutor precisa examinar de perto para dar o alívio imediato que você precisa. Conseguimos um Encaixe de Urgência para hoje às 16h30. Posso reservar esse horário para você?'
  },
  {
    category: 'Pergunta sobre Convênio',
    question: 'Vocês aceitam o convênio Unimed/Amil?',
    script: 'Olá [Nome]! Trabalhamos com atendimento 100% focado na excelência e personalização. Não atendemos diretamente pelo convênio para garantir tempo dedicado exclusivamente a você. Porém, emitimos nota fiscal para você solicitar o Reembolso Integral no seu plano! Qual seu melhor dia para uma avaliação prévia?'
  },
  {
    category: 'Aparelho Ortodôntico',
    question: 'Quanto é a manutenção do aparelho?',
    script: 'Olá [Nome]! Que legal que quer cuidar do seu sorriso! Nossos tratamentos ortodônticos utilizam as peças mais modernas e confortáveis do mercado. Como cada boca precisa de um planejamento único (seja aparelho estético, invisível ou convencional), o doutor faz uma documentação completa na avaliação. Preferem vir de manhã ou à tarde?'
  }
];
