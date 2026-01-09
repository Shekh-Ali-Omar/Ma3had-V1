import { createContext, useState, useContext, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch {
        setUser(null);
      }

      // Refresh user from backend (keeps profileCompleted in sync)
      api.get('/auth/me')
        .then((res) => {
          const fresh = res?.data?.user;
          if (!fresh) return;
          const normalized = { ...fresh, id: fresh.id || fresh._id };
          localStorage.setItem('user', JSON.stringify(normalized));
          setUser(normalized);
        })
        .catch(() => {
          // ignore: interceptor will handle 401 if needed
        });
    }
    
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, user } = response.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      // Used by onboarding logic to show modal once per login
      localStorage.setItem('authEvent', JSON.stringify({ type: 'login', at: Date.now() }));
      setUser(user);
      
      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      return {
        success: false,
        message: error.response?.data?.message || error.message || 'خطأ في تسجيل الدخول'
      };
    }
  };

  const register = async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      const { token, user } = response.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      // Used by onboarding logic to show modal once after signup
      localStorage.setItem('authEvent', JSON.stringify({ type: 'register', at: Date.now() }));
      setUser(user);
      
      return { success: true };
    } catch (error) {
      console.error('Register error:', error);
      return {
        success: false,
        message: error.response?.data?.message || error.message || 'خطأ في إنشاء الحساب'
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('authEvent');
    try {
      sessionStorage.removeItem('profileReminderShownThisSession');
    } catch {
      // ignore
    }
    setUser(null);
  };

  /**
   * Update user in state + localStorage (after profile update / avatar upload)
   */
  const updateUser = (partialUser) => {
    setUser((prev) => {
      const next = { ...(prev || {}), ...(partialUser || {}) };
      try {
        localStorage.setItem('user', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateUser,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    isTeacher: user?.role === 'teacher',
    isStudent: user?.role === 'student',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

