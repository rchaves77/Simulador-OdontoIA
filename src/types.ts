export type UserRole = 'SUPER_ADMIN' | 'CLINIC_OWNER' | 'SECRETARY';

export interface AppUser {
  id: string;
  email: string;
  password?: string;
  name: string;
  role: UserRole;
  clinicId?: string; // Para Donos de Clínica e Secretárias
  secretaryId?: string; // Para contas de Secretária
  avatar?: string;
  createdAt?: string;
}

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
  category: 'Odontologia' | 'Fisioterapia' | 'Psicologia' | 'Geral / Convênios' | 'Limpeza' | 'Urgência' | 'Aparelho' | 'Clareamento' | 'Implante' | 'Convênio' | string;
  difficulty: 'Fácil' | 'Médio' | 'Avançado';
  patientName: string;
  patientAvatar: string;
  initialMessage: string;
  contextDescription: string;
  expectedObjections: string[];
}

export interface Clinic {
  id: string;
  name: string;
  city: string;
  ownerName: string;
  ownerEmail: string;
  phone: string;
  createdAt: string;
}

export interface SecretaryProfile {
  id: string;
  clinicId: string;
  name: string;
  avatar: string;
  email?: string;
  phone?: string;
  role: string; // e.g. "Secretária Principal", "Recepcionista Jr", "Atendente WhatsApp"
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
  status: 'Pronta' | 'Em Treinamento' | 'Precisa Atenção';
  lastActive: string;
  scoreHistory?: {
    date: string;
    sessionName: string;
    score: number;
    rule1?: number;
    rule2?: number;
    rule3?: number;
    rule4?: number;
  }[];
}

export interface ImprovementSuggestion {
  id: string;
  clinicId: string;
  secretaryId: string;
  secretaryName: string;
  date: string;
  category: string;
  ruleTitle: string;
  severity: 'Alta' | 'Média' | 'Baixa';
  flawDescription: string;
  aiRecommendation: string;
  suggestedScript: string;
  status: 'Pendente' | 'Em Acompanhamento' | 'Resolvido';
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
  status: 'Pronta' | 'Em Treinamento' | 'Precisa Atenção';
}

