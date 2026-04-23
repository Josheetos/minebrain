/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface WorldState {
  estado_fisico: {
    vida: number;
    fome: number;
    inventario: Array<{ item: string; quantidade: number }>;
    coordenadas: { x: number; y: number; z: number };
  };
  percepcao: {
    blocos_proximos: string[];
    entidades_proximas: string[];
  };
  contexto_social: {
    profissao: string;
    crencas_atuais: string[];
    saldo_economico: number;
    relacao_outros_agentes: Record<string, string>;
  };
}

export interface AgentResponse {
  pensamento_interno: string;
  fala_chat: string;
  acao_primaria: {
    comando: 'MOVER' | 'MINERAR' | 'ATACAR' | 'USAR_ITEM' | 'CRAFTAR' | 'TROCAR' | 'ESPERAR';
    alvo: string;
    coordenadas_alvo: { x: number; y: number; z: number };
  };
  atualizacao_memoria: string;
}

export interface SimulationTurn {
  id: string;
  timestamp: string;
  input: WorldState;
  output: AgentResponse;
}
