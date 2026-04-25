import React, { createContext, useContext, useState, useEffect } from 'react';
import { loginWithGoogle, logout, auth } from '../config/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { api } from '../services/api';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        const t = await firebaseUser.getIdToken();
        setToken(t);
      } else {
        setUser(null);
        setToken(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      const { user: u, token: t } = await loginWithGoogle();
      setUser(u);
      setToken(t);
      return true;
    } catch (error) {
      console.error("Login failed:", error);
      return false;
    }
  };

  const handleLogout = async () => {
    try {
      await api.logout(); // Ping backend logout endpoint explicitly requested by user
    } catch (e) {
      console.warn("Backend logout ping failed, continuing local signout.");
    }
    await logout();
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login: handleLogin, logout: handleLogout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
