import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SeatSelection() {
  const navigate = useNavigate();
  // Simple matrix generation for our seating layout grid layout
  const rows = ['A', 'B', 'C', 'D', 'E'];
  const seatsPerRow = 8;
  const [selectedSeats, setSelectedSeats] = useState([]);

  const toggleSeat = (seatId) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 text-white text-center">
      <h1 className="text-3xl font-black mb-2">Choose Your Seats</h1>
      <p className="text-slate-400 mb-8">Click on the available seats below to select them</p>

      {/* Screen Visualization Line */}
      <div className="w-full bg-slate-700 h-2 rounded-full mb-12 shadow-[0_4px_20px_rgba(59,130,246,0.5)]"></div>
      <p className="text-xs uppercase tracking-widest text-slate-500 mb-8 font-bold">Cinema Screen This Way</p>

      {/* Seating Grid Container Layout */}
      <div className="space-y-3 inline-block">
        {rows.map(row => (
          <div key={row} className="flex items-center gap-3">
            <span className="w-4 text-slate-500 font-bold text-sm">{row}</span>
            <div className="flex gap-2">
              {Array.from({ length: seatsPerRow }).map((_, index) => {
                const seatId = `${row}${index + 1}`;
                const isSelected = selectedSeats.includes(seatId);
                return (
                  <button 
                    key={seatId} 
                    onClick={() => toggleSeat(seatId)} 
                    className={`w-8 h-8 rounded-md text-xs font-bold transition-all flex items-center justify-center ${isSelected ? 'bg-blue-500 text-white shadow-md' : 'bg-slate-800 text-slate-400 border border-slate-700 hover:border-slate-500'}`}
                  >
                    {index + 1}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Booking Summary Box */}
      {selectedSeats.length > 0 && (
        <div className="mt-10 bg-slate-800 p-6 rounded-xl border border-slate-700 inline-block w-full max-w-md">
          <p className="text-slate-400 text-sm">Selected Seats: <span className="text-white font-bold">{selectedSeats.join(', ')}</span></p>
          <p className="text-xl font-black mt-2 text-blue-400">Total: ₹{selectedSeats.length * 250}</p>
          <button 
            onClick={() => navigate('/summary')} 
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 px-4 rounded-lg mt-4 transition-colors"
          >
            Confirm Seats
          </button>
        </div>
      )}
    </div>
  );
}