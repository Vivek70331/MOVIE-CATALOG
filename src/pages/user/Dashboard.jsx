import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CineverseContext } from '../../context/CineverseContext';

export default function Dashboard() {
  const { movies } = useContext(CineverseContext);

  return (
    <div className="p-6 max-w-7xl mx-auto text-white">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Now Showing</h1>
          <p className="text-slate-400 text-sm mt-1">Discover latest movies around you</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {movies.map(movie => (
          <div key={movie.id} className="bg-slate-800 rounded-xl overflow-hidden shadow-xl border border-slate-700 flex flex-col justify-between group hover:border-slate-500 transition-all duration-300">
            <div className="relative overflow-hidden">
              <img src={movie.image || "https://via.placeholder.com/500x750?text=No+Poster"} alt={movie.title} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" />
              <span className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md text-yellow-400 px-2.5 py-1 rounded-md text-xs font-black border border-yellow-400/30">
                ★ {movie.rating}
              </span>
            </div>
            <div className="p-5 flex-grow">
              <h3 className="text-xl font-bold tracking-tight text-white mb-1">{movie.title}</h3>
              <div className="flex space-x-2 text-xs text-blue-400 font-semibold mb-3">
                <span>{movie.genre}</span>
                <span>•</span>
                <span className="text-slate-400">{movie.duration}</span>
              </div>
              <p className="text-slate-400 text-sm line-clamp-3 leading-relaxed">{movie.description}</p>
            </div>
            <div className="p-5 pt-0">
              <Link to={`/movie/${movie.id}`} className="w-full bg-slate-700 group-hover:bg-blue-600 text-center transition-colors text-white font-bold py-2 px-4 rounded-lg text-sm tracking-wide block">
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}