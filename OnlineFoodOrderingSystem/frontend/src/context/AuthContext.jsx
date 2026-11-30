/**
 * AuthContext — Foodie Corner
 * - Stores the logged-in user in React state & localStorage
 * - On mount: refreshes user profile from the DB (picks up role changes)
 * - Silently rotates token via /api/auth/refresh (7-day window)
 * - Provides: user, login, logout, refreshUser, loading
 */
import { createContext, useContext, useState, useEffect, useCallback } from "react";
import axios from "axios";

const AuthContext = createContext();

const BASE_URL = "http://localhost:5000/api";

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);

  // ── Mount: restore saved session then re-validate with DB ──
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedUser  = localStorage.getItem("user");

    if (savedToken && savedUser) {
      // Optimistically restore from localStorage so the UI shows immediately
      try {
        setUser(JSON.parse(savedUser));
      } catch (_) { /* corrupted */ }

      // Then validate & refresh from DB in background
      refreshFromServer(savedToken).finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  // ── Refresh user + token from the server ──────────────────
  async function refreshFromServer(token) {
    try {
      const res = await axios.post(
        `${BASE_URL}/auth/refresh`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const { token: newToken, user: freshUser } = res.data;
      localStorage.setItem("token", newToken);
      localStorage.setItem("user", JSON.stringify(freshUser));
      setUser(freshUser);
    } catch (err) {
      // 401 → token is invalid or expired → force logout
      if (err.response?.status === 401) {
        _clearSession();
      }
      // Network error → keep existing localStorage session (offline-friendly)
    }
  }

  // ── refreshUser: callable from any component ─────────────
  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem("token");
    if (token) await refreshFromServer(token);
  }, []);

  // ── Login ─────────────────────────────────────────────────
  function login(token, userData) {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  }

  // ── Logout ────────────────────────────────────────────────
  function logout() {
    _clearSession();
  }

  function _clearSession() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, refreshUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
