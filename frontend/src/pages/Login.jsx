import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, defaultCredentials } = useAuth();
  const [email, setEmail] = useState(defaultCredentials.email);
  const [password, setPassword] = useState(defaultCredentials.password);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError('');

    try {
      setLoading(true);
      await login({ email, password });
      navigate('/', { replace: true });
    } catch (requestError) {
      setError(requestError.message || 'Giris basarisiz.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-md">
        <h1 className="text-2xl font-semibold text-white">Ihtiyac Listesi Giris</h1>
        <p className="mt-2 text-sm text-slate-300">
          Ornek hesap: {defaultCredentials.email} / {defaultCredentials.password}
        </p>

        <form onSubmit={submit} className="mt-6 space-y-4">
          {error ? (
            <div className="rounded-xl border border-red-300/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">
              {error}
            </div>
          ) : null}

          <label className="block">
            <span className="mb-1 block text-sm text-slate-200">E-posta</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-xl border border-white/15 bg-slate-900/80 px-3 py-2 text-slate-100 outline-none transition focus:border-violet-400"
              placeholder="ornek@mail.com"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-slate-200">Sifre</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-xl border border-white/15 bg-slate-900/80 px-3 py-2 text-slate-100 outline-none transition focus:border-violet-400"
              placeholder="******"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-violet-500 px-4 py-2 font-medium text-white transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? 'Giris yapiliyor...' : 'Giris Yap'}
          </button>
        </form>
      </div>
    </div>
  );
}
