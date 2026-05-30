import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="min-h-screen bg-surface p-8 text-white">
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-white/10 bg-[#1a1526] p-12 text-center shadow-soft">
        <p className="text-7xl font-bold text-primary">404</p>
        <h1 className="mt-6 text-3xl font-semibold">Página não encontrada</h1>
        <p className="mt-3 text-slate-400">A rota que você tentou acessar não existe ou foi removida.</p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-3xl bg-gradient-to-r from-primary to-[#a78bfa] px-6 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90"
        >
          Voltar ao dashboard
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
