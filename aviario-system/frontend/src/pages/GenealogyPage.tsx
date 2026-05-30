import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Tree, { RawNodeDatum } from 'react-d3-tree';
import { fetchGenealogy } from '../services/avesService';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import LoadingSpinner from '../components/LoadingSpinner';
import Toast from '../components/Toast';
import { GenealogyNode } from '../types';

const convertNode = (node: GenealogyNode): RawNodeDatum => ({
  name: node.nome,
  attributes: {
    Anilha: node.anilha,
    Sexo: node.sexo,
  },
  children: node.children?.map(convertNode) || [],
});

function GenealogyPage() {
  const { id } = useParams<{ id: string }>();

  const [genealogy, setGenealogy] = useState<GenealogyNode | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError('');

      try {
        if (!id) {
          setError('ID de ave inválido.');
          return;
        }

        const response = await fetchGenealogy(Number(id));
        setGenealogy(response.data);
      } catch {
        setError('Não foi possível carregar a genealogia.');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id]);

  const treeData: RawNodeDatum[] = genealogy ? [convertNode(genealogy)] : [];

  const childrenCount = genealogy?.children?.length ?? 0;
  const countDescendants = (node: GenealogyNode): number =>
    node.children?.reduce((sum, child) => sum + 1 + countDescendants(child), 0) ?? 0;
  const totalDescendants = genealogy ? countDescendants(genealogy) : 0;

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#09070f]">
      <Sidebar />

      {/* Main container */}
      <main className="flex-1 flex flex-col h-full overflow-y-auto p-6 lg:p-8">
        <Navbar />

        <section className="mt-6 flex flex-col gap-6 flex-1 min-h-0">
          
          {/* 1. HEADER CARD */}
          <div className="rounded-3xl bg-gradient-to-r from-[#141026] to-[#1b1535] p-6 shadow-soft border border-white/5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-purple-400 font-medium">Linhagem Genética</p>
                <h1 className="mt-1 text-2xl font-bold tracking-tight text-white">Árvore de Parentesco</h1>
              </div>
              <Link
                to="/aves"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10 active:scale-95"
              >
                Voltar à lista de aves
              </Link>
            </div>
          </div>

          {loading ? (
            <div className="flex-1 flex items-center justify-center"><LoadingSpinner /></div>
          ) : error ? (
            <Toast message={error} type="error" />
          ) : genealogy ? (
            <div className="flex flex-col gap-6 flex-1 min-h-0">
              
              {/* 2. TOP PANEL: DETALHES DA AVE */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 rounded-3xl bg-[#141026] p-4 shadow-soft border border-white/5">
                <div className="rounded-2xl bg-[#0b0915] p-3.5 border border-white/5 col-span-2 md:col-span-1 flex flex-col justify-center">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-medium">Foco Selecionado</p>
                  <p className="mt-1 text-lg font-bold text-white tracking-tight truncate">{genealogy.nome}</p>
                </div>
                
                <div className="rounded-2xl bg-[#0b0915] p-3.5 border border-white/5 flex flex-col justify-center">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-medium">Anilha</p>
                  <p className="mt-1 text-sm font-mono font-semibold text-purple-300 truncate">{genealogy.anilha}</p>
                </div>

                <div className="rounded-2xl bg-[#0b0915] p-3.5 border border-white/5 flex flex-col justify-center">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-medium">Sexo</p>
                  <p className={`mt-1 text-sm font-bold ${genealogy.sexo.toLowerCase() === 'macho' ? 'text-blue-400' : 'text-pink-400'}`}>
                    {genealogy.sexo}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#0b0915] p-3.5 border border-white/5 flex flex-col justify-center">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-medium">Filhos Diretos</p>
                  <p className="mt-1 text-base font-bold text-white font-mono">{childrenCount}</p>
                </div>

                <div className="rounded-2xl bg-[#0b0915] p-3.5 border border-white/5 flex flex-col justify-center">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-medium">Descendentes Totais</p>
                  <p className="mt-1 text-base font-bold text-purple-400 font-mono">{totalDescendants}</p>
                </div>
              </div>

              {/* 3. INTERACTIVE CANVAS */}
              <div className="flex-1 min-h-[450px] md:min-h-[550px] rounded-3xl bg-[#141026] p-6 shadow-soft border border-white/5 flex flex-col overflow-hidden">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-white/5 pb-4">
                  <div>
                    <h2 className="text-base font-semibold text-white">Painel Genealógico Dinâmico</h2>
                    <p className="text-xs text-slate-400">Clique e arraste livremente pela tela. Use a rolagem do mouse para dar zoom.</p>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-1.5 text-xs text-slate-400 border border-white/5 self-start sm:self-auto">
                    <span className="h-1.5 w-1.5 rounded-full bg-purple-500 animate-pulse" />
                    Espaço Infinito Isolado
                  </div>
                </div>

                {/* Área interna do Canvas */}
                <div className="flex-1 mt-4 overflow-hidden rounded-2xl bg-[#07050d] border border-white/5 relative w-full h-full">
                  <Tree
                    data={treeData}
                    orientation="vertical"
                    translate={{ x: window.innerWidth > 1024 ? 500 : 350, y: 60 }}
                    pathFunc="step"
                    separation={{ siblings: 1.5, nonSiblings: 2.3 }}
                    scaleExtent={{ min: 0.3, max: 1.5 }}
                    nodeSize={{ x: 280, y: 150 }}
                    pathClassFunc={() => 'custom-tree-link'}
                    renderCustomNodeElement={({ nodeDatum }) => {
                      const isMacho = (nodeDatum.attributes as any)?.Sexo?.toLowerCase() === 'macho';
                      const themeColor = isMacho ? '#3b82f6' : '#ec4899';
                      const badgeBg = isMacho ? 'rgba(59, 130, 246, 0.2)' : 'rgba(236, 72, 153, 0.2)';
                      const bgGradientId = `grad-${nodeDatum.name.replace(/\s+/g, '-')}`;

                      return (
                        <g className="custom-node-group">
                          <defs>
                            <linearGradient id={bgGradientId} x1="0" x2="0" y1="0" y2="1">
                              <stop offset="0%" stopColor="#221c40" />
                              <stop offset="100%" stopColor="#130f26" />
                            </linearGradient>
                            <filter id="cardShadow" x="-20%" y="-20%" width="140%" height="140%">
                              <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#000000" floodOpacity="0.6" />
                            </filter>
                          </defs>

                          {/* Card Principal */}
                          <rect
                            x={-125}
                            y={-45}
                            width={250}
                            height={90}
                            rx={14}
                            fill={`url(#${bgGradientId})`}
                            stroke={themeColor}
                            strokeWidth={2.5}
                            filter="url(#cardShadow)"
                          />

                          {/* Badge de Gênero */}
                          <rect
                            x={-125}
                            y={-45}
                            width={60}
                            height={18}
                            rx={5}
                            fill={badgeBg}
                          />
                          <text
                            x={-95}
                            y={-32}
                            textAnchor="middle"
                            className="force-white-text"
                            fontSize="9"
                            fontWeight="bold"
                            letterSpacing="0.05em"
                          >
                            {(nodeDatum.attributes as any)?.Sexo?.toUpperCase() || 'N/A'}
                          </text>

                          {/* Nome */}
                          <text
                            x="-110"
                            y="-10"
                            textAnchor="start"
                            className="force-white-text font-bold"
                            fontSize="16"
                            fontWeight="800"
                          >
                            {nodeDatum.name}
                          </text>

                          {/* Divisor */}
                          <line x1="-110" y1="4" x2="110" y2="4" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />

                          {/* Label ANILHA */}
                          <text 
                            x="-110" 
                            y="18" 
                            className="force-purple-text"
                            fontSize="9" 
                            fontWeight="700" 
                            letterSpacing="0.05em"
                          >
                            ANILHA
                          </text>
                          
                          {/* Valor da Anilha */}
                          <text 
                            x="-110" 
                            y="34" 
                            className="force-white-text"
                            fontSize="14" 
                            fontWeight="700" 
                            fontFamily="monospace"
                          >
                            {(nodeDatum.attributes as any)?.Anilha || '---'}
                          </text>
                        </g>
                      );
                    }}
                  />
                </div>
              </div>

            </div>
          ) : (
            <Toast message="Genealogia não encontrada." type="info" />
          )}
        </section>
      </main>

      {/* BLOCO DE ESTILOS COM ANULAÇÃO TOTAL DE INTERFERÊNCIA NATIVA */}
      <style>{`
        /* Remove o contorno preto/sombra e força preenchimento branco nos nossos textos customizados */
        .custom-node-group text,
        .force-white-text {
          fill: #ffffff !important;
          stroke: none !important;
          stroke-width: 0 !important;
          fill-opacity: 1 !important;
        }

        /* Remove o contorno e força a cor roxa na label descritiva */
        .force-purple-text {
          fill: #c4b5fd !important;
          stroke: none !important;
          stroke-width: 0 !important;
          fill-opacity: 1 !important;
        }

        /* Destrói qualquer classe interna injetada pela biblioteca D3 */
        .rd3t-label__title, 
        .rd3t-label__attributes,
        .rd3t-node text {
          fill: #ffffff !important;
          stroke: none !important;
          stroke-width: 0 !important;
        }
        
        .custom-tree-link {
          fill: none;
          stroke: rgba(139, 92, 246, 0.4) !important;
          stroke-width: 2px !important;
        }
        
        .rd3t-g {
          cursor: grab;
        }
        
        .rd3t-g:active {
          cursor: grabbing;
        }
      `}</style>
    </div>
  );
}

export default GenealogyPage;