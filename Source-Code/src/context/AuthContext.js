import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_STORAGE_KEY = '@scamora_users';
const SESSION_STORAGE_KEY = '@scamora_session';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function restoreSession() {
      try {
        const rawSession = await AsyncStorage.getItem(SESSION_STORAGE_KEY);
        if (rawSession && isMounted) {
          const parsed = JSON.parse(rawSession);
          if (parsed && parsed.id && parsed.email) {
            setUser(parsed);
          } else {
            await AsyncStorage.removeItem(SESSION_STORAGE_KEY);
          }
        }
      } catch (_err) {
        // Ignore corrupted session and start signed out
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    restoreSession();
    return () => {
      isMounted = false;
    };
  }, []);

  async function readUsers() {
    const raw = await AsyncStorage.getItem(USERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  }

  async function register({ name, email, password }) {
    try {
      const normalizedEmail = (email || '').trim().toLowerCase();
      const trimmedName = (name || '').trim();

      if (!trimmedName || !normalizedEmail || !password) {
        return {
          success: false,
          error: 'All registration fields are required.',
        };
      }

      const users = await readUsers();
      const duplicate = users.some(
        (u) => (u.email || '').toLowerCase() === normalizedEmail
      );

      if (duplicate) {
        return {
          success: false,
          error: 'An account with this email already exists.',
        };
      }

      const newUser = {
        id: String(Date.now()),
        name: trimmedName,
        email: normalizedEmail,
        password,
        createdAt: new Date().toISOString(),
      };

      await AsyncStorage.setItem(
        USERS_STORAGE_KEY,
        JSON.stringify([...users, newUser])
      );

      const sessionUser = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
      };
      await AsyncStorage.setItem(
        SESSION_STORAGE_KEY,
        JSON.stringify(sessionUser)
      );
      setUser(sessionUser);

      return { success: true, user: sessionUser };
    } catch (_err) {
      return {
        success: false,
        error: 'Unable to complete registration. Please try again.',
      };
    }
  }

  async function login({ email, password, rememberMe = false }) {
    try {
      const normalizedEmail = (email || '').trim().toLowerCase();
      const users = await readUsers();

      const existing = users.find(
        (u) => (u.email || '').toLowerCase() === normalizedEmail
      );

      if (!existing) {
        return {
          success: false,
          error: 'No account found with this email.',
        };
      }

      if (existing.password !== password) {
        return {
          success: false,
          error: 'Incorrect password. Please try again.',
        };
      }

      const sessionUser = {
        id: existing.id,
        name: existing.name,
        email: existing.email,
      };

      if (rememberMe) {
        await AsyncStorage.setItem(
          SESSION_STORAGE_KEY,
          JSON.stringify(sessionUser)
        );
      } else {
        await AsyncStorage.removeItem(SESSION_STORAGE_KEY);
      }

      setUser(sessionUser);
      return { success: true, user: sessionUser };
    } catch (_err) {
      return {
        success: false,
        error: 'Login failed due to a storage error. Please try again.',
      };
    }
  }

  async function updateProfile({ name, email }) {
    try {
      const trimmedName = (name || '').trim();
      const normalizedEmail = (email || '').trim().toLowerCase();

      if (!trimmedName || !normalizedEmail) {
        return {
          success: false,
          error: 'Name and email are required.',
        };
      }

      const users = await readUsers();
      const duplicate = users.some(
        (u) =>
          u.id !== user?.id &&
          (u.email || '').toLowerCase() === normalizedEmail
      );

      if (duplicate) {
        return {
          success: false,
          error: 'Another account already uses this email address.',
        };
      }

      const updatedUsers = users.map((u) =>
        u.id === user?.id
          ? { ...u, name: trimmedName, email: normalizedEmail }
          : u
      );
      await AsyncStorage.setItem(
        USERS_STORAGE_KEY,
        JSON.stringify(updatedUsers)
      );

      const nextSession = {
        ...user,
        name: trimmedName,
        email: normalizedEmail,
      };
      await AsyncStorage.setItem(
        SESSION_STORAGE_KEY,
        JSON.stringify(nextSession)
      );
      setUser(nextSession);

      return { success: true, user: nextSession };
    } catch (_err) {
      return {
        success: false,
        error: 'Unable to update profile. Please try again.',
      };
    }
  }

  async function logout() {
    try {
      await AsyncStorage.removeItem(SESSION_STORAGE_KEY);
    } finally {
      setUser(null);
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isLoading,
        register,
        login,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}

export default AuthContext;
