import { useState } from 'react';
import Modal from '../ui/Modal';

export default function CreateListModal({ open, onClose, onSubmit, loading }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    try {
      await onSubmit({ name, description });
      setName('');
      setDescription('');
      onClose();
    } catch (requestError) {
      setError(requestError.message || 'Liste olusturulamadi.');
    }
  };

  return (
    <Modal title="Yeni Liste Olustur" open={open} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {error ? (
          <p className="rounded-lg border border-red-300/25 bg-red-500/10 px-3 py-2 text-sm text-red-200">
            {error}
          </p>
        ) : null}

        <label className="block">
          <span className="mb-1 block text-sm text-slate-300">Liste adi</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Market alisverisi"
            className="w-full rounded-xl border border-white/15 bg-slate-950 px-3 py-2 text-slate-100 outline-none transition focus:border-violet-400"
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-sm text-slate-300">Aciklama (opsiyonel)</span>
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Liste ile ilgili not..."
            className="min-h-24 w-full rounded-xl border border-white/15 bg-slate-950 px-3 py-2 text-slate-100 outline-none transition focus:border-violet-400"
          />
        </label>

        <button
          disabled={loading}
          type="submit"
          className="w-full rounded-xl bg-violet-500 px-4 py-2 font-medium text-white transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? 'Olusturuluyor...' : 'Listeyi Olustur'}
        </button>
      </form>
    </Modal>
  );
}
