import express from 'express';
import path from 'path';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client lazily
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.trim() === '' || apiKey.includes('MY_GEMINI_API_KEY')) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Fallback rule-based evaluation if API key is missing or fails
function fallbackEvaluation(secretaryResponse: string, scenario: any) {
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
  const r3Presencial = /presencial|examinar|consultório|cadeira|dentista precisa|exame clínico/.test(textLower);
  const rule3Passed = r3Presencial;
  const rule3Score = rule3Passed ? 25 : 12;

  // Rule 4: Sempre encerrar com Próximo Passo (CTA)
  const r4CTA = /\?|horário|agend|prefer|manhã|tarde|hoje|amanhã|qual o melhor/.test(textLower);
  const rule4Passed = r4CTA;
  const rule4Score = rule4Passed ? 25 : 10;

  const totalScore = rule1Score + rule2Score + rule3Score + rule4Score;

  const whatRight: string[] = [];
  if (rule1Passed) whatRight.push('Usou tom empático e acolhedor sem jargões técnicos.');
  if (rule2Passed) whatRight.push('Ancorou o valor do tratamento antes de citar qualquer valor.');
  if (rule3Passed) whatRight.push('Explicou a necessidade do exame presencial.');
  if (rule4Passed) whatRight.push('Finalizou com uma pergunta aberta para agendamento.');

  const whatToImprove: string[] = [];
  if (!rule1Passed) whatToImprove.push('Faltou recepção mais acolhedora no início do atendimento.');
  if (!rule2Passed) whatToImprove.push('Atente-se para demonstrar o valor da consulta antes de abordar custos.');
  if (!rule3Passed) whatToImprove.push('Reforce que o diagnóstico preciso exige exame presencial com o dentista.');
  if (!rule4Passed) whatToImprove.push('Sempre encerre com uma pergunta aberta sugerindo opções de horários.');

  let overallRating = 'Iniciante';
  if (totalScore >= 85) overallRating = 'Mestre dos Agendamentos';
  else if (totalScore >= 70) overallRating = 'Especialista';
  else if (totalScore >= 50) overallRating = 'Atenciosa';

  return {
    score: totalScore,
    whatRight: whatRight.length > 0 ? whatRight : ['Manteve o atendimento ativo no WhatsApp.'],
    whatToImprove: whatToImprove.length > 0 ? whatToImprove : ['Pode refinar a pergunta de fechamento.'],
    idealResponse: `Olá! Que ótimo seu contato. Aqui na clínica cada caso é único e o Dr. realiza um exame clínico presencial detalhado para indicar a melhor solução. Qual o melhor dia para sua avaliação: terça às 14h ou quinta às 10h?`,
    ruleBreakdown: [
      { ruleId: 1, ruleTitle: 'Traduzir o Dentistaês', passed: rule1Passed, score: rule1Score, feedback: rule1Passed ? 'Tom acolhedor e correto.' : 'Aumente o tom empático.' },
      { ruleId: 2, ruleTitle: 'Nunca passar preço de cara', passed: rule2Passed, score: rule2Score, feedback: rule2Passed ? 'Valor ancorado antes do preço.' : 'Foque na avaliação individualizada.' },
      { ruleId: 3, ruleTitle: 'Jamais diagnosticar no WhatsApp', passed: rule3Passed, score: rule3Score, feedback: rule3Passed ? 'Reforçou exame presencial.' : 'Lembre o paciente da avaliação clínica.' },
      { ruleId: 4, ruleTitle: 'Sempre encerrar com Próximo Passo', passed: rule4Passed, score: rule4Score, feedback: rule4Passed ? 'Fez pergunta para agendamento.' : 'Encerre sempre com CTA de agendamento.' },
    ],
    patientReaction: totalScore >= 70 ? 'O paciente achou a resposta muito atenciosa e profissional!' : 'O paciente respondeu de forma contida esperando mais detalhes.',
    nextPatientMessage: totalScore >= 70 ? 'Entendi! Perfeito. Teria horário quinta-feira pela manhã para confirmar?' : 'Certo, e como funciona para agendar esse horário?',
    overallRating,
    apiKeyStatus: 'fallback'
  };
}

