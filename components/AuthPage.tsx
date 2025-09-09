import React, { useState } from 'react';
import Login from './Login';
import Register from './Register';
import { Icon } from './common/Icon';

interface AuthPageProps {
  onLoginSuccess: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLoginSuccess }) => {
  const [isLoginView, setIsLoginView] = useState(true);

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-900 font-sans">
      <div className="w-full max-w-md p-8 space-y-8 bg-slate-800 rounded-2xl shadow-2xl">
        <div className="flex flex-col items-center">
            <div className="bg-blue-600 p-3 rounded-xl mb-4">
                <Icon>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                </Icon>
            </div>
          <h1 className="text-3xl font-bold text-slate-100">Welcome to Legal AI</h1>
          <p className="mt-2 text-center text-sm text-slate-400">
            {isLoginView ? 'Sign in to access your dashboard' : 'Create an account to get started'}
          </p>
        </div>
        {isLoginView ? (
          <Login
            onLoginSuccess={onLoginSuccess}
            onSwitchToRegister={() => setIsLoginView(false)}
          />
        ) : (
          <Register
            onRegisterSuccess={() => setIsLoginView(true)}
            onSwitchToLogin={() => setIsLoginView(true)}
          />
        )}
      </div>
    </div>
  );
};

export default AuthPage;