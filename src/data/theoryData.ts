import { GoldenRule } from '../types';

export const GOLDEN_RULES: GoldenRule[] = [
  {
    id: 1,
    title: 'Traduzir o "Técnicês" e Jargões',
    shortTitle: 'Linguagem Simples & Acolhedora',
    description: 'Use uma linguagem acolhedora, humana e de fácil entendimento. O paciente não quer termos técnicos difíceis (como "exodontia", "avaliação cinesiológica" ou "anamnese psicanalítica"); ele busca alívio, acolhimento e clareza.',
    iconName: 'MessageHeart',
    exampleBad: 'O profissional precisa realizar uma avaliação cinesiológica funcional com eletroterapia e profilaxia prévia.',
    exampleGood: 'Olá Dona Maria! Para cuidar do seu bem-estar com todo carinho, nosso profissional faz um atendimento super tranquilo e individualizado para entender exatamente o que você precisa!',
    whyItWorks: 'Gera identificação imediata, reduz a ansiedade do paciente e cria empatia desde o primeiro contato.'
  },
  {
    id: 2,
    title: 'Nunca Passar Preço de Cara',
    shortTitle: 'Valor Antes do Preço',
    description: 'Sempre explique o valor da avaliação individualizada antes de citar qualquer número. Se você passa o preço direto, o paciente compara você como uma mercadoria barata.',
    iconName: 'ShieldCheck',
    exampleBad: 'A sessão custa R$ 250 reais.',
    exampleGood: 'A consulta é maravilhosa e super completa! Como temos técnicas e protocolos diferentes para cada necessidade (seja Odonto, Fisio ou Psico), o profissional faz uma avaliação inicial para entender o seu caso!',
    whyItWorks: 'Posiciona a clínica como especialista, desperta curiosidade e justifica a necessidade da consulta presencial.'
  },
  {
    id: 3,
    title: 'Jamais Diagnosticar pelo WhatsApp',
    shortTitle: 'Avaliação Presencial / Individualizada',
    description: 'Reforce firmemente que cada paciente é único e exige exame clínico ou sessão de avaliação. Evite dar certezas de procedimentos sem o especialista examinar.',
    iconName: 'Stethoscope',
    exampleBad: 'Pelo que você falou dessa dor, com certeza é fisioterapia pra hérnia.',
    exampleGood: 'Para sua total segurança, cada dor exige investigação cuidadosa. Por isso não damos diagnósticos por mensagem. O especialista precisa te examinar de perto para indicar a solução exata!',
    whyItWorks: 'Protege a clínica eticamente e transmite profissionalismo, mostrando que a saúde do paciente é levada a sério.'
  },
  {
    id: 4,
    title: 'Sempre Encerrar com o "Próximo Passo"',
    shortTitle: 'Chamada para Ação (CTA)',
    description: 'Nunca deixe a conversa morrer com uma frase afirmativa. Encerre TODAS as mensagens com uma Pergunta Aberta ou ofereça 2 opções de horários específicos.',
    iconName: 'CalendarCheck',
    exampleBad: 'Nosso endereço é Rua XV de Novembro, 100. Tchau!',
    exampleGood: 'Nosso atendimento é super personalizado! Fica melhor para você vir esta semana na Terça às 14h ou na Quinta às 09h30?',
    whyItWorks: 'Mantém o controle do atendimento, evita que o paciente responda "vou ver e aviso" e aumenta a conversão de agendamentos em mais de 70%.'
  }
];

export const SCRIPTS_CHEAT_SHEET = [
  {
    category: 'Odontologia • Limpeza / Avaliação',
    question: 'Quanto custa a limpeza de dente?',
    script: 'Olá [Nome]! Tudo bem? Fico muito feliz pelo seu contato! 😁 A nossa avaliação preventiva vai muito além da limpeza tradicional: inclui remoção de tártaro, polimento suave e aplicação protetora. Como o doutor avalia a saúde da sua boca antes, temos horários hoje às 15h ou amanhã às 10h. Qual fica melhor para você?'
  },
  {
    category: 'Fisioterapia • Dor / Travamento',
    question: 'Quanto custa a sessão de fisioterapia?',
    script: 'Olá [Nome]! Sinto muito que esteja com esse desconforto. 🥺 Para sua segurança e rápida recuperação, nosso fisioterapeuta faz uma avaliação cinesiológica completa para identificar a causa exata da dor e montar o plano ideal. Temos encaixe hoje às 16h ou amanhã às 09h. Qual prefere?'
  },
  {
    category: 'Psicologia • Terapia / Ansiedade',
    question: 'Qual o valor da consulta de psicologia?',
    script: 'Olá [Nome]! Que passo importante você está dando para o seu bem-estar! 💚 Nossos atendimentos são realizados em um ambiente seguro, humano e com total sigilo. Para agendarmos a sua primeira consulta de acolhimento, você prefere horário no período da manhã ou à tarde?'
  },
  {
    category: 'Geral • Pergunta sobre Convênio',
    question: 'Vocês aceitam o convênio Unimed/Bradesco?',
    script: 'Olá [Nome]! Trabalhamos com atendimento 100% focado na excelência e tempo dedicado exclusivamente a você. Não atendemos direto pelo convênio, porém fornecemos o recibo/nota oficial para você solicitar o Reembolso no seu plano! Qual seu melhor dia para uma avaliação?'
  }
];
