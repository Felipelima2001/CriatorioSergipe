import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchAves, createAve, updateAve, deleteAve } from '../services/avesService';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import LoadingSpinner from '../components/LoadingSpinner';
import Toast from '../components/Toast';
import { Ave } from '../types';
import jsPDF from 'jspdf';
import QRCode from 'qrcode';
const pageSize = 6;

function AvesPage() {
  const [aves, setAves] = useState<Ave[]>([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [form, setForm] = useState<Partial<Ave>>({ sexo: 'Macho', dataNascimento: new Date().toISOString().substring(0, 10) });
  const [editId, setEditId] = useState<number | null>(null);

  useEffect(() => {
    loadAves();
  }, []);

  const loadAves = async () => {
    setLoading(true);
    try {
      const response = await fetchAves(search);
      setAves(response.data);
    } catch (err) {
      setError('Falha ao carregar aves.');
    } finally {
      setLoading(false);
    }
  };

  const filteredAves = useMemo(() => {
    const filtered = aves.filter(ave =>
      ave.nome.toLowerCase().includes(search.toLowerCase()) ||
      ave.anilha.toLowerCase().includes(search.toLowerCase()) ||
      ave.especie.toLowerCase().includes(search.toLowerCase())
    );
    return filtered;
  }, [aves, search]);

  const pagedAves = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredAves.slice(start, start + pageSize);
  }, [filteredAves, page]);

  const totalPages = Math.max(1, Math.ceil(filteredAves.length / pageSize));

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!form.anilha || !form.nome || !form.especie || !form.sexo) {
      setError('Preencha todos os campos obrigatórios.');
      return;
    }

    try {
      if (editId) {
        await updateAve(editId, form);
        setSuccess('Ave atualizada com sucesso.');
      } else {
        await createAve(form);
        setSuccess('Ave cadastrada com sucesso.');
      }
      setForm({ sexo: 'Macho', dataNascimento: new Date().toISOString().substring(0, 10) });
      setEditId(null);
      loadAves();
    } catch {
      setError('Erro ao salvar ave.');
    }
  };

  const fatherOptions = aves.filter(ave => ave.sexo.toLowerCase() === 'macho');
  const motherOptions = aves.filter(ave => ave.sexo.toLowerCase() === 'fêmea' || ave.sexo.toLowerCase() === 'femea');

  const handleEdit = (ave: Ave) => {
    setForm({
      anilha: ave.anilha,
      nome: ave.nome,
      especie: ave.especie,
      sexo: ave.sexo,
      dataNascimento: ave.dataNascimento.substring(0, 10),
      paiId: ave.paiId,
      maeId: ave.maeId,
      observacoes: ave.observacoes,
    });
    setEditId(ave.id);
  };

  const navigate = useNavigate();

  const handleDelete = async (id: number) => {
    if (!window.confirm('Deseja realmente excluir esta ave?')) return;
    try {
      await deleteAve(id);
      setSuccess('Ave excluída com sucesso.');
      loadAves();
    } catch {
      setError('Erro ao excluir ave.');
    }
  };

  const handlePdf = async (ave: Ave) => {
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const qr = await QRCode.toDataURL(`${ave.anilha}-${ave.nome}`);

    doc.setFillColor('#1a1526');
    doc.rect(0, 0, 595, 842, 'F');
    doc.setFontSize(24);
    doc.setTextColor('#a78bfa');
    doc.text('Criatório Sergipe', 40, 70);
    doc.setFontSize(16);
    doc.setTextColor('#ffffff');
    doc.text('Ficha de ave', 40, 110);

    doc.setFontSize(12);
    doc.text(`Nome: ${ave.nome}`, 40, 160);
    doc.text(`Anilha: ${ave.anilha}`, 40, 190);
    doc.text(`Espécie: ${ave.especie}`, 40, 220);
    doc.text(`Sexo: ${ave.sexo}`, 40, 250);
    doc.text(`Data de nascimento: ${new Date(ave.dataNascimento).toLocaleDateString('pt-BR')}`, 40, 280);
    doc.text(`Pai: ${ave.paiId ?? 'Não informado'}`, 40, 310);
    doc.text(`Mãe: ${ave.maeId ?? 'Não informado'}`, 40, 340);
    doc.text('Observações:', 40, 380);
    doc.text(ave.observacoes || 'Nenhuma observação registrada.', 40, 410, { maxWidth: 500 });

    doc.addImage(qr, 'PNG', 390, 150, 150, 150);
    doc.save(`Ficha_${ave.nome}_${ave.anilha}.pdf`);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="flex min-h-screen overflow-hidden">
      <Sidebar />
      <main className="flex-1 p-8 xl:p-10">
        <Navbar />
        <div className="mt-8 grid gap-8">
          <div className="rounded-3xl border border-white/5 bg-[#141026] p-6 shadow-soft text-white">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">Cadastro de aves</h2>
                <p className="mt-1 text-sm text-slate-200">Adicione, edite e imprima informações de cada ave.</p>
              </div>
            </div>
            <form onSubmit={handleSave} className="mt-6 grid gap-6 xl:grid-cols-[1.35fr_0.9fr]">
              <div className="grid gap-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2 rounded-3xl bg-[#0f0c18] p-5 border border-white/10">
                    <label className="block text-sm font-semibold text-slate-200">Anilha</label>
                    <input
                      value={form.anilha ?? ''}
                      onChange={e => setForm(prev => ({ ...prev, anilha: e.target.value }))}
                      placeholder="Número da anilha"
                      className="w-full rounded-3xl border border-white/10 bg-[#1b1830] px-4 py-3 text-white focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div className="space-y-2 rounded-3xl bg-[#0f0c18] p-5 border border-white/10">
                    <label className="block text-sm font-semibold text-slate-200">Nome</label>
                    <input
                      value={form.nome ?? ''}
                      onChange={e => setForm(prev => ({ ...prev, nome: e.target.value }))}
                      placeholder="Nome da ave"
                      className="w-full rounded-3xl border border-white/10 bg-[#1b1830] px-4 py-3 text-white focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2 rounded-3xl bg-[#0f0c18] p-5 border border-white/10">
                    <label className="block text-sm font-semibold text-slate-200">Espécie</label>
                    <input
                      value={form.especie ?? ''}
                      onChange={e => setForm(prev => ({ ...prev, especie: e.target.value }))}
                      placeholder="Espécie"
                      className="w-full rounded-3xl border border-white/10 bg-[#1b1830] px-4 py-3 text-white focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div className="space-y-2 rounded-3xl bg-[#0f0c18] p-5 border border-white/10">
                    <label className="block text-sm font-semibold text-slate-200">Sexo</label>
                    <select
                      value={form.sexo ?? 'Macho'}
                      onChange={e => setForm(prev => ({ ...prev, sexo: e.target.value }))}
                      className="w-full rounded-3xl border border-white/10 bg-[#1b1830] px-4 py-3 text-white focus:border-primary focus:outline-none"
                    >
                      <option value="Macho">Macho</option>
                      <option value="Fêmea">Fêmea</option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2 rounded-3xl bg-[#0f0c18] p-5 border border-white/10">
                    <label className="block text-sm font-semibold text-slate-200">Data de nascimento</label>
                    <input
                      value={form.dataNascimento ?? ''}
                      onChange={e => setForm(prev => ({ ...prev, dataNascimento: e.target.value }))}
                      type="date"
                      className="w-full rounded-3xl border border-white/10 bg-[#1b1830] px-4 py-3 text-white focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div className="space-y-2 rounded-3xl bg-[#0f0c18] p-5 border border-white/10">
                    <label className="block text-sm font-semibold text-slate-200">Pai</label>
                    <select
                      value={form.paiId ?? ''}
                      onChange={e => setForm(prev => ({ ...prev, paiId: e.target.value ? Number(e.target.value) : undefined }))}
                      className="w-full rounded-3xl border border-white/10 bg-[#1b1830] px-4 py-3 text-white focus:border-primary focus:outline-none"
                    >
                      <option value="">Selecione o pai</option>
                      {fatherOptions
                        .filter(ave => ave.id !== editId)
                        .map(ave => (
                          <option key={ave.id} value={ave.id}>
                            {ave.nome} — {ave.anilha}
                          </option>
                        ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-4">
                  <div className="space-y-2 rounded-3xl bg-[#0f0c18] p-5 border border-white/10">
                    <label className="block text-sm font-semibold text-slate-200">Mãe</label>
                    <select
                      value={form.maeId ?? ''}
                      onChange={e => setForm(prev => ({ ...prev, maeId: e.target.value ? Number(e.target.value) : undefined }))}
                      className="w-full rounded-3xl border border-white/10 bg-[#1b1830] px-4 py-3 text-white focus:border-primary focus:outline-none"
                    >
                      <option value="">Selecione a mãe</option>
                      {motherOptions
                        .filter(ave => ave.id !== editId)
                        .map(ave => (
                          <option key={ave.id} value={ave.id}>
                            {ave.nome} — {ave.anilha}
                          </option>
                        ))}
                    </select>
                  </div>

                  <div className="space-y-2 rounded-3xl bg-[#0f0c18] p-5 border border-white/10">
                    <label className="block text-sm font-semibold text-slate-200">Observações</label>
                    <textarea
                      value={form.observacoes ?? ''}
                      onChange={e => setForm(prev => ({ ...prev, observacoes: e.target.value }))}
                      placeholder="Observações adicionais"
                      className="min-h-[150px] w-full rounded-3xl border border-white/10 bg-[#1b1830] px-4 py-3 text-white focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <aside className="rounded-3xl bg-[#0f0c18] p-6 shadow-soft border border-white/10">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Resumo</p>
                    <h3 className="mt-2 text-xl font-semibold text-white">Dados da ave</h3>
                  </div>
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-primary">
                    {editId ? 'Edição' : 'Novo' }
                  </span>
                </div>

                <div className="mt-6 space-y-4 text-sm text-slate-300">
                  <div className="rounded-3xl bg-[#141026] p-4">
                    <p className="text-slate-500">Nome</p>
                    <p className="mt-2 text-white">{form.nome || '—'}</p>
                  </div>
                  <div className="rounded-3xl bg-[#141026] p-4">
                    <p className="text-slate-500">Anilha</p>
                    <p className="mt-2 text-white">{form.anilha || '—'}</p>
                  </div>
                  <div className="rounded-3xl bg-[#141026] p-4">
                    <p className="text-slate-500">Parentes</p>
                    <p className="mt-2 text-white">{form.paiId ? fatherOptions.find(item => item.id === form.paiId)?.nome : 'Pai não selecionado'}</p>
                    <p className="mt-1 text-white">{form.maeId ? motherOptions.find(item => item.id === form.maeId)?.nome : 'Mãe não selecionada'}</p>
                  </div>
                </div>

                <div className="mt-8 space-y-3">
                  {error && <Toast message={error} type="error" />}
                  {success && <Toast message={success} type="success" />}
                  <button
                    type="submit"
                    className="w-full rounded-3xl bg-gradient-to-r from-primary to-[#a78bfa] px-6 py-4 text-sm font-semibold text-slate-950 transition hover:opacity-95"
                  >
                    {editId ? 'Salvar alterações' : 'Cadastrar ave'}
                  </button>
                  {editId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditId(null);
                        setForm({ sexo: 'Macho', dataNascimento: new Date().toISOString().substring(0, 10) });
                        setError('');
                        setSuccess('');
                      }}
                      className="w-full rounded-3xl border border-white/10 px-6 py-4 text-sm font-semibold text-slate-200 transition hover:bg-white/5"
                    >
                      Cancelar edição
                    </button>
                  )}
                </div>
              </aside>
            </form>
          </div>

          <div className="rounded-3xl border border-white/5 bg-[#141026] p-6 shadow-soft text-white">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">Lista de aves</h2>
                <p className="mt-1 text-sm text-slate-200">Busque, filtre, edite ou gere o PDF de cada ave.</p>
              </div>
              <input
                value={search}
                onChange={e => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Buscar por nome, anilha ou espécie"
                className="w-full max-w-sm rounded-3xl border border-white/10 bg-[#0f0c18] px-4 py-3 text-white"
              />
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="min-w-full divide-y divide-white/5 text-left text-sm text-slate-100">
                <thead className="border-b border-white/10 text-slate-200">
                  <tr>
                    <th className="px-4 py-3">Anilha</th>
                    <th className="px-4 py-3">Nome</th>
                    <th className="px-4 py-3">Espécie</th>
                    <th className="px-4 py-3">Sexo</th>
                    <th className="px-4 py-3">Nascimento</th>
                    <th className="px-4 py-3">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {pagedAves.map(ave => (
                    <tr key={ave.id} className="hover:bg-white/5 transition">
                      <td className="px-4 py-4 text-white">{ave.anilha}</td>
                      <td className="px-4 py-4">{ave.nome}</td>
                      <td className="px-4 py-4">{ave.especie}</td>
                      <td className="px-4 py-4">{ave.sexo}</td>
                      <td className="px-4 py-4">{new Date(ave.dataNascimento).toLocaleDateString('pt-BR')}</td>
                      <td className="px-4 py-4 space-x-2">
                        <button
                          onClick={() => handleEdit(ave)}
                          className="rounded-2xl bg-primary/15 px-3 py-2 text-xs text-white transition hover:bg-primary/25"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => handleDelete(ave.id)}
                          className="rounded-2xl bg-rose-500/10 px-3 py-2 text-xs text-rose-200 transition hover:bg-rose-500/20"
                        >
                          Excluir
                        </button>
                        <button
                          onClick={() => navigate(`/genealogia/${ave.id}`)}
                          className="rounded-2xl bg-primary/15 px-3 py-2 text-xs text-white transition hover:bg-primary/25"
                        >
                          Genealogia
                        </button>
                        <button
                          onClick={() => handlePdf(ave)}
                          className="rounded-2xl bg-slate-700 px-3 py-2 text-xs text-white transition hover:bg-slate-600"
                        >
                          Imprimir
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-sm text-slate-300">
              <p>{filteredAves.length} aves encontradas</p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage(prev => Math.max(prev - 1, 1))}
                  disabled={page === 1}
                  className="rounded-2xl border border-white/10 px-4 py-2 transition disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Anterior
                </button>
                <span>
                  Página {page} de {totalPages}
                </span>
                <button
                  onClick={() => setPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={page === totalPages}
                  className="rounded-2xl border border-white/10 px-4 py-2 transition disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Próxima
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default AvesPage;