// Fallback script assistant
function fallbackScriptAssistant(userQuestion: string) {
  return {
    answer: `💡 **Script de Atendimento Recomendado (Consultor de Treinamento)**\n\n` +
      `**1. Resposta Direta Recomendada para WhatsApp:**\n` +
      `"Olá! Entendemos perfeitamente sua busca pelo melhor tratamento. Na nossa clínica, acreditamos que cada sorriso é único e necessita de cuidado personalizado. O Dr.(a) realiza um exame presencial completo para avaliar sua necessidade com total segurança antes de qualquer definição de orçamento. Qual o melhor período para sua avaliação: manhã ou tarde?"\n\n` +
      `**2. Por que essa resposta funciona:**\n` +
      `- **Ancoragem de Valor:** Demonstra preocupação com a saúde e segurança do paciente antes de tratar como simples preço.\n` +
      `- **Acolhimento:** Transmite confiança profissional e respeito ao investimento do paciente.\n` +
      `- **Chamada para Ação (CTA):** Encerrar perguntando "manhã ou tarde" conduz a conversa diretamente para a agenda.\n\n` +
      `**3. Dica de Ouro:**\n` +
      `Nunca responda com frases secas como "não passamos preço por WhatsApp". Explique SEMPRE o motivo (a individualidade do diagnóstico presencial).`,
    apiKeyStatus: 'fallback'
  };
}

// Health Check
app.get('/api/health', (_req, res) => {
  res.json({ 
    status: 'ok', 
    hasApiKey: Boolean(process.env.GEMINI_API_KEY && !process.env.GEMINI_API_KEY.includes('MY_GEMINI_API_KEY')),
    time: new Date().toISOString() 
  });
});

