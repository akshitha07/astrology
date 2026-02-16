
import React, { useState } from 'react';
import { Star, Moon, Sun, ChevronDown, Sparkles, BookOpen, Heart, Activity } from 'lucide-react';
import { ViewState } from '../types';

interface NavbarProps {
  onNavigate: (view: ViewState) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, theme, onToggleTheme }) => {
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/60 dark:bg-black/60 backdrop-blur-xl border-b border-orange-100 dark:border-white/10 px-6 py-4 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => onNavigate('HOME')}
        >
          <div className="p-2 bg-orange-500 rounded-lg shadow-lg shadow-orange-500/20 group-hover:scale-110 transition-transform">
            <Star className="w-6 h-6 text-white" />
          </div>
          <span className="font-mystic text-2xl tracking-widest text-zinc-900 dark:text-white">CELESTIAL</span>
        </div>
        
        <div className="flex items-center gap-4 md:gap-8">
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => onNavigate('HOME')} className="text-sm font-black tracking-widest text-zinc-600 dark:text-zinc-400 hover:text-orange-500 transition-colors uppercase">HOME</button>
            
            <div className="relative group">
              <button 
                onMouseEnter={() => setIsServicesOpen(true)}
                className="flex items-center gap-1 text-sm font-black tracking-widest text-zinc-600 dark:text-zinc-400 hover:text-orange-500 transition-colors uppercase"
              >
                SERVICES <ChevronDown className="w-4 h-4" />
              </button>
              
              <div 
                onMouseLeave={() => setIsServicesOpen(false)}
                className={`absolute top-full left-0 mt-2 w-64 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-white/10 rounded-2xl shadow-2xl transition-all duration-300 transform origin-top-left ${isServicesOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'}`}
              >
                <div className="p-4 space-y-2">
                  <button onClick={() => { onNavigate('KUNDLI'); setIsServicesOpen(false); }} className="w-full flex items-center gap-3 p-3 hover:bg-orange-50 dark:hover:bg-orange-500/10 rounded-xl transition-colors text-left group">
                    <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-500/20 flex items-center justify-center text-orange-600">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-black tracking-wider text-zinc-900 dark:text-white group-hover:text-orange-600">FREE KUNDLI</div>
                      <div className="text-[10px] text-zinc-500">Traditional birth charts</div>
                    </div>
                  </button>
                  <button onClick={() => { onNavigate('HOME'); setIsServicesOpen(false); }} className="w-full flex items-center gap-3 p-3 hover:bg-orange-50 dark:hover:bg-orange-500/10 rounded-xl transition-colors text-left group">
                    <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-500/20 flex items-center justify-center text-orange-600">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-black tracking-wider text-zinc-900 dark:text-white group-hover:text-orange-600">DAILY HOROSCOPE</div>
                      <div className="text-[10px] text-zinc-500">Real-time predictions</div>
                    </div>
                  </button>
                  <button onClick={() => { onNavigate('BOOKING'); setIsServicesOpen(false); }} className="w-full flex items-center gap-3 p-3 hover:bg-orange-50 dark:hover:bg-orange-500/10 rounded-xl transition-colors text-left group">
                    <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-500/20 flex items-center justify-center text-orange-600">
                      <Heart className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-black tracking-wider text-zinc-900 dark:text-white group-hover:text-orange-600">COMPATIBILITY</div>
                      <div className="text-[10px] text-zinc-500">Love & relationship math</div>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            <button onClick={() => onNavigate('JOURNAL')} className="text-sm font-black tracking-widest text-zinc-600 dark:text-zinc-400 hover:text-orange-500 transition-colors uppercase">JOURNAL</button>
          </div>

          <button 
            onClick={onToggleTheme}
            className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all border border-zinc-200 dark:border-zinc-700"
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>

          <button 
            onClick={() => onNavigate('BOOKING')}
            className="hidden sm:block px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white dark:text-black dark:font-bold rounded-full transition-all hover:scale-105 active:scale-95 shadow-lg shadow-orange-500/20 font-black text-xs tracking-widest"
          >
            CONSULT NOW
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
