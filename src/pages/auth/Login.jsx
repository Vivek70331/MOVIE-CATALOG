import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CineverseContext } from '../../context/CineverseContext.jsx';

export default function Login() {
  const { loginUser } = useContext(CineverseContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill all fields');
      return;
    }
    const result = loginUser(email, password);
    if (result.success) {
      if (result.role === 'ADMIN') {
        navigate('/admin');
      } else if (result.role === 'THEATRE_OWNER') {
        navigate('/owner');
      } else {
        navigate('/');
      }
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[70vh] px-4">
      <div className="p-8 text-white bg-slate-800 rounded-xl shadow-2xl max-w-sm w-full border border-slate-700">
        <h2 className="text-3xl font-extrabold mb-2 text-center text-blue-500">Welcome Back</h2>
        <p className="text-gray-400 mb-6 text-center text-sm">Sign in to book your tickets</p>
        
        {error && <div className="bg-red-500/20 text-red-500 text-sm p-3 rounded-lg mb-4 text-center border border-red-500/50">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">Email Address</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="vivek@example.com" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500 transition-colors" />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500 transition-colors" />
          </div>
          <button type="submit" className="bg-blue-600 hover:bg-blue-500 transition-colors px-4 py-2.5 rounded-lg font-bold w-full text-white tracking-wide shadow-lg shadow-blue-600/20 mt-2">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}