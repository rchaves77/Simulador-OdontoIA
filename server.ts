import express from 'express';
import path from 'path';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client lazily or when requested
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY não configurada no ambiente.');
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

// Health Check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Endpoint 1: Evaluate Secretary Response using Gemini AI based on 4 Golden Rules
app.post('/api/gemini/evaluate-response', async (req, res) => {
  try {
    const { secretaryResponse, scenario, conversationHistory } = req.body;

    if (!secretaryResponse || !secretaryResponse.trim()) {
      return res.status(400).json({ error: 'Resposta da secretária é obrigatória.' });
    }

    const ai = getGeminiClient();

    const promptText = `
Você é o "Simulador e Treinador de Secretárias Odontológicas" de alta performance. Seu objetivo é avaliar rigorosamente a resposta da secretária de clínica odontológica em um diálogo de WhatsApp com um paciente real.

REGRAS DE OURO DA CLÍNICA (Critérios de Avaliação):
1. Traduzir o "Dentistaês": Usar linguagem simples, humana, empática e acolhedora. Evitar jargões técnicos frios. (Peso: 25 pts)
2. Nunca passar preço de cara: Explicar o valor da avaliação individual e a personalização do diagnóstico antes de qualquer valor monetário. (Peso: 25 pts)
3. Jamais diagnosticar pelo WhatsApp: Reforçar que cada caso é único e exige exame presencial pelo dentista com segurança. (Peso: 25 pts)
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
- patientReaction: como o paciente reage via WhatsApp (ex: se a resposta foi ruim, o paciente responde frio como 'Vou ver e aviso'; se foi boa, o paciente fica animado para agendar).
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
    return res.json(evalData);
  } catch (error: any) {
    console.error('Erro na avaliação Gemini:', error);
    return res.status(500).json({
      error: 'Falha ao processar avaliação com a IA.',
      details: error?.message || String(error),
    });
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

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `
Você é um consultor especialista em Vendas e Atendimento para Secretárias Odontológicas.
Sua missão é ensinar a secretária a responder dúvidas difíceis e objeções de pacientes pelo WhatsApp mantendo as 4 Regras de Ouro:
1. Traduzir o Dentistaês (Linguagem acolhedora)
2. Nunca passar preço de cara (Explicar o valor da avaliação)
3. Jamais diagnosticar pelo WhatsApp (Avaliação presencial)
4. Sempre encerrar com Próximo Passo (Pergunta aberta / CTA de agendamento)

Dúvida da Secretária: "${userQuestion}"

Forneça uma resposta prática, encorajadora, estruturada com:
1. Resposta Direta Recomendada para WhatsApp
2. Por que essa resposta funciona (Técnica de vendas)
3. Dica de ouro para o atendimento.
`,
    });

    return res.json({ answer: response.text });
  } catch (error: any) {
    console.error('Erro no assistente de scripts:', error);
    return res.status(500).json({ error: 'Erro no assistente de IA.', details: error?.message });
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
