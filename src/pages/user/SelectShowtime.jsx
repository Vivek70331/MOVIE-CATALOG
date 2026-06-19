import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockMovies, mockTheatres } from '../../utils/mockData.js';

export default function SelectShowtime() {
  const { id } = useParams();
  const movie = mockMovies.find(m => m.id === id) || mockMovies[0];
  const timings = ["10:30 AM", "1:45 PM", "5:00 PM", "8:15 PM"];

  return (
    <div className="max-w-4xl mx-auto p-6 text-white">
      <h1 className="text-3xl font-black mb-2">Book Tickets</h1>
      <p className="text-slate-400 mb-6">Select a theatre and time slot for <span className="text-white font-bold">{movie.title}</span></p>

      <div className="space-y-6">
        {mockTheatres.map(theatre => (
          <div key={theatre.id} className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-md">
            <div className="mb-4">
              <h3 className="text-xl font-bold text-white">{theatre.name}</h3>
              <p className="text-slate-400 text-sm">{theatre.location}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {timings.map((time, idx) => (
                <Link to="/seats" key={idx} className="bg-slate-950 border border-slate-700 hover:border-blue-500 hover:bg-slate-900 px-5 py-2.5 rounded-lg text-sm text-blue-400 font-bold transition-all">
                  {time}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}