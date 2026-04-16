import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import NeedForm from '../components/NeedForm';
import NeedList from '../components/NeedList';
import {
  getNeedsRequest,
  createNeedRequest,
  approveNeedRequest,
  rejectNeedRequest
} from '../api/needs';

export default function NeedsPage({ user, onLogout }) {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  const fetchNeeds = async () => {
    try {
      setError('');
      const params = status ? { status } : {};
      const res = await getNeedsRequest(params);
      setItems(res.data.data);
    } catch (err) {
      setError(err?.response?.data?.message || 'Kayıtlar alınamadı.');
    }
  };

  useEffect(() => {
    fetchNeeds();
  }, [status]);

  const handleCreate = async (payload) => {
    await createNeedRequest(payload);
    await fetchNeeds();
  };

  const handleApprove = async (id) => {
    await approveNeedRequest(id);
    await fetchNeeds();
  };

  const handleReject = async (id) => {
    await rejectNeedRequest(id);
    await fetchNeeds();
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar user={user} onLogout={onLogout} />

      <main className="max-w-5xl mx-auto p-6 space-y-6">
        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded-xl">
            {error}
          </div>
        )}

        <NeedForm onCreate={handleCreate} />

        <div className="flex gap-2 flex-wrap">
          <button onClick={() => setStatus('')} className="px-3 py-2 bg-white rounded-lg shadow">
            Tümü
          </button>
          <button onClick={() => setStatus('PENDING')} className="px-3 py-2 bg-white rounded-lg shadow">
            Bekliyor
          </button>
          <button onClick={() => setStatus('APPROVED')} className="px-3 py-2 bg-white rounded-lg shadow">
            Onaylandı
          </button>
          <button onClick={() => setStatus('REJECTED')} className="px-3 py-2 bg-white rounded-lg shadow">
            Reddedildi
          </button>
        </div>

        <NeedList
          items={items}
          user={user}
          onApprove={handleApprove}
          onReject={handleReject}
        />
      </main>
    </div>
  );
}
