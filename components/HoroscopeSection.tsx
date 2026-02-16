
import React from 'react';
import { ZODIAC_SIGNS } from '../constants';

interface HoroscopeSectionProps {
  onSignClick?: (sign: string) => void;
}

const HoroscopeSection: React.FC<HoroscopeSectionProps> = ({ onSignClick }) => {
  return (
    <section id="predictions" className="py-16 md:py-24 px-6 bg-white dark:bg-black relative transition-colors duration-500 overflow-hidden">
      {/* Subtle Warm Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[1000px] h-[300px] md:h-[400px] bg-orange-50 dark:bg-orange-500/5 blur-[80px] md:blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="font-mystic text-3xl sm:text-4xl md:text-5xl mb-4 text-zinc-900 dark:text-white">Today's Astrology <span className="text-orange-500">Prediction</span></h2>
            <p className="text-sm md:text-base text-zinc-500 dark:text-zinc-400">Align your day with the cosmic vibrations. Select your sign to uncover the universe's message for you today.</p>
          </div>
          <div className="text-zinc-400 dark:text-zinc-500 text-[10px] md:text-sm font-medium tracking-widest uppercase border-b border-orange-100 dark:border-orange-500/30 pb-2">
            {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </div>
        </div>
        
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-y-10 md:gap-y-12 gap-x-4 md:gap-x-8">
          {ZODIAC_SIGNS.map((sign) => (
            <button 
              key={sign.name}
              onClick={() => onSignClick?.(sign.name)}
              className="group flex flex-col items-center gap-3 md:gap-4 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center bg-zinc-50 dark:bg-zinc-900/50 rounded-full border border-zinc-100 dark:border-white/5 group-hover:border-orange-200 dark:group-hover:border-orange-500/30 group-hover:bg-white dark:group-hover:bg-zinc-900 transition-all shadow-sm group-hover:shadow-lg dark:group-hover:shadow-none">
                {/* Visual representation */}
                <div className="relative flex flex-col items-center">
                  <div className="text-3xl sm:text-4xl md:text-5xl text-zinc-300 dark:text-orange-200/40 group-hover:text-orange-500 transition-colors duration-300 mb-1">
                    {sign.icon}
                  </div>
                  {/* Decorative dots */}
                  <div className="flex gap-1 opacity-20 dark:opacity-30 group-hover:opacity-100 transition-opacity">
                    <span className="w-1 h-1 bg-orange-500 rounded-full" />
                    <span className="w-1 h-1 bg-orange-500 rounded-full" />
                    <span className="w-1 h-1 bg-orange-500 rounded-full" />
                  </div>
                </div>
              </div>
              
              <div className="text-center">
                <h3 className="font-mystic text-sm sm:text-base md:text-lg text-zinc-800 dark:text-zinc-300 group-hover:text-orange-500 transition-colors tracking-wide">{sign.name}</h3>
                <p className="text-[8px] md:text-[10px] text-zinc-400 dark:text-zinc-600 uppercase tracking-tighter mt-1">{sign.date}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HoroscopeSection;
