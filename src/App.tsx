/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Terminal, 
  Brain, 
  Database, 
  Shield, 
  Zap, 
  MessageSquare, 
  TrendingUp, 
  Plus,
  History,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { WorldState, AgentResponse, SimulationTurn } from './types';
import { processAgentTurn } from './services/geminiService';

const DEFAULT_STATE: WorldState = {
  estado_fisico: {
    vida: 20,
    fome: 20,
    inventario: [{ item: 'picareta_de_madeira', quantidade: 1 }],
    coordenadas: { x: 100, y: 64, z: 100 }
  },
  percepcao: {
    blocos_proximos: ['grama', 'madeira', 'pedra'],
    entidades_proximas: ['porco_1', 'agente_bob']
  },
  contexto_social: {
    profissao: 'explorador',
    crencas_atuais: ['O Sol é o criador'],
    saldo_economico: 10,
    relacao_outros_agentes: { 'agente_bob': 'conhecido' }
  }
};

export default function App() {
  const [worldState, setWorldState] = useState<string>(JSON.stringify(DEFAULT_STATE, null, 2));
  const [history, setHistory] = useState<SimulationTurn[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleRunTurn = async () => {
    try {
      setIsProcessing(true);
      setError(null);
      
      const parsedInput = JSON.parse(worldState) as WorldState;
      const memoryHistory = history.slice(-5).map(h => h.output.atualizacao_memoria);
      
      const response = await processAgentTurn(parsedInput, memoryHistory);
      
      const newTurn: SimulationTurn = {
        id: Math.random().toString(36).substring(7),
        timestamp: new Date().toLocaleTimeString(),
        input: parsedInput,
        output: response
      };
      
      setHistory(prev => [...prev, newTurn]);
    } catch (err: any) {
      setError(err?.message || "Erro ao processar turno. Verifique o formato do JSON.");
    } finally {
      setIsProcessing(false);
    }
  };

  const clearHistory = () => setHistory([]);

  const lastTurn = history[history.length - 1];
  const currentState = lastTurn?.input || DEFAULT_STATE;

  return (
    <div className="bg-[#08080a] text-slate-300 font-sans min-h-screen p-8 flex flex-col overflow-hidden selection:bg-emerald-500/30">
      {/* Header Section */}
      <header className="flex justify-between items-end border-b border-slate-800 pb-6 mb-8 shrink-0">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_10px_#10b981]"></div>
            <h1 className="text-xs font-mono tracking-[0.3em] uppercase text-slate-500">Cognitive Engine v1.2.0</h1>
          </div>
          <h2 className="text-3xl font-light tracking-tight text-white">
            Entity: <span className="font-mono font-bold text-emerald-400">AGENT_STEVE_01</span>
          </h2>
        </div>
        <div className="text-right font-mono">
          <div className="text-[10px] text-slate-600 uppercase mb-1 tracking-widest">Simulation Horizon</div>
          <div className="text-xl text-slate-400">
            TICK_<span className="text-white">{(history.length * 20).toString().padStart(6, '0')}</span>
          </div>
        </div>
      </header>

      {/* Primary Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 shrink-0">
        <div className="bg-[#111218] border border-slate-800/50 p-4 rounded-sm relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
          <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-3">Physical Integrity</div>
          <div className="flex gap-1 text-red-500 text-xl tracking-tighter">
            {Array.from({ length: 10 }).map((_, i) => (
              <span key={i} className={i < currentState.estado_fisico.vida / 2 ? 'text-red-500' : 'text-slate-800'}>❤</span>
            ))}
          </div>
        </div>
        <div className="bg-[#111218] border border-slate-800/50 p-4 rounded-sm relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-orange-500"></div>
          <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-3">Caloric Reserve</div>
          <div className="flex gap-1 text-orange-400 text-xl tracking-tighter">
            {Array.from({ length: 10 }).map((_, i) => (
                <span key={i} className={i < currentState.estado_fisico.fome / 2 ? 'text-orange-400' : 'text-slate-800'}>🍗</span>
            ))}
          </div>
        </div>
        <div className="bg-[#111218] border border-slate-800/50 p-4 rounded-sm relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
          <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-2">Geospatial Matrix</div>
          <div className="font-mono text-white text-lg">
            X:{currentState.estado_fisico.coordenadas.x} Y:{currentState.estado_fisico.coordenadas.y} Z:{currentState.estado_fisico.coordenadas.z}
          </div>
        </div>
        <div className="bg-[#111218] border border-slate-800/50 p-4 rounded-sm relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
          <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-2">Economic Liquidity</div>
          <div className="font-mono text-emerald-400 text-xl tracking-tight">
            {currentState.contexto_social.saldo_economico.toLocaleString('en-US', { minimumFractionDigits: 2 })} <span className="text-[10px] text-emerald-900 ml-1">EMR</span>
          </div>
        </div>
      </div>

      {/* Main Operation Center */}
      <div className="grid grid-cols-12 gap-8 flex-grow overflow-hidden">
        {/* Perception Engine & Editor */}
        <div className="col-span-3 flex flex-col gap-6 overflow-hidden">
          <div className="bg-[#111218] border border-slate-800/50 p-5 rounded-sm flex flex-col h-[350px]">
             <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-4 flex items-center justify-between">
              <span>World State Editor</span>
              <Terminal className="w-3 h-3 opacity-50" />
            </div>
            <textarea
              value={worldState}
              onChange={(e) => setWorldState(e.target.value)}
              className="w-full flex-grow bg-black/40 border border-slate-800 p-3 font-mono text-[11px] text-emerald-400/80 resize-none focus:outline-none focus:border-emerald-500/30 transition-colors"
              spellCheck={false}
            />
            <button
               onClick={handleRunTurn}
               disabled={isProcessing}
               className={`mt-4 w-full py-2.5 rounded-sm font-mono text-[11px] tracking-widest uppercase transition-all ${
                 isProcessing 
                 ? 'bg-emerald-500/5 text-emerald-500/30 cursor-not-allowed border border-emerald-500/10' 
                 : 'bg-emerald-500 border border-emerald-400 text-black hover:bg-emerald-400 active:scale-[0.98]'
               }`}
             >
               {isProcessing ? 'Processing...' : 'Run Simulation'}
             </button>
          </div>

          <div className="bg-[#111218] border border-slate-800/50 p-5 rounded-sm flex-grow overflow-hidden flex flex-col">
            <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-4 flex items-center justify-between">
              <span>Perception Scan</span>
              <span className="animate-pulse text-blue-500 text-[9px]">LIVE</span>
            </div>
            <div className="grid grid-cols-7 gap-1 aspect-square bg-black/50 p-2 border border-slate-800 mb-4 shrink-0">
               {Array.from({ length: 49 }).map((_, i) => (
                 <div key={i} className={`rounded-sm transition-colors duration-500 ${
                   i === 24 ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 
                   i % 13 === 0 ? 'bg-blue-500/30' :
                   i % 7 === 0 ? 'bg-red-500/20' :
                   'bg-slate-800/40'
                 }`}></div>
               ))}
            </div>
            <div className="space-y-2 text-[11px] font-mono overflow-y-auto custom-scrollbar">
              {currentState.percepcao.entidades_proximas.map(entity => (
                <div key={entity} className="flex justify-between items-center bg-black/20 p-1.5 rounded-sm">
                  <span className="text-slate-600">{entity}</span>
                  <span className="text-blue-400 text-[10px]">{entity.includes('agente') ? 'FRIENDLY' : 'NEUTRAL'}</span>
                </div>
              ))}
              {currentState.percepcao.blocos_proximos.map(block => (
                <div key={block} className="flex justify-between items-center bg-black/20 p-1.5 rounded-sm">
                  <span className="text-slate-600">{block}</span>
                  <span className="text-yellow-500 text-[10px]">RESOURCE</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Neural Processing Trace */}
        <div className="col-span-6 flex flex-col gap-6 overflow-hidden">
          <div className="bg-[#111218] border border-slate-800/50 p-0 rounded-sm flex flex-col flex-grow overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-800/50 bg-black/20 flex items-center justify-between">
              <h3 className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Neural Processing History</h3>
              <div className="flex gap-4">
                <button onClick={clearHistory} className="text-[9px] text-slate-600 hover:text-slate-400 flex items-center gap-1 uppercase tracking-widest font-mono">
                  <History className="w-2.5 h-2.5" /> reset
                </button>
              </div>
            </div>
            
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-10 custom-scrollbar bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.03),transparent)]">
              {history.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-700 font-mono scale-90">
                   <Brain className="w-16 h-16 mb-4 opacity-5" />
                   <p className="text-[10px] tracking-[0.3em] uppercase">System Latency: Idle</p>
                </div>
              ) : (
                history.map((turn, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    key={turn.id} 
                    className="relative pl-6 border-l border-slate-800"
                  >
                    <div className="absolute -left-[4.5px] top-0 w-2 h-2 rounded-full border border-emerald-500/50 bg-[#08080a]"></div>
                    
                    <div className="mb-6">
                      <div className="text-[10px] text-emerald-500 mb-2 font-mono uppercase flex items-center gap-2">
                        <span className="text-slate-700">[{turn.timestamp}]</span> Pensamento_Interno:
                      </div>
                      <p className="text-lg font-light leading-relaxed text-slate-200">
                        "{turn.output.pensamento_interno}"
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                       <div className="bg-black/40 border border-slate-800/50 p-4 rounded-sm">
                          <div className="text-[9px] text-blue-400 mb-3 font-mono uppercase tracking-widest">Decision_Context:</div>
                          <div className="space-y-2 text-[10px]">
                            <div className="flex justify-between border-b border-slate-800/30 pb-1"><span className="text-slate-600 uppercase">Role:</span> <span className="text-slate-300">{turn.input.contexto_social.profissao}</span></div>
                            <div className="flex justify-between border-b border-slate-800/30 pb-1"><span className="text-slate-600 uppercase">Beliefs:</span> <span className="text-slate-300">{turn.input.contexto_social.crencas_atuais[0] || 'NONE'}</span></div>
                            <div className="flex justify-between"><span className="text-slate-600 uppercase">Social:</span> <span className="text-slate-300">{Object.keys(turn.input.contexto_social.relacao_outros_agentes).length} signals</span></div>
                          </div>
                       </div>
                       
                       <div className="bg-emerald-500/[0.02] border border-emerald-500/10 p-4 rounded-sm flex flex-col justify-center">
                          <div className="text-[9px] text-emerald-500 mb-2 font-mono uppercase tracking-widest">Active_Action:</div>
                          <div className="text-xl font-mono font-bold text-white mb-1 uppercase tracking-tight">{turn.output.acao_primaria.comando}</div>
                          <div className="text-[10px] text-slate-500 italic opacity-70">Target: {turn.output.acao_primaria.alvo}</div>
                       </div>
                    </div>

                    {turn.output.fala_chat && (
                      <div className="mt-4 flex items-start gap-4">
                        <div className="shrink-0 w-8 h-8 rounded-sm bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] font-mono text-slate-500">
                           COM
                        </div>
                        <div className="p-4 bg-purple-500/[0.05] border border-purple-500/10 rounded-sm relative w-full">
                           <div className="absolute top-2 right-4 text-[8px] text-purple-900 font-mono tracking-widest uppercase">Chat_Stream</div>
                           <p className="italic text-slate-300 text-sm font-light leading-snug pr-12">
                             "{turn.output.fala_chat}"
                           </p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Output & Memory */}
        <div className="col-span-3 flex flex-col gap-6 overflow-hidden">
          <div className="bg-[#111218] border border-slate-800/50 p-5 rounded-sm h-1/2 flex flex-col overflow-hidden">
            <h3 className="text-[10px] uppercase tracking-widest text-slate-500 mb-4 flex items-center justify-between font-mono">
              <span>Final_Decision_JSON</span>
              <div className="flex gap-1">
                <div className="w-1 h-1 rounded-full bg-emerald-500"></div>
                <div className="w-1 h-1 rounded-full bg-emerald-500/30"></div>
              </div>
            </h3>
            <pre className="text-[10px] font-mono text-emerald-400 bg-black/60 p-4 rounded-sm border border-slate-800/50 flex-grow overflow-y-auto custom-scrollbar shadow-inner">
{lastTurn ? JSON.stringify(lastTurn.output.acao_primaria, null, 2) : '// Awaiting output...'}
            </pre>
          </div>
          
          <div className="bg-[#111218] border border-slate-800/50 p-5 rounded-sm h-1/2 overflow-hidden flex flex-col">
            <h3 className="text-[10px] uppercase tracking-widest text-slate-500 mb-4 flex items-center gap-2 font-mono">
              <Database className="w-3 h-3 text-slate-700" />
              Long-Term Core Memory
            </h3>
            <div className="space-y-4 font-mono text-[10px] overflow-y-auto custom-scrollbar flex-grow">
              {history.length > 0 ? (
                history.map((turn, i) => (
                  <div key={turn.id} className={`pb-3 border-b border-slate-800/50 last:border-0 ${i === history.length -1 ? 'bg-emerald-900/5 p-2 rounded-sm border border-emerald-900/20' : ''}`}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-slate-600">[{turn.timestamp}]</span>
                      {i === history.length -1 && <span className="text-[8px] text-emerald-500 animate-pulse">NEW_ENTRY</span>}
                    </div>
                    <p className={`${i === history.length -1 ? 'text-slate-200' : 'text-slate-500'} leading-tight`}>
                      {turn.output.atualizacao_memoria}
                    </p>
                  </div>
                ))
              ) : (
                <div className="h-full flex items-center justify-center text-slate-800 italic text-[10px] opacity-50">
                  Memory fragments offline...
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* System Footer */}
      <footer className="mt-8 pt-6 border-t border-slate-800/50 flex justify-between items-center text-[9px] font-mono uppercase tracking-[0.4em] text-slate-700 shrink-0">
        <div className="flex gap-12">
          <div className="flex items-center gap-4">
            <span>Civilization_State: <span className="text-white ml-2">PRIMITIVE_TRIBAL</span></span>
            <div className="h-1 w-12 bg-slate-900 rounded-full overflow-hidden">
               <div className="h-full bg-emerald-500 w-1/4"></div>
            </div>
          </div>
          <span>Kernel_Status: <span className={isProcessing ? "text-yellow-500 animate-pulse" : "text-emerald-500"}>{isProcessing ? "CALCULATING" : "STABLE"}</span></span>
        </div>
        <div className="flex items-center gap-4">
           {error && <span className="text-red-500 flex items-center gap-1"><AlertCircle className="w-2 h-2" /> ERR_SYNC_FAILURE</span>}
           <span>Neural_Link_Connected // 2026_X_CORE</span>
        </div>
      </footer>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(16, 185, 129, 0.2);
        }
      `}</style>
    </div>
  );
}
