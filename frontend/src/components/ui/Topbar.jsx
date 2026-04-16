export default function Topbar({ user, onLogout, theme, onToggleTheme }) {
  const isLight = theme === 'light';

  return (
    <header
      className={`border-b backdrop-blur ${
        isLight ? 'border-slate-300 bg-white/90' : 'border-white/10 bg-slate-900/60'
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
        <div>
          <h1 className={`text-lg font-semibold ${isLight ? 'text-slate-800' : 'text-slate-100'}`}>
            İhtiyaç Listesi
          </h1>
          <p className={`text-sm ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>{user?.name || user?.email}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className={`rounded-xl border px-3 py-2 text-sm transition ${
              isLight
                ? 'border-slate-300 text-slate-700 hover:bg-slate-100'
                : 'border-white/15 text-slate-100 hover:bg-white/10'
            }`}
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="rounded-xl bg-rose-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-rose-400"
          >
            Cikis
          </button>
        </div>
      </div>
    </header>
  );
}
