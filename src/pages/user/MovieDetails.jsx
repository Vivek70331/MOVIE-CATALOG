import React, { useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CineverseContext } from '../../context/CineverseContext';

export default function MovieDetails() {
  const { id } = useParams();
  const { movies } = useContext(CineverseContext);
  const movie = movies.find(m => m.id === id) || movies[0];


  return (
    <div className="max-w-5xl mx-auto p-6 text-white">
      <Link to="/" className="text-blue-400 hover:underline text-sm mb-6 inline-block">← Back to Catalog</Link>
      <div className="flex flex-col md:flex-row gap-8 bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
        <img src={movie?.image || "https://via.placeholder.com/500x750?text=No+Poster"} alt={movie?.title} className="w-full md:w-80 h-96 object-cover rounded-lg shadow-md" />
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-4xl font-black mb-2">{movie.title}</h1>
            <p className="text-blue-400 font-semibold mb-4">{movie.genre} • {movie.duration}</p>
            <p className="text-slate-300 leading-relaxed text-base">{movie.description}</p>
          </div>
          <div className="mt-6">
            <Link to={`/book/${movie.id}`} className="bg-blue-600 hover:bg-blue-500 transition-colors text-white font-bold py-3 px-8 rounded-xl inline-block shadow-lg tracking-wide">
              Select Theatre & Showtime
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}