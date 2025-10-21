import React, { useState } from 'react';
import { useAuth } from './ProtectedRoute';
import { useNavigate, useLocation } from 'react-router-dom';
import { Lock } from 'lucide-react';

const LoginPage: React.FC = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showChangePassword, setShowChangePassword] = useState(false);
  
  // 更改密码相关状态
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [securityAnswer, setSecurityAnswer] = useState('');
  const [changePasswordError, setChangePasswordError] = useState('');
  const [changePasswordSuccess, setChangePasswordSuccess] = useState('');

  const auth = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (auth.login(password)) {
      navigate(from, { replace: true });
    } else {
      setError('密码错误，请重试');
      setPassword('');
    }
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setChangePasswordError('');
    setChangePasswordSuccess('');

    if (auth.changePassword(currentPassword, newPassword, securityAnswer)) {
      setChangePasswordSuccess('密码更改成功！');
      setCurrentPassword('');
      setNewPassword('');
      setSecurityAnswer('');
      setTimeout(() => {
        setShowChangePassword(false);
        setChangePasswordSuccess('');
      }, 2000);
    } else {
      setChangePasswordError('当前密码或安全问题答案错误');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-purple-50 p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="mx-auto flex items-center justify-center w-16 h-16 rounded-full bg-pink-100">
              <Lock className="w-8 h-8 text-pink-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mt-4">美容院管理系统</h1>
            <p className="text-gray-600 mt-2">请输入访问密码</p>
          </div>

          {!showChangePassword ? (
            <form onSubmit={handleLogin}>
              <div className="mb-6">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  访问密码
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                  placeholder="输入密码"
                  required
                />
              </div>

              {error && (
                <div className="mb-4 text-red-600 text-sm text-center">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-pink-600 text-white py-3 px-4 rounded-lg hover:bg-pink-700 transition duration-200 font-medium"
              >
                登录
              </button>

              <div className="mt-4 text-center">
                <button
                  type="button"
                  onClick={() => setShowChangePassword(true)}
                  className="text-pink-600 hover:text-pink-800 text-sm"
                >
                  忘记密码？
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleChangePassword}>
              <div className="mb-4">
                <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-700 mb-2">
                  当前密码
                </label>
                <input
                  id="currentPassword"
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                  placeholder="输入当前密码"
                  required
                />
              </div>

              <div className="mb-4">
                <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 mb-2">
                  新密码
                </label>
                <input
                  id="newPassword"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                  placeholder="输入新密码（至少6位）"
                  required
                />
              </div>

              <div className="mb-6">
                <label htmlFor="securityAnswer" className="block text-sm font-medium text-gray-700 mb-2">
                  安全问题：我的童年伙伴是谁？
                </label>
                <input
                  id="securityAnswer"
                  type="text"
                  value={securityAnswer}
                  onChange={(e) => setSecurityAnswer(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                  placeholder="输入答案"
                  required
                />
              </div>

              {changePasswordError && (
                <div className="mb-4 text-red-600 text-sm">
                  {changePasswordError}
                </div>
              )}

              {changePasswordSuccess && (
                <div className="mb-4 text-green-600 text-sm">
                  {changePasswordSuccess}
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-pink-600 text-white py-3 px-4 rounded-lg hover:bg-pink-700 transition duration-200 font-medium"
              >
                更改密码
              </button>

              <div className="mt-4 text-center">
                <button
                  type="button"
                  onClick={() => {
                    setShowChangePassword(false);
                    setChangePasswordError('');
                    setChangePasswordSuccess('');
                  }}
                  className="text-pink-600 hover:text-pink-800 text-sm"
                >
                  返回登录
                </button>
              </div>
            </form>
          )}
        </div>
        
        <div className="mt-6 text-center text-sm text-gray-600">
          <p>美容院客户管理系统 © {new Date().getFullYear()}</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
