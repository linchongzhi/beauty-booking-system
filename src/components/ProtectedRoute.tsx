import React, { createContext, useContext, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';

interface AuthContextType {
  isAuthenticated: boolean;
  login: (password: string) => boolean;
  logout: () => void;
  changePassword: (currentPassword: string, newPassword: string, securityAnswer: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// 默认密码（您可以根据需要更改）
const DEFAULT_PASSWORD = 'beauty123';
const SECURITY_ANSWER = '林湧钦';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    // 从localStorage检查是否已认证
    return localStorage.getItem('isAuthenticated') === 'true';
  });

  const login = (password: string): boolean => {
    if (password === DEFAULT_PASSWORD) {
      setIsAuthenticated(true);
      localStorage.setItem('isAuthenticated', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAuthenticated');
  };

  const changePassword = (currentPassword: string, newPassword: string, securityAnswer: string): boolean => {
    if (currentPassword === DEFAULT_PASSWORD && securityAnswer === SECURITY_ANSWER) {
      // 在实际应用中，这里应该有更安全的密码存储机制
      // 为了演示，我们简单地更新默认密码
      // 注意：在生产环境中，密码应该被哈希存储
      if (newPassword && newPassword.length >= 6) {
        // 这里应该更新实际的密码存储
        // 为演示目的，我们只是更新本地存储的密码
        localStorage.setItem('password', newPassword);
        return true;
      }
    }
    return false;
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, changePassword }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};
