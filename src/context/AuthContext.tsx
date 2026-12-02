import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import {
  auth,
  BOOTSTRAP_ADMIN_EMAIL,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import type { UserProfile, UserRole } from '../types/cms';

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  role: UserRole;
  loading: boolean;
  isAdmin: boolean;
  isStaff: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  registerWithEmail: (email: string, password: string, displayName: string, company?: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

async function syncUserProfile(firebaseUser: User, extra?: { displayName?: string; company?: string }): Promise<UserProfile> {
  const ref = doc(db, 'users', firebaseUser.uid);
  const emailLower = (firebaseUser.email || '').toLowerCase();
  const isBootstrapAdmin =
    emailLower === BOOTSTRAP_ADMIN_EMAIL && firebaseUser.emailVerified === true;

  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const existing = snap.data() as UserProfile;
      // Ensure bootstrapped admin email always holds admin role
      if (isBootstrapAdmin && existing.role !== 'admin') {
        const updated: UserProfile = {
          ...existing,
          role: 'admin',
          updatedAt: new Date().toISOString(),
        };
        await setDoc(ref, updated);
        return updated;
      }
      return { ...existing, uid: firebaseUser.uid };
    }

    const now = new Date().toISOString();
    const newProfile: UserProfile = {
      uid: firebaseUser.uid,
      email: firebaseUser.email || '',
      displayName: extra?.displayName || firebaseUser.displayName || emailLower.split('@')[0] || 'User',
      company: extra?.company || '',
      phone: '',
      role: isBootstrapAdmin ? 'admin' : 'user',
      createdAt: now,
      updatedAt: now,
    };

    await setDoc(ref, newProfile);
    return newProfile;
  } catch (error) {
    // Graceful fallback if rules deny creation for unverified account while still surfacing structured error in console
    console.warn('User profile sync notice:', error);
    return {
      uid: firebaseUser.uid,
      email: firebaseUser.email || '',
      displayName: firebaseUser.displayName || 'User',
      role: isBootstrapAdmin ? 'admin' : 'user',
    };
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const loadProfile = async (firebaseUser: User | null) => {
    if (!firebaseUser) {
      setProfile(null);
      setLoading(false);
      return;
    }
    const synced = await syncUserProfile(firebaseUser);
    setProfile(synced);
    setLoading(false);
  };

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      void loadProfile(firebaseUser);
    });
    return () => unsub();
  }, []);

  const signInWithGoogle = async () => {
    const cred = await signInWithPopup(auth, googleProvider);
    const synced = await syncUserProfile(cred.user);
    setProfile(synced);
  };

  const signInWithEmail = async (email: string, password: string) => {
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
    const synced = await syncUserProfile(cred.user);
    setProfile(synced);
  };

  const registerWithEmail = async (
    email: string,
    password: string,
    displayName: string,
    company?: string
  ) => {
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
    if (displayName.trim()) {
      await updateProfile(cred.user, { displayName: displayName.trim() });
    }
    const synced = await syncUserProfile(cred.user, {
      displayName: displayName.trim(),
      company: company?.trim() || '',
    });
    setProfile(synced);
  };

  const resetPassword = async (email: string) => {
    await sendPasswordResetEmail(auth, email.trim());
  };

  const logout = async () => {
    await signOut(auth);
    setProfile(null);
  };

  const refreshProfile = async () => {
    if (!auth.currentUser) return;
    try {
      const snap = await getDoc(doc(db, 'users', auth.currentUser.uid));
      if (snap.exists()) {
        setProfile({ ...(snap.data() as UserProfile), uid: auth.currentUser.uid });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `users/${auth.currentUser.uid}`);
    }
  };

  const effectiveRole: UserRole =
    profile?.role ||
    (user && user.email?.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL && user.emailVerified
      ? 'admin'
      : 'user');

  const isAdmin = Boolean(user && effectiveRole === 'admin');
  const isStaff = Boolean(user && (effectiveRole === 'admin' || effectiveRole === 'editor'));

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        role: effectiveRole,
        loading,
        isAdmin,
        isStaff,
        signInWithGoogle,
        signInWithEmail,
        registerWithEmail,
        resetPassword,
        logout,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
