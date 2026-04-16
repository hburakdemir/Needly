export default function Navbar({ user, onLogout }) {
  return (
    <header className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
      <h1 className="text-lg font-bold">İhtiyaç Yönetimi</h1>

      <div className="flex items-center gap-4">
        <span className="text-sm">
          {user?.name || user?.email} ({user?.role})
        </span>
        <button
          onClick={onLogout}
          className="bg-red-500 hover:bg-red-600 px-3 py-2 rounded-lg"
        >
          Çıkış Yap
        </button>
      </div>
    </header>
  );
}
