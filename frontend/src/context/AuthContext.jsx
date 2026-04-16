import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react';
import { loginRequest } from '../api/auth';
import { readStorage, removeStorage, writeStorage } from '../utils/storage';

const SESSION_KEY = 'needs-app-auth-session';
const BOOT_DELAY = 320;
const defaultCredentials = {
  email: 'burak@needsapp.com',
  password: '123456'
};

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => readStorage(SESSION_KEY, null));
  const [isBooting, setIsBooting] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsBooting(false);
    }, BOOT_DELAY);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (session) {
      writeStorage(SESSION_KEY, session);
      return;
    }

    removeStorage(SESSION_KEY);
  }, [session]);

  const login = useCallback(async ({ email, password }) => {
    const response = await loginRequest({
      email: email.trim().toLowerCase(),
      password: password.trim()
    });
    const nextSession = response.data;
    setSession(nextSession);
    return nextSession;
  }, []);

  const logout = useCallback(() => {
    setSession(null);
  }, []);

  const value = useMemo(
    () => ({
      user: session?.user || null,
      token: session?.token || null,
      isAuthenticated: Boolean(session?.token),
      isBooting,
      login,
      logout,
      defaultCredentials
    }),
    [isBooting, login, logout, session]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider.');
  }

  return context;
}
