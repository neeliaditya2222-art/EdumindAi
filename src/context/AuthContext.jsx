import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const DEFAULT_STUDENT = {
  id: 'demo-alex-123',
  firebase_uid: 'demo-alex-123',
  name: 'Alex',
  email: 'alex@edumind.demo',
  role: 'student'
};

const STORAGE_KEY = 'edumind_demo_user';
const ROLE_STORAGE_KEY = 'edumind_user_roles';

const getSavedRole = (uid) => {
  try {
    const roles = JSON.parse(localStorage.getItem(ROLE_STORAGE_KEY) || '{}');
    return roles[uid] || 'student';
  } catch {
    return 'student';
  }
};

const saveRole = (uid, role) => {
  try {
    const roles = JSON.parse(localStorage.getItem(ROLE_STORAGE_KEY) || '{}');
    roles[uid] = role;
    localStorage.setItem(ROLE_STORAGE_KEY, JSON.stringify(roles));
  } catch {
    // ignore
  }
};

export const AuthProvider = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState(null);
  const [user, setUser] = useState(null);
  const [idToken, setIdToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        try {
          const token = await fbUser.getIdToken();
          const role = getSavedRole(fbUser.uid);
          const appUser = {
            id: fbUser.uid,
            firebase_uid: fbUser.uid,
            name: fbUser.displayName || fbUser.email?.split('@')[0] || 'Student',
            email: fbUser.email || '',
            photoURL: fbUser.photoURL || null,
            role,
          };
          setFirebaseUser(fbUser);
          setUser(appUser);
          setIdToken(token);
          localStorage.setItem(STORAGE_KEY, JSON.stringify({ user: appUser, idToken: token, mode: 'firebase' }));
        } catch (err) {
          console.error('Failed to get Firebase ID token:', err);
        }
      } else {
        try {
          const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
          if (saved && saved.mode === 'demo' && saved.user && saved.idToken) {
            setFirebaseUser(null);
            setUser(saved.user);
            setIdToken(saved.idToken);
            setLoading(false);
            return;
          }
        } catch {
          // ignore
        }
        setFirebaseUser(null);
        setUser(null);
        setIdToken(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email, password) => {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const token = await cred.user.getIdToken();
    const role = getSavedRole(cred.user.uid);
    const appUser = {
      id: cred.user.uid,
      firebase_uid: cred.user.uid,
      name: cred.user.displayName || cred.user.email?.split('@')[0] || 'Student',
      email: cred.user.email || email,
      role,
    };
    setFirebaseUser(cred.user);
    setUser(appUser);
    setIdToken(token);
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ user: appUser, idToken: token, mode: 'firebase' }));
    return appUser;
  };

  const signup = async (email, password, name, role = 'student') => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    if (name) {
      await updateProfile(cred.user, { displayName: name });
    }
    saveRole(cred.user.uid, role);
    const token = await cred.user.getIdToken(true);
    const appUser = {
      id: cred.user.uid,
      firebase_uid: cred.user.uid,
      name: name || cred.user.email?.split('@')[0] || 'Student',
      email: cred.user.email || email,
      role,
    };
    setFirebaseUser(cred.user);
    setUser(appUser);
    setIdToken(token);
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ user: appUser, idToken: token, mode: 'firebase' }));
    return appUser;
  };

  const loginWithGoogle = async () => {
    const cred = await signInWithPopup(auth, googleProvider);
    const token = await cred.user.getIdToken();
    const role = getSavedRole(cred.user.uid);
    const appUser = {
      id: cred.user.uid,
      firebase_uid: cred.user.uid,
      name: cred.user.displayName || cred.user.email?.split('@')[0] || 'Student',
      email: cred.user.email || '',
      photoURL: cred.user.photoURL || null,
      role,
    };
    setFirebaseUser(cred.user);
    setUser(appUser);
    setIdToken(token);
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ user: appUser, idToken: token, mode: 'firebase' }));
    return appUser;
  };

  const loginDemo = (role = 'student') => {
    const demoUser = role === 'teacher'
      ? { id: 'demo-teacher-456', firebase_uid: 'demo-teacher-456', name: 'Mr. Teacher', email: 'teacher@edumind.demo', role: 'teacher' }
      : DEFAULT_STUDENT;
    const token = role === 'teacher' ? 'mock-token-demo-teacher' : 'mock-token-demo-alex';
    setFirebaseUser(null);
    setUser(demoUser);
    setIdToken(token);
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ user: demoUser, idToken: token, mode: 'demo' }));
    return demoUser;
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch {
      // ignore if not signed into firebase
    }
    localStorage.removeItem(STORAGE_KEY);
    setFirebaseUser(null);
    setUser(null);
    setIdToken(null);
  };

  const value = {
    firebaseUser,
    user,
    idToken,
    loading,
    isAuthenticated: !!user,
    login,
    signup,
    loginWithGoogle,
    loginDemo,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
