import React, { createContext, useState, useContext, useEffect } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase/config';
import { saveUserData } from '../firebase/database';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const token = await firebaseUser.getIdToken();
        const userData = {
          id: firebaseUser.uid,
          name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
          email: firebaseUser.email,
          photoURL: firebaseUser.photoURL,
          provider: firebaseUser.providerData[0]?.providerId || 'password'
        };
        
        // Set user state immediately for faster UI response
        setUser(userData);
        setIsAuthenticated(true);
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('token', token);
        
        // Save user data to Firestore in background (non-blocking)
        saveUserData(firebaseUser.uid, {
          ...userData,
          lastLoginAt: new Date().toISOString()
        }).catch(error => {
          console.error('Error saving user data to Firestore:', error);
        });
      } else {
        setUser(null);
        setIsAuthenticated(false);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;
      const token = await firebaseUser.getIdToken();
      const userData = {
        id: firebaseUser.uid,
        name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
        email: firebaseUser.email,
        photoURL: firebaseUser.photoURL,
        provider: 'password'
      };
      
      // Save user data to Firestore
      try {
        await saveUserData(firebaseUser.uid, {
          ...userData,
          lastLoginAt: new Date().toISOString()
        });
      } catch (error) {
        console.error('Error saving user data to Firestore:', error);
      }
      
      setUser(userData);
      setIsAuthenticated(true);
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('token', token);
      return { success: true };
    } catch (error) {
      let message = 'Login failed';
      if (error.code === 'auth/user-not-found') {
        message = 'Account not exist';
      } else if (error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        message = 'Invalid Password';
      } else if (error.code === 'auth/invalid-email') {
        message = 'Invalid email address';
      } else {
        message = error.message || 'Login failed';
      }
      return { success: false, message };
    }
  };

  const signup = async (name, email, password) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;
      
      // Update profile with name if provided
      if (name && firebaseUser) {
        await firebaseUser.updateProfile({ displayName: name });
        // Reload user to get updated displayName
        await firebaseUser.reload();
      }

      const token = await firebaseUser.getIdToken();
      const userData = {
        id: firebaseUser.uid,
        name: name || firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
        email: firebaseUser.email,
        photoURL: firebaseUser.photoURL,
        provider: 'password'
      };
      
      // Save user data to Firestore
      try {
        await saveUserData(firebaseUser.uid, {
          ...userData,
          signupDate: new Date().toISOString(),
          lastLoginAt: new Date().toISOString()
        });
      } catch (error) {
        console.error('Error saving user data to Firestore:', error);
      }
      
      setUser(userData);
      setIsAuthenticated(true);
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('token', token);
      return { success: true };
    } catch (error) {
      let message = 'Signup failed';
      if (error.code === 'auth/email-already-in-use') {
        message = 'Email ID must not be a duplicate in the database';
      } else if (error.code === 'auth/weak-password') {
        message = 'Password is too weak';
      } else if (error.code === 'auth/invalid-email') {
        message = 'Invalid email address';
      } else {
        message = error.message || 'Signup failed';
      }
      return { success: false, message };
    }
  };

  const loginWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const firebaseUser = result.user;
      const token = await firebaseUser.getIdToken();
      const userData = {
        id: firebaseUser.uid,
        name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
        email: firebaseUser.email,
        photoURL: firebaseUser.photoURL,
        provider: 'google.com'
      };
      
      // Note: User data saving is handled by onAuthStateChanged listener
      // This prevents duplicate saves and allows faster response
      
      setUser(userData);
      setIsAuthenticated(true);
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('token', token);
      return { success: true };
    } catch (error) {
      let message = 'Google sign-in failed';
      if (error.code === 'auth/popup-closed-by-user') {
        message = 'Sign-in popup was closed';
      } else {
        message = error.message || 'Google sign-in failed';
      }
      return { success: false, message };
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      setIsAuthenticated(false);
      localStorage.removeItem('user');
      localStorage.removeItem('token');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, loading, login, signup, loginWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