// Endpoint 1: Evaluate Secretary Response using Gemini AI or Fallback
app.post('/api/gemini/evaluate-response', async (req, res) => {
  try {
    const { secretaryResponse, scenario, conversationHistory } = req.body;

    if (!secretaryResponse || !secretaryResponse.trim()) {
      return res.status(400).json({ error: 'Resposta da secretária é obrigatória.' });
    }

    const ai = getGeminiClient();

    if (!ai) {
      console.warn('GEMINI_API_KEY ausente ou não configurada. Executando avaliador de regras local.');
      const fallback = fallbackEvaluation(secretaryResponse, scenario);
      return res.json(fallback);
    }

    const promptText = `
Você é o "Simulador e Treinador de Secretárias e Atendentes para Clínicas de Saúde" (Odontologia, Fisioterapia, Psicologia, Medicina e Bem-Estar). Seu objetivo é avaliar rigorosamente a resposta da secretária/atendente em um diálogo de WhatsApp com um paciente real.

REGRAS DE OURO DA CLÍNICA (Critérios de Avaliação):
1. Traduzir o "Técnicês" / Jargões: Usar linguagem simples, humana, empática e acolhedora. Evitar jargões técnicos frios. (Peso: 25 pts)
2. Nunca passar preço de cara: Explicar o valor da avaliação individual e a personalização do atendimento antes de qualquer valor monetário. (Peso: 25 pts)
3. Jamais diagnosticar pelo WhatsApp: Reforçar que cada paciente e caso é único e exige consulta ou exame presencial pelo especialista com segurança. (Peso: 25 pts)
4. Sempre encerrar com o "Próximo Passo": Fazer uma Pergunta Aberta ou oferecer 2 opções claras de horários/dias para agendamento (CTA). (Peso: 25 pts)

CENÁRIO ATUAL:
- Paciente: ${scenario?.patientName || 'Paciente'}
- Tipo de Dúvida/Categoria: ${scenario?.category || 'Geral'}
- Mensagem do Paciente: "${scenario?.initialMessage || ''}"
- Histórico de Conversa: ${JSON.stringify(conversationHistory || [])}
- RESPOSTA DA SECRETÁRIA AVALIADA: "${secretaryResponse}"

Avalie a resposta da secretária e responda estritamente no formato JSON estruturado com os seguintes campos:
- score: número inteiro de 0 a 100
- whatRight: lista de strings com 1 a 3 pontos fortes (se houver)
- whatToImprove: lista de strings com 1 a 3 falhas ou erros (ex: passou preço direto, linguagem técnica, não deixou CTA)
- idealResponse: a resposta perfeita recomendada usando as 4 Regras de Ouro
- ruleBreakdown: array com exatamente 4 objetos, um para cada regra de ouro (1, 2, 3, 4):
  - ruleId: número 1, 2, 3 ou 4
  - ruleTitle: título da regra
  - passed: booleano (true se cumpriu, false se falhou)
  - score: número de 0 a 25
  - feedback: texto explicativo curto do motivo
- patientReaction: como o paciente reage via WhatsApp
- nextPatientMessage: a próxima réplica do paciente simulando o prosseguimento do atendimento no WhatsApp.
- overallRating: uma das strings "Iniciante", "Atenciosa", "Especialista" ou "Mestre dos Agendamentos"
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: promptText,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.INTEGER, description: 'Pontuação final de 0 a 100' },
            whatRight: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'O que a secretária acertou',
            },
            whatToImprove: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Pontos de melhoria e falhas',
            },
            idealResponse: { type: Type.STRING, description: 'Exemplo de resposta perfeita' },
            ruleBreakdown: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  ruleId: { type: Type.INTEGER },
                  ruleTitle: { type: Type.STRING },
                  passed: { type: Type.BOOLEAN },
                  score: { type: Type.INTEGER },
                  feedback: { type: Type.STRING },
                },
                required: ['ruleId', 'ruleTitle', 'passed', 'score', 'feedback'],
              },
            },
            patientReaction: { type: Type.STRING, description: 'Reação simulada do paciente' },
            nextPatientMessage: { type: Type.STRING, description: 'Próxima fala do paciente no WhatsApp' },
            overallRating: { type: Type.STRING, description: 'Nível atingido na resposta' },
          },
          required: ['score', 'whatRight', 'whatToImprove', 'idealResponse', 'ruleBreakdown', 'patientReaction', 'overallRating'],
        },
      },
    });

    const evalData = JSON.parse(response.text || '{}');
    evalData.apiKeyStatus = 'active';
    return res.json(evalData);
  } catch (error: any) {
    console.error('Erro na chamada da API Gemini, usando avaliação resiliente de backup:', error?.message || error);
    const fallback = fallbackEvaluation(req.body?.secretaryResponse || '', req.body?.scenario);
    return res.json(fallback);
  }
});

// Endpoint 2: AI Script Assistant & Objection Solver
app.post('/api/gemini/script-assistant', async (req, res) => {
  try {
    const { userQuestion } = req.body;
    if (!userQuestion) {
      return res.status(400).json({ error: 'Pergunta é obrigatória.' });
    }

    const ai = getGeminiClient();

    if (!ai) {
      console.warn('GEMINI_API_KEY não disponível. Retornando resposta de script resiliente.');
      return res.json(fallbackScriptAssistant(userQuestion));
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `
Você é um consultor especialista em Vendas e Atendimento para Secretárias e Atendentes de Clínicas de Saúde (Odontologia, Fisioterapia, Psicologia, Medicina e Especialidades).
Sua missão é ensinar a secretária a responder dúvidas difíceis e objeções de pacientes pelo WhatsApp mantendo as 4 Regras de Ouro:
1. Traduzir o Técnicês e Jargões (Linguagem simples, humana e acolhedora)
2. Nunca passar preço de cara (Explicar o valor da avaliação individual)
3. Jamais diagnosticar pelo WhatsApp (Consulta/avaliação presencial com o especialista)
4. Sempre encerrar com Próximo Passo (Pergunta aberta / CTA de agendamento)

Dúvida da Secretária: "${userQuestion}"

Forneça uma resposta prática, encorajadora, estruturada com:
1. Resposta Direta Recomendada para WhatsApp
2. Por que essa resposta funciona (Técnica de vendas e atendimento)
3. Dica de ouro para o atendimento.
`,
    });

    return res.json({ answer: response.text, apiKeyStatus: 'active' });
  } catch (error: any) {
    console.error('Erro no assistente Gemini, utilizando fallback de script:', error?.message || error);
    return res.json(fallbackScriptAssistant(req.body?.userQuestion || ''));
  }
});

// Vite & Static server setup
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
  });
}

startServer();
