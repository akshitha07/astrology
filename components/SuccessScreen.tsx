
import React from 'react';
import { CheckCircle, Calendar, Clock, MapPin, Download, Share2 } from 'lucide-react';
import { BookingDetails } from '../types';
import { SERVICES } from '../constants';

interface SuccessScreenProps {
  booking: BookingDetails;
  onClose: () => void;
}

const SuccessScreen: React.FC<SuccessScreenProps> = ({ booking, onClose }) => {
  const service = SERVICES.find(s => s.id === booking.service);

  return (
    <div className="py-24 px-6 min-h-screen flex items-center justify-center">
      <div className="max-w-2xl w-full">
        <div className="bg-white dark:bg-zinc-900 border border-orange-100 dark:border-white/10 p-10 rounded-[40px] shadow-2xl text-center relative overflow-hidden transition-colors duration-500">
          <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[200px] h-[200px] bg-orange-500/5 blur-[100px] rounded-full" />
          
          <div className="relative z-10">
            <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce shadow-[0_10px_30px_rgba(255,122,0,0.3)]">
              <CheckCircle className="w-10 h-10 text-white dark:text-black" />
            </div>
            
            <h2 className="font-mystic text-4xl mb-4 text-zinc-900 dark:text-white">Cosmic Confirmation</h2>
            <p className="text-zinc-500 dark:text-zinc-400 mb-10">Your alignment is scheduled. May the celestial energies favor your journey.</p>
            
            <div className="bg-zinc-50 dark:bg-black/40 border border-zinc-100 dark:border-white/5 rounded-3xl p-8 mb-10 text-left space-y-6 shadow-sm">
              <div className="flex justify-between border-b border-zinc-200 dark:border-white/10 pb-4">
                <span className="text-zinc-500 dark:text-zinc-400 text-sm">Booking ID</span>
                <span className="text-orange-600 dark:text-orange-500 font-mono font-bold tracking-wider">{booking.id}</span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-500/20 flex items-center justify-center text-orange-600 dark:text-orange-500">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] text-zinc-400 uppercase">Date</div>
                    <div className="font-medium text-zinc-800 dark:text-zinc-200">{new Date(booking.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-500/20 flex items-center justify-center text-orange-600 dark:text-orange-500">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] text-zinc-400 uppercase">Time Slot</div>
                    <div className="font-medium text-zinc-800 dark:text-zinc-200">{booking.time}</div>
                  </div>
                </div>
              </div>
              
              <div className="pt-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-500/20 flex items-center justify-center text-orange-600 dark:text-orange-500">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-zinc-400 uppercase">Consultation Format</div>
                  <div className="font-medium text-zinc-800 dark:text-zinc-200">Private Virtual Sanctuary (Link in Email)</div>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                className="flex-1 py-4 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 font-bold rounded-2xl flex items-center justify-center gap-2 transition-all"
              >
                <Download className="w-4 h-4" /> Receipt
              </button>
              <button 
                onClick={onClose}
                className="flex-1 py-4 bg-orange-500 hover:bg-orange-600 text-white dark:text-black dark:font-bold rounded-2xl transition-all shadow-lg shadow-orange-500/30"
              >
                Return Home
              </button>
              <button className="p-4 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-2xl transition-all text-zinc-600 dark:text-zinc-400">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessScreen;
