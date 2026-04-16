import { useState } from 'react';
import AddProductForm from '../products/AddProductForm';
import ProductItem from '../products/ProductItem';

function formatDate(value) {
  return new Intl.DateTimeFormat('tr-TR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(value));
}

export default function ListCard({ list, onAddProduct, onToggleProduct, isLight }) {
  const [savingProduct, setSavingProduct] = useState(false);

  const handleAddProduct = async (name) => {
    setSavingProduct(true);
    try {
      await onAddProduct(list.id, name);
    } finally {
      setSavingProduct(false);
    }
  };

  const done = list?.completion?.done ?? 0;
  const total = list?.completion?.total ?? 0;
  const percent = list?.completion?.percent ?? 0;

  return (
    <article
      className={`rounded-2xl border p-5 shadow-xl backdrop-blur-md transition hover:-translate-y-1 ${
        isLight
          ? 'border-slate-300 bg-white hover:border-violet-400'
          : 'border-white/10 bg-white/5 hover:border-violet-300/50'
      }`}
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h3 className={`text-lg font-semibold ${isLight ? 'text-slate-800' : 'text-slate-100'}`}>{list.name}</h3>
          {list.description ? (
            <p className={`mt-1 text-sm ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>{list.description}</p>
          ) : null}
        </div>
        <span
          className={`rounded-full px-2 py-1 text-xs ${
            list.isCompleted
              ? 'bg-emerald-500/20 text-emerald-300'
              : isLight
                ? 'bg-amber-100 text-amber-700'
                : 'bg-amber-500/20 text-amber-200'
          }`}
        >
          {list.isCompleted
            ? `Tamamlandi - %${percent} (${done}/${total})`
            : `Devam ediyor - %${percent} (${done}/${total})`}
        </span>
      </div>

      <div className={`mb-3 text-xs ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
        <p>Olusturan: {list.createdBy?.name || list.createdBy?.email}</p>
        <p>Tarih: {formatDate(list.createdAt)}</p>
      </div>

      <div className="space-y-2">
        {list.products.length ? (
          list.products.map((product) => (
            <ProductItem
              key={product.id}
              product={product}
              onToggle={() => onToggleProduct(list.id, product.id)}
              isLight={isLight}
            />
          ))
        ) : (
          <div
            className={`rounded-xl border border-dashed px-3 py-4 text-center text-sm ${
              isLight ? 'border-slate-300 text-slate-500' : 'border-white/15 text-slate-400'
            }`}
          >
            Bu listede henuz urun yok.
          </div>
        )}
      </div>

      <AddProductForm onAdd={handleAddProduct} loading={savingProduct} isLight={isLight} />
    </article>
  );
}
