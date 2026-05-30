import { NavLink } from 'react-router-dom';

const links = [
  { label: 'Dashboard', to: '/' },
  { label: 'Cadastro de Aves', to: '/aves' },
];

function Sidebar() {
  return (
    <aside className="w-72 h-screen bg-[#110b1c] border-r border-white/5 px-6 py-8 flex flex-col justify-between">
      
      {/* Container do Topo (Logo + Menu de Links) */}
      <div className="flex-1">
        {/* Header / Logo */}
        <div className="mb-10">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-primary to-[#a78bfa] text-lg font-bold text-slate-950">
            C
          </div>
          <div className="mt-4">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Criatório</p>
            <h1 className="text-2xl font-semibold text-white">Sergipe</h1>
          </div>
        </div>

        {/* Links de Navegação */}
        <nav className="space-y-3">
          {links.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `block rounded-3xl border border-white/5 px-5 py-3 text-sm font-medium transition ${
                  isActive 
                    ? 'bg-[#1f1733] text-white shadow-soft' 
                    : 'text-slate-300 hover:border-primary/40 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Container de Rodapé (Sempre empurrado para a base da tela) */}
      <div className="mt-auto pt-6 rounded-3xl border border-white/5 bg-[#160f26] p-5 text-sm text-slate-300 shadow-soft">
        <p className="text-slate-400 text-center font-medium tracking-wide">
          Criado por LYUPXdev
        </p>
      </div>
      
    </aside>
  );
}

export default Sidebar;