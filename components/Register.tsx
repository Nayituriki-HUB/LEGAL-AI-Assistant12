import React, { useState } from 'react';

interface RegisterProps {
  onRegisterSuccess: () => void;
  onSwitchToLogin: () => void;
}

const Register: React.FC<RegisterProps> = ({ onRegisterSuccess, onSwitchToLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if(password.length < 6) {
        setError('Password must be at least 6 characters long.');
        return;
    }

    // This implementation supports one user. For multiple users, this should be an array.
    const storedUser = localStorage.getItem('legalAiUser');
    if (storedUser) {
        const user = JSON.parse(storedUser);
        if(user.email === email) {
            setError('A user with this email already exists.');
            return;
        }
    }
    
    // In a real app, hash the password. For this demo, we store it directly.
    const newUser = { email, password, isPro: false };
    localStorage.setItem('legalAiUser', JSON.stringify(newUser));
    setSuccess('Registration successful! Please login.');
    
    setTimeout(() => {
        onRegisterSuccess();
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && <p className="text-center text-red-400 bg-red-900/50 p-3 rounded-md">{error}</p>}
      {success && <p className="text-center text-green-400 bg-green-900/50 p-3 rounded-md">{success}</p>}
      <div className="rounded-md shadow-sm -space-y-px">
        <div>
          <label htmlFor="email-address-register" className="sr-only">Email address</label>
          <input
            id="email-address-register"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="appearance-none rounded-none relative block w-full px-3 py-3 border border-slate-600 bg-slate-700 text-slate-200 rounded-t-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="password-register" className="sr-only">Password</label>
          <input
            id="password-register"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            className="appearance-none rounded-none relative block w-full px-3 py-3 border border-slate-600 bg-slate-700 text-slate-200 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
            placeholder="Password (min. 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="confirm-password" className="sr-only">Confirm Password</label>
          <input
            id="confirm-password"
            name="confirm-password"
            type="password"
            autoComplete="new-password"
            required
            className="appearance-none rounded-none relative block w-full px-3 py-3 border border-slate-600 bg-slate-700 text-slate-200 rounded-b-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>
      </div>

      <div>
        <button
          type="submit"
          disabled={!!success}
          className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-blue-500 disabled:bg-slate-600 transition"
        >
          Create Account
        </button>
      </div>

      <p className="text-sm text-center text-slate-400">
        Already have an account?{' '}
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="font-medium text-blue-400 hover:text-blue-300"
        >
          Sign in here
        </button>
      </p>
    </form>
  );
};

export default Register;