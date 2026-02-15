
import React from 'react';
import { Star, Moon, Sun } from 'lucide-react';
import { ViewState } from '../types';

interface NavbarProps {
  onNavigate: (view: ViewState) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, theme, onToggleTheme }) => {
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
            <button onClick={() => onNavigate('HOME')} className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-orange-500 transition-colors">HOME</button>
            <button onClick={() => onNavigate('HOME')} className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-orange-500 transition-colors">SERVICES</button>
            <button onClick={() => onNavigate('JOURNAL')} className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-orange-500 transition-colors">JOURNAL</button>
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
            className="hidden sm:block px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white dark:text-black dark:font-bold rounded-full transition-all hover:scale-105 active:scale-95 shadow-lg shadow-orange-500/20"
          >
            BOOK NOW
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
