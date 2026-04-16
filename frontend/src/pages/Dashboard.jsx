import { useEffect, useMemo, useState } from 'react';
import CreateListModal from '../components/lists/CreateListModal';
import ListCard from '../components/lists/ListCard';
import Topbar from '../components/ui/Topbar';
import { useAuth } from '../context/AuthContext';
import { useLists } from '../context/ListContext';

function SkeletonCard() {
  return <div className="h-56 animate-pulse rounded-2xl border border-white/10 bg-white/5" />;
}

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const { lists, createList, addProduct, toggleProduct, isLoading, summary, fetchLists } = useLists();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCreatingList, setIsCreatingList] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [toastMessage, setToastMessage] = useState('');

  const isLight = theme === 'light';
  const themeClass = isLight ? 'bg-slate-100 text-slate-900' : 'bg-slate-950 text-slate-100';

  useEffect(() => {
    fetchLists();
  }, [fetchLists]);

  const sortedLists = useMemo(() => {
    return [...lists].sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt));
  }, [lists]);

  const showToast = (message) => {
    setToastMessage(message);
    window.setTimeout(() => setToastMessage(''), 1800);
  };

  const handleCreateList = async (payload) => {
    setIsCreatingList(true);
    try {
      await createList(payload, user);
      showToast('Liste olusturuldu');
    } finally {
      setIsCreatingList(false);
    }
  };

  const handleAddProduct = async (listId, name) => {
    await addProduct(listId, name);
    showToast('Urun eklendi');
  };

  const handleToggleProduct = async (listId, productId) => {
    await toggleProduct(listId, productId);
  };

  return (
    <div className={`min-h-screen transition-colors ${themeClass}`}>
      <Topbar
        user={user}
        onLogout={logout}
        theme={theme}
        onToggleTheme={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
      />

      <main className="mx-auto w-full max-w-6xl px-4 py-6">
        <section className="mb-4 grid gap-3 md:grid-cols-4">
          <div className={`rounded-2xl border p-4 backdrop-blur-md ${isLight ? 'border-slate-300 bg-white shadow-sm' : 'border-white/10 bg-white/5'}`}>
            <p className={`text-xs ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Toplam Liste</p>
            <p className="mt-1 text-2xl font-semibold">{summary.totalLists}</p>
          </div>
          <div className={`rounded-2xl border p-4 backdrop-blur-md ${isLight ? 'border-slate-300 bg-white shadow-sm' : 'border-white/10 bg-white/5'}`}>
            <p className={`text-xs ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Tamamlanan</p>
            <p className="mt-1 text-2xl font-semibold">{summary.completedLists}</p>
          </div>
          <div className={`rounded-2xl border p-4 backdrop-blur-md ${isLight ? 'border-slate-300 bg-white shadow-sm' : 'border-white/10 bg-white/5'}`}>
            <p className={`text-xs ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Toplam Ürün</p>
            <p className="mt-1 text-2xl font-semibold">{summary.totalProducts}</p>
          </div>
          <div className={`rounded-2xl border p-4 backdrop-blur-md ${isLight ? 'border-slate-300 bg-white shadow-sm' : 'border-white/10 bg-white/5'}`}>
            <p className={`text-xs ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>İşaretlenen Ürün</p>
            <p className="mt-1 text-2xl font-semibold">{summary.completedProducts}</p>
          </div>
        </section>

        <div className="mb-5 flex justify-end">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="rounded-xl bg-violet-500 px-4 py-2 font-medium text-white transition hover:scale-[1.02] hover:bg-violet-400"
          >
            + Yeni Liste Olustur
          </button>
        </div>

        {isLoading ? (
          <section className="grid gap-4 md:grid-cols-2">
            <SkeletonCard />
            <SkeletonCard />
          </section>
        ) : sortedLists.length ? (
          <section className="grid gap-4 md:grid-cols-2">
            {sortedLists.map((list) => (
              <ListCard
                key={list.id}
                list={list}
                onAddProduct={handleAddProduct}
                onToggleProduct={handleToggleProduct}
                isLight={isLight}
              />
            ))}
          </section>
        ) : (
          <section
            className={`rounded-2xl border border-dashed p-10 text-center ${
              isLight ? 'border-slate-300 bg-white' : 'border-white/15 bg-white/5'
            }`}
          >
            <h2 className="text-xl font-semibold">Henuz liste yok</h2>
            <p className={`mt-2 text-sm ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
              Ilk listeyi olusturup urun eklemeye hemen baslayabilirsin.
            </p>
          </section>
        )}
      </main>

      <CreateListModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateList}
        loading={isCreatingList}
      />

      {toastMessage ? (
        <div className="fixed bottom-5 right-5 rounded-xl bg-emerald-500 px-4 py-2 text-sm text-white shadow-xl">
          {toastMessage}
        </div>
      ) : null}
    </div>
  );
}
