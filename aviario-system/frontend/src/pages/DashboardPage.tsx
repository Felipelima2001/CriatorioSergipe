import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchAves, fetchCounts, fetchLatest } from '../services/avesService';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import LoadingSpinner from '../components/LoadingSpinner';
import Toast from '../components/Toast';
import { Ave } from '../types';

function DashboardPage() {
  const [counts, setCounts] = useState({ total: 0, machos: 0, femeas: 0 });
  const [latest, setLatest] = useState<Ave[]>([]);
  const [aves, setAves] = useState<Ave[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        const [countsResponse, latestResponse, avesResponse] = await Promise.all([
          fetchCounts(),
          fetchLatest(),
          fetchAves(),
        ]);

        setCounts(countsResponse.data);
        setLatest(latestResponse.data);
        setAves(avesResponse.data);
      } catch (err) {
        setError('Não foi possível carregar os dados.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="flex min-h-screen overflow-hidden bg-[#0b0915]">
      <Sidebar />
      <main className="flex-1 p-6 lg:p-8 xl:p-10">
        <Navbar />
        <section className="mt-8 space-y-8">
          <div className="grid gap-6 md:grid-cols-[1.8fr_1fr]">
            <div className="rounded-3xl bg-[#19132a] p-8 shadow-soft border border-white/5">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Painel de controle</p>
              <h1 className="mt-4 text-4xl font-semibold text-white">Criatório Sergipe</h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
                Gerencie as aves, consulte informações de genealogia e acompanhe os dados do criatório em um único lugar.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl bg-[#151026] p-5 shadow-soft border border-white/10">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Total</p>
                  <p className="mt-4 text-4xl font-semibold text-white">{counts.total}</p>
                  <p className="mt-2 text-sm text-slate-400">Aves cadastradas</p>
                </div>
                <div className="rounded-3xl bg-[#151026] p-5 shadow-soft border border-white/10">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Machos</p>
                  <p className="mt-4 text-4xl font-semibold text-white">{counts.machos}</p>
                  <p className="mt-2 text-sm text-slate-400">Aves do sexo masculino</p>
                </div>
                <div className="rounded-3xl bg-[#151026] p-5 shadow-soft border border-white/10">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Fêmeas</p>
                  <p className="mt-4 text-4xl font-semibold text-white">{counts.femeas}</p>
                  <p className="mt-2 text-sm text-slate-400">Aves do sexo feminino</p>
                </div>
              </div>
            </div>
            <div className="rounded-3xl bg-[#141026] p-6 shadow-soft border border-white/5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Ações rápidas</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Navegação rápida</h2>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/aves')}
                  className="rounded-3xl bg-primary px-5 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-95"
                >
                  Cadastrar ave
                </button>
              </div>
              <div className="mt-6 grid gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/aves')}
                  className="w-full rounded-3xl border border-white/10 bg-[#1b1632] px-4 py-4 text-left text-sm text-white transition hover:bg-white/5"
                >
                  <span className="font-semibold">Lista completa de aves</span>
                  <p className="mt-1 text-slate-400">Abra a página de cadastro e edição.</p>
                </button>
                <button
                  type="button"
                  onClick={() => latest.length && navigate(`/genealogia/${latest[0].id}`)}
                  className="w-full rounded-3xl border border-white/10 bg-[#1b1632] px-4 py-4 text-left text-sm text-white transition hover:bg-white/5"
                >
                  <span className="font-semibold">Última genealogia</span>
                  <p className="mt-1 text-slate-400">Visualize a árvore genealógica da ave mais recente.</p>
                </button>
              </div>
            </div>
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : (
            <>
              {error && <Toast message={error} type="error" />}

              <div className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
                <div className="rounded-3xl bg-[#141026] p-6 shadow-soft border border-white/5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-semibold text-white">Genealogia rápida</h2>
                      <p className="mt-1 text-sm text-slate-400">Acesse as árvores dos últimos registros.</p>
                    </div>
                    <span className="rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-300">Últimas 3</span>
                  </div>
                  <div className="mt-6 space-y-4">
                    {latest.length === 0 ? (
                      <p className="text-slate-400">Nenhuma ave cadastrada ainda.</p>
                    ) : (
                      latest.slice(0, 3).map(ave => (
                        <div key={ave.id} className="rounded-3xl bg-[#18132b] p-5 shadow-soft border border-white/10">
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{ave.especie}</p>
                              <h3 className="mt-1 text-xl font-semibold text-white">{ave.nome}</h3>
                              <p className="mt-2 text-sm text-slate-300">Anilha: {ave.anilha}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => navigate(`/genealogia/${ave.id}`)}
                              className="rounded-3xl bg-primary px-4 py-2 text-sm font-semibold text-slate-950 transition hover:opacity-95"
                            >
                              Ver genealogia
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="rounded-3xl bg-[#141026] p-6 shadow-soft border border-white/5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-semibold text-white">Visão geral das aves</h2>
                      <p className="mt-1 text-sm text-slate-400">Lista rápida das aves mais recentes.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate('/aves')}
                      className="rounded-3xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10"
                    >
                      Ver tudo
                    </button>
                  </div>
                  <div className="mt-6 overflow-x-auto">
                    {aves.length === 0 ? (
                      <p className="text-slate-400">Nenhuma ave cadastrada ainda.</p>
                    ) : (
                      <table className="min-w-full divide-y divide-white/10 text-left text-sm text-slate-300">
                        <thead className="border-b border-white/10 text-slate-200">
                          <tr>
                            <th className="px-4 py-3">Nome</th>
                            <th className="px-4 py-3">Anilha</th>
                            <th className="px-4 py-3">Espécie</th>
                            <th className="px-4 py-3">Sexo</th>
                            <th className="px-4 py-3">Ação</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                          {aves.slice(0, 8).map(ave => (
                            <tr key={ave.id} className="hover:bg-white/5 transition">
                              <td className="px-4 py-3 text-white">{ave.nome}</td>
                              <td className="px-4 py-3">{ave.anilha}</td>
                              <td className="px-4 py-3">{ave.especie}</td>
                              <td className="px-4 py-3">{ave.sexo}</td>
                              <td className="px-4 py-3">
                                <button
                                  type="button"
                                  onClick={() => navigate(`/genealogia/${ave.id}`)}
                                  className="rounded-2xl bg-primary/90 px-3 py-2 text-xs font-semibold text-slate-950 transition hover:bg-primary"
                                >
                                  Ver
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default DashboardPage;
