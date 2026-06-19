import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CineverseContext } from '../../context/CineverseContext.jsx';

export default function Register() {
  const { registerUser } = useContext(CineverseContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'USER'
  });
  
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      setError('Please fill all fields');
      return;
    }
    const result = registerUser(formData);
    if (result.success) {
      navigate('/login');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[75vh] px-4">
      <div className="p-8 text-white bg-slate-800 rounded-xl shadow-2xl max-w-md w-full border border-slate-700">
        <h2 className="text-3xl font-extrabold mb-2 text-center text-blue-500">Join CineVerse</h2>
        <p className="text-gray-400 mb-6 text-center text-sm">Create your account to start booking</p>
        
        {error && <div className="bg-red-500/20 text-red-500 text-sm p-3 rounded-lg mb-4 text-center border border-red-500/50">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">Full Name</label>
            <input name="name" type="text" placeholder="John Doe" value={formData.name} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500 transition-colors" />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">Email Address</label>
            <input name="email" type="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500 transition-colors" />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">Password</label>
            <input name="password" type="password" placeholder="••••••••" value={formData.password} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500 transition-colors" />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">I am a...</label>
            <select name="role" value={formData.role} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500 transition-colors appearance-none">
              <option value="USER">Movie Goer (Customer)</option>
              <option value="THEATRE_OWNER">Theatre Partner</option>
              <option value="ADMIN">Administrator</option>
            </select>
          </div>
          <button type="submit" className="bg-blue-600 hover:bg-blue-500 transition-colors px-4 py-2.5 rounded-lg font-bold w-full text-white tracking-wide shadow-lg shadow-blue-600/20 mt-4">
            Create Account
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account? <Link to="/login" className="text-blue-400 hover:underline font-semibold">Sign in here</Link>
        </p>
      </div>
    </div>
  );
}