
import React from 'react';

interface HeroProps {
  onBookingClick: () => void;
  onHoroscopeClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBookingClick, onHoroscopeClick }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 px-6 overflow-hidden bg-zinc-50 dark:bg-black">
      {/* Background Cosmic Atmosphere */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1464802686167-b939a6910659?auto=format&fit=crop&q=80&w=2000" 
          className="w-full h-full object-cover opacity-20 dark:opacity-40" 
          alt="Deep space backdrop"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-50 via-transparent to-zinc-50 dark:from-black dark:via-transparent dark:to-[#0b0b0b]" />
      </div>

      {/* The Ornate Golden Celestial Wheel - Scaled for responsiveness */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] md:w-[800px] md:h-[800px] lg:w-[1100px] lg:h-[1100px] pointer-events-none select-none z-1">
        {/* Deep Glow Core */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] bg-orange-600/10 dark:bg-orange-600/30 blur-[60px] md:blur-[120px] rounded-full animate-pulse" />
        
        {/* Outer Rotating Ornate Ring */}
        <div className="absolute inset-0 animate-rotate-slow opacity-40 dark:opacity-60 mix-blend-multiply dark:mix-blend-screen transition-opacity duration-1000">
          <img 
            src="astro.jpg"
            alt="Celestial Compass"
            className="w-full h-full object-contain filter hue-rotate-[10deg] brightness-110 dark:brightness-150 contrast-100 dark:contrast-125"
          />
        </div>

        {/* Middle Layer Inner Geometry */}
        <div className="absolute inset-[10%] md:inset-[15%] animate-[rotate-slow_120s_linear_infinite_reverse] opacity-20 dark:opacity-40 mix-blend-multiply dark:mix-blend-overlay">
          <svg viewBox="0 0 100 100" className="w-full h-full text-orange-500 dark:text-orange-400">
            <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1 3" />
            <path d="M50 2 L50 98 M2 50 L98 50" stroke="currentColor" strokeWidth="0.2" />
            {[...Array(12)].map((_, i) => (
              <text key={i} x="50" y="8" transform={`rotate(${i * 30} 50 50)`} className="text-[3px] fill-current font-mystic text-orange-600 dark:text-orange-400">✦</text>
            ))}
          </svg>
        </div>

        {/* Center Point of Light */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 md:w-4 md:h-4 bg-orange-500 dark:bg-white rounded-full blur-[4px] md:blur-[8px] animate-pulse shadow-[0_0_10px_rgba(255,122,0,0.5)] dark:shadow-[0_0_20px_white]" />
      </div>

      <div className="relative z-10 max-w-5xl text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 md:mb-8 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-600 dark:text-orange-500 text-[10px] md:text-xs font-semibold tracking-widest uppercase backdrop-blur-md shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping" />
          The heavens are in alignment
        </div>
        
        <h1 className="font-mystic text-4xl sm:text-6xl md:text-8xl lg:text-9xl mb-6 md:mb-8 leading-tight tracking-tighter text-zinc-900 dark:text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.05)] dark:drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
          Discover Your <span className="text-orange-500 italic relative">
            Destiny
            <svg className="absolute -bottom-1 md:-bottom-2 left-0 w-full h-2 md:h-3 text-orange-500/30" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M0 5 Q 25 0, 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </span> 
          <br className="hidden sm:block" /> Written in the Stars
        </h1>
        
        <p className="text-base sm:text-lg md:text-2xl text-zinc-600 dark:text-zinc-300 mb-8 md:mb-12 max-w-3xl mx-auto leading-relaxed font-light">
          Experience world-class astrological insights tailored to your unique cosmic blueprint. 
          Clarity, purpose, and spiritual growth await.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
          <button 
            onClick={onBookingClick}
            className="group relative w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 bg-orange-500 hover:bg-orange-600 text-white dark:text-black dark:font-black text-base md:text-lg rounded-full transition-all transform hover:scale-105 active:scale-95 shadow-[0_15px_45px_rgba(255,122,0,0.4)]"
          >
            <span className="relative z-10">Book Consultation</span>
          </button>
          <button 
            onClick={onHoroscopeClick}
            className="w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 bg-white/40 dark:bg-black/40 border border-orange-200 dark:border-white/20 text-zinc-800 dark:text-white font-bold rounded-full transition-all backdrop-blur-lg hover:bg-white/10 group shadow-xl text-base md:text-lg"
          >
            Explore Horoscope 
            <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
          </button>
        </div>
      </div>
      
      {/* Scroll Indicator - Hidden on very small heights */}
      <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 opacity-40">
        <div className="text-[8px] md:text-[10px] tracking-[0.3em] uppercase text-zinc-500 dark:text-zinc-400">Scroll to Explore</div>
        <div className="w-px h-8 md:h-12 bg-gradient-to-b from-orange-500 to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
