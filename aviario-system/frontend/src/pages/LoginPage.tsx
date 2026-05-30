import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function LoginPage() {
  const { signIn } = useContext(AuthContext);
  const [email, setEmail] = useState('admin@sergipe.local');
  const [password, setPassword] = useState('Criatorio123!');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signIn(email, password);
      navigate('/');
    } catch (err) {
      setError('Falha ao entrar. Verifique seu usuário e senha.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-[#1a1526] border border-white/5 shadow-soft rounded-3xl p-10">
        <div className="text-center mb-8">
          <div className="mx-auto h-14 w-14 rounded-3xl bg-gradient-to-br from-primary to-[#d8b4fe] flex items-center justify-center text-2xl font-bold">
            C
          </div>
          <h1 className="mt-6 text-3xl font-semibold text-white">Criatório Sergipe</h1>
          <p className="mt-2 text-sm text-slate-400">Painel administrativo de gerenciamento de aves.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-sm text-slate-300">E-mail</label>
            <input
              value={email}
              onChange={e => setEmail(e.target.value)}
              type="email"
              className="mt-2 w-full rounded-2xl border border-white/10 bg-[#0f0c18] px-4 py-3 text-white placeholder:text-slate-500 focus:border-primary focus:ring-2 focus:ring-primary/20"
              placeholder="admin@sergipe.local"
              required
            />
          </div>

          <div>
            <label className="text-sm text-slate-300">Senha</label>
            <input
              value={password}
              onChange={e => setPassword(e.target.value)}
              type="password"
              className="mt-2 w-full rounded-2xl border border-white/10 bg-[#0f0c18] px-4 py-3 text-white placeholder:text-slate-500 focus:border-primary focus:ring-2 focus:ring-primary/20"
              placeholder="********"
              required
            />
          </div>

          {error && <div className="text-sm text-rose-400">{error}</div>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-gradient-to-r from-primary to-[#a78bfa] px-5 py-3 text-white font-semibold transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? 'Entrando...' : 'Entrar no Criatório'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
