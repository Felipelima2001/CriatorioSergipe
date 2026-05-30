import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Navbar() {
  const { userName, signOut } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    signOut();
    navigate('/login');
  };

  return (
    <header className="flex items-center justify-between gap-3 rounded-3xl border border-white/5 bg-[#141026] px-6 py-4 shadow-soft">
      <div>
        <p className="text-sm text-slate-400">Bem-vindo ao</p>
        <h2 className="text-xl font-semibold text-white">Criatório Sergipe</h2>
      </div>
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-[#171427] px-4 py-2 text-sm text-slate-300">{userName ?? 'Usuário'}</div>
        <button
          onClick={handleLogout}
          className="rounded-2xl bg-gradient-to-r from-primary to-[#a78bfa] px-4 py-2 text-sm font-semibold text-slate-950 transition hover:opacity-90"
        >
          Sair
        </button>
      </div>
    </header>
  );
}

export default Navbar;
