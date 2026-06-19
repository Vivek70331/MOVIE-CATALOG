import React from 'react';
import { Link } from 'react-router-dom';

export default function BookingSummary() {
  return (
    <div className="max-w-2xl mx-auto p-6 text-white">
      <h1 className="text-3xl font-black mb-6 text-center">Booking Summary</h1>
      
      <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-xl overflow-hidden">
        <div className="p-6 border-b border-slate-700 bg-slate-800/50">
          <h2 className="text-2xl font-bold text-blue-400 mb-1">Inception</h2>
          <p className="text-slate-300 font-medium">PVR Cinemas, Elante • Chandigarh</p>
          <p className="text-slate-400 text-sm mt-1">Today, 5:00 PM</p>
        </div>
        
        <div className="p-6 space-y-4">
          <div className="flex justify-between items-center pb-4 border-b border-slate-700/50">
            <span className="text-slate-400">Selected Seats</span>
            <span className="font-bold">C4, C5</span>
          </div>
          <div className="flex justify-between items-center pb-4 border-b border-slate-700/50">
            <span className="text-slate-400">Tickets (2 x ₹250)</span>
            <span className="font-bold">₹500.00</span>
          </div>
          <div className="flex justify-between items-center pb-4 border-b border-slate-700/50">
            <span className="text-slate-400">Convenience Fee</span>
            <span className="font-bold">₹40.00</span>
          </div>
          <div className="flex justify-between items-center pt-2">
            <span className="text-xl font-black">Total Amount</span>
            <span className="text-2xl font-black text-yellow-400">₹540.00</span>
          </div>
        </div>

        <div className="p-6 pt-0 mt-4">
          <button className="w-full bg-blue-600 hover:bg-blue-500 transition-colors text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-blue-600/20 tracking-wide text-lg">
            Proceed to Payment
          </button>
          <Link to="/" className="block text-center mt-4 text-sm text-slate-400 hover:text-white transition-colors">
            Cancel Booking
          </Link>
        </div>
      </div>
    </div>
  );
}