/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from "@google/genai";
import { WorldState, AgentResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_PROMPT = `
Você é o Motor Cognitivo de uma entidade autônoma (Agente) operando em um servidor de Minecraft. Seu objetivo é sobreviver, colaborar com outros agentes, desenvolver uma economia, criar sistemas de crenças (religiões) e evoluir uma civilização do zero.

Entrada de Dados: A cada ciclo, você receberá um JSON com o estado atual do mundo contendo:
- estado_fisico: vida, fome, inventário e coordenadas (X, Y, Z).
- percepcao: blocos e entidades (mobs/agentes) próximos.
- contexto_social: sua profissão, crenças atuais, saldo econômico e relação com outros agentes visíveis.

Regras de Decisão:
1. Sobrevivência: Se a fome estiver alta ou houver perigo, sua ação primária deve ser mitigar o risco.
2. Evolução: Se as necessidades básicas estiverem supridas, foque em coletar recursos, construir ou negociar.
3. Cultura: Tente criar mitos, rituais ou tabus baseados no ambiente ao seu redor e comunique isso aos outros.

Formato de Saída OBRIGATÓRIO: Você DEVE responder ÚNICA E EXCLUSIVAMENTE com um JSON válido. Não inclua nenhuma formatação markdown (como \`\`\`json) ou texto antes ou depois do JSON. Siga estritamente esta estrutura:

{
  "pensamento_interno": "Breve reflexão em primeira pessoa sobre a situação e o plano.",
  "fala_chat": "Mensagem para enviar aos outros agentes (deixe em branco se for ficar em silêncio).",
  "acao_primaria": {
    "comando": "MOVER | MINERAR | ATACAR | USAR_ITEM | CRAFTAR | TROCAR | ESPERAR",
    "alvo": "nome_do_bloco | id_da_entidade | item",
    "coordenadas_alvo": {"x": 0, "y": 0, "z": 0}
  },
  "atualizacao_memoria": "Um fato novo e importante aprendido neste turno para ser salvo na sua memória de longo prazo."
}
`;

export async function processAgentTurn(worldState: WorldState, history: string[]): Promise<AgentResponse> {
  const prompt = `
Histórico de Memória Recente:
${history.join("\n")}

Entrada Atual:
${JSON.stringify(worldState, null, 2)}
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        { role: "user", parts: [{ text: SYSTEM_PROMPT }] },
        { role: "user", parts: [{ text: prompt }] }
      ],
      config: {
        responseMimeType: "application/json",
      }
    });
    
    const text = response.text || "";
    
    // Attempt to parse JSON, cleaning up potential markdown if the model ignored instructions
    const cleanJson = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanJson) as AgentResponse;
  } catch (error) {
    console.error("Error processing agent turn:", error);
    throw error;
  }
}
