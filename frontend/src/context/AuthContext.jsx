import { createContext, useContext, useState } from 'react';
import { api } from '../api/client';

const AuthContext = createContext(null);

function readStoredUser() {
  const token = localStorage.getItem('habitplant_token');
  const raw =
    localStorage.getItem('habitplant_user') ||
    localStorage.getItem('habitforge_user');
  if (!raw || !token) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function persistUser(user, token) {
  const serialized = JSON.stringify(user);
  localStorage.setItem('habitplant_user', serialized);
  localStorage.setItem('habitforge_user', serialized);
  if (token) {
    localStorage.setItem('habitplant_token', token);
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);

  const login = async (email, password) => {
    try {
      const { ok, data } = await api.login(email, password);
      if (ok && data) {
        const loggedInUser = data.user || data;
        const token = data.token || null;
        persistUser(loggedInUser, token);
        setUser(loggedInUser);
        return { success: true, data: loggedInUser };
      }
      return { success: false, error: data?.error || 'Invalid email or password.' };
    } catch {
      return { success: false, error: 'Cannot connect to HabitPlant server.' };
    }
  };

  const register = async (name, email, password) => {
    try {
      const { ok, data } = await api.register(name, email, password);
      if (ok && data) {
        return { success: true, data };
      }
      return { success: false, error: data?.error || 'Registration failed. Try a different email.' };
    } catch {
      return { success: false, error: 'Cannot connect to HabitPlant server.' };
    }
  };

  const updateUser = (updatedUser) => {
    persistUser(updatedUser);
    setUser(updatedUser);
  };

  const logout = () => {
    localStorage.removeItem('habitplant_token');
    localStorage.removeItem('habitplant_user');
    localStorage.removeItem('habitforge_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, updateUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
