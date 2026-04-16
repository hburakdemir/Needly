import { useState } from 'react';

export default function AddProductForm({ onAdd, loading, isLight }) {
  const [name, setName] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const safeName = name.trim();
    if (!safeName) {
      return;
    }

    await onAdd(safeName);
    setName('');
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Urun ekle"
        className={`flex-1 rounded-xl border px-3 py-2 text-sm outline-none transition focus:border-violet-400 ${
          isLight
            ? 'border-slate-300 bg-white text-slate-800'
            : 'border-white/15 bg-slate-950 text-slate-100'
        }`}
      />
      <button
        type="submit"
        disabled={loading}
        className={`rounded-xl border px-3 py-2 text-sm transition disabled:cursor-not-allowed disabled:opacity-60 ${
          isLight
            ? 'border-slate-300 text-slate-700 hover:bg-slate-100'
            : 'border-white/20 text-slate-100 hover:bg-white/10'
        }`}
      >
        +
      </button>
    </form>
  );
}
