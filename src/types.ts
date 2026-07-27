export interface GoldenRule {
  id: number;
  title: string;
  shortTitle: string;
  description: string;
  iconName: string;
  exampleBad: string;
  exampleGood: string;
  whyItWorks: string;
}

export interface RuleEvaluation {
  ruleId: number;
  ruleTitle: string;
  passed: boolean;
  score: number; // 0 to 25 points per rule
  feedback: string;
}

export interface EvaluationResult {
  score: number; // 0 to 100
  whatRight: string[];
  whatToImprove: string[];
  idealResponse: string;
  ruleBreakdown: RuleEvaluation[];
  patientReaction: string;
  nextPatientMessage?: string;
  overallRating: 'Iniciante' | 'Atenciosa' | 'Especialista' | 'Mestre dos Agendamentos';
}

export interface ChatMessage {
  id: string;
  sender: 'patient' | 'secretary' | 'system';
  text: string;
  timestamp: string;
  evaluation?: EvaluationResult;
  patientName?: string;
  scenarioTitle?: string;
}

export interface PatientScenario {
  id: string;
  title: string;
  category: 'Limpeza' | 'Urgência' | 'Aparelho' | 'Clareamento' | 'Implante' | 'Convênio';
  difficulty: 'Fácil' | 'Médio' | 'Avançado';
  patientName: string;
  patientAvatar: string;
  initialMessage: string;
  contextDescription: string;
  expectedObjections: string[];
}

export interface UserStats {
  secretaryName: string;
  clinicName: string;
  totalScore: number;
  completedScenarios: number;
  level: 1 | 2 | 3;
  levelTitle: string;
  badge: '🥉 Atendente Acolhedora' | '🥈 Guardiã do Valor' | '🥇 Mestre dos Agendamentos';
  ruleScores: {
    rule1: number; // Dentistaês (% 0-100)
    rule2: number; // Preço de cara (% 0-100)
    rule3: number; // Diagnóstico WhatsApp (% 0-100)
    rule4: number; // Próximo Passo CTA (% 0-100)
  };
  evaluationHistory: {
    date: string;
    scenarioTitle: string;
    score: number;
    ruleScores: number[];
  }[];
}

export interface LeaderboardEntry {
  id: string;
  secretaryName: string;
  clinicName: string;
  score: number;
  badge: string;
  conversionRate: string;
  status: 'Pronta' | 'Em Treinamento';
}
