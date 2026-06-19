import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CineverseContext } from '../../context/CineverseContext';

export default function OwnerDashboard() {
  const { movies, removeMovie } = useContext(CineverseContext);

  return (
    <div className="max-w-7xl mx-auto p-6 text-white">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-blue-400">Partner Dashboard</h1>
          <p className="text-slate-400 text-sm mt-1">Manage your theatres, screens, and movies</p>
        </div>
        <Link to="/owner/add-movie" className="bg-blue-600 hover:bg-blue-500 transition-colors text-white font-bold py-2.5 px-6 rounded-lg shadow-lg shadow-blue-600/20">
          + Add New Movie
        </Link>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-md">
          <p className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Total Bookings</p>
          <p className="text-4xl font-black text-white">1,284</p>
          <p className="text-green-400 text-xs mt-2 font-semibold">+12% this week</p>
        </div>
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-md">
          <p className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Active Shows</p>
          <p className="text-4xl font-black text-white">24</p>
          <p className="text-blue-400 text-xs mt-2 font-semibold">Across 3 Screens</p>
        </div>
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-md">
          <p className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Revenue (Today)</p>
          <p className="text-4xl font-black text-yellow-400">₹45,500</p>
        </div>
      </div>

      {/* Currently Listed Movies */}
      <h2 className="text-xl font-bold mb-4">Your Listed Movies</h2>
      <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/50 border-b border-slate-700 text-slate-400 text-xs uppercase tracking-wider">
                <th className="p-4 font-semibold">Movie Title</th>
                <th className="p-4 font-semibold">Genre</th>
                <th className="p-4 font-semibold">Duration</th>
                <th className="p-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {movies.map((movie) => (
                <tr key={movie.id} className="hover:bg-slate-700/20 transition-colors">
                  <td className="p-4 font-bold text-white flex items-center gap-3">
                    <img src={movie.image || "https://via.placeholder.com/500x750?text=No+Poster"} alt={movie.title} className="w-10 h-10 object-cover rounded shadow" />
                    {movie.title}
                  </td>
                  <td className="p-4 text-slate-300 text-sm">{movie.genre}</td>
                  <td className="p-4 text-slate-300 text-sm">{movie.duration}</td>
                  <td className="p-4 text-right">
                    <button className="text-blue-400 hover:text-blue-300 text-sm font-bold mr-4 transition-colors">Edit</button>
                    <button onClick={() => removeMovie(movie.id)} className="text-red-400 hover:text-red-300 text-sm font-bold transition-colors">Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}