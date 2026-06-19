import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CineverseContext } from '../../context/CineverseContext';

export default function AddMovie() {
  const navigate = useNavigate();
  const { addMovie } = useContext(CineverseContext);
  
  const [formData, setFormData] = useState({
    title: '', genre: '', duration: '', releaseDate: '', image: '', description: ''
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.genre) return;
    
    addMovie({
      ...formData,
      rating: "New", // Default rating for new movies
      duration: formData.duration + " mins"
    });
    navigate('/owner');
  };

  return (
    <div className="max-w-3xl mx-auto p-6 text-white">
      <Link to="/owner" className="text-blue-400 hover:underline text-sm mb-6 inline-block">← Back to Dashboard</Link>
      
      <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 shadow-xl">
        <h1 className="text-2xl font-black mb-6">Add New Movie</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Movie Title</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} required placeholder="e.g., The Matrix" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500 transition-colors" />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Genre</label>
              <input type="text" name="genre" value={formData.genre} onChange={handleChange} required placeholder="e.g., Sci-Fi, Action" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500 transition-colors" />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Duration (mins)</label>
              <input type="number" name="duration" value={formData.duration} onChange={handleChange} required placeholder="120" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500 transition-colors" />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Release Date</label>
              <input type="date" name="releaseDate" value={formData.releaseDate} onChange={handleChange} required className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500 transition-colors" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Poster Image URL</label>
            <input type="url" name="image" value={formData.image} onChange={handleChange} placeholder="https://..." className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500 transition-colors" />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Description</label>
            <textarea rows="4" name="description" value={formData.description} onChange={handleChange} placeholder="Brief synopsis of the movie..." className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"></textarea>
          </div>

          <div className="flex justify-end gap-4 pt-4 border-t border-slate-700">
            <Link to="/owner" className="px-6 py-2.5 rounded-lg font-bold text-slate-300 hover:text-white transition-colors">
              Cancel
            </Link>
            <button type="submit" className="bg-blue-600 hover:bg-blue-500 transition-colors px-8 py-2.5 rounded-lg font-bold text-white shadow-lg shadow-blue-600/20">
              Publish Movie
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}