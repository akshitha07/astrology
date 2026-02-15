
import React, { useMemo } from 'react';

const ZODIAC_SIGNS = [
  "M12 21l-4.5-4.5 1.41-1.41L12 18.17l3.09-3.09 1.41 1.41L12 21zM12 3l4.5 4.5-1.41 1.41L12 5.83 8.91 8.91 7.5 7.5 12 3z", // Aries (Simplified)
  "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z", // Circle base
  "M12 6a6 6 0 1 0 6 6 6 6 0 0 0-6-6zm0 10a4 4 0 1 1 4-4 4 4 0 0 1-4 4z", // Inner Circle
  "M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z", // Dot
  "M7 7l10 10M17 7L7 17", // Cross
  "M12 3v18M3 12h18" // Cardinal
];

interface StarBackgroundProps {
  theme: 'light' | 'dark';
}

const StarBackground: React.FC<StarBackgroundProps> = ({ theme }) => {
  const stars = useMemo(() => {
    return Array.from({ length: 150 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 2 + 1,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 5
    }));
  }, []);

  const floatingSigns = useMemo(() => {
    return Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      path: ZODIAC_SIGNS[i % ZODIAC_SIGNS.length],
      size: Math.random() * 40 + 60,
      duration: Math.random() * 20 + 20,
      delay: Math.random() * -20,
      rotate: Math.random() * 360
    }));
  }, []);

  const isDark = theme === 'dark';

  return (
    <div className={`fixed inset-0 -z-10 transition-colors duration-1000 overflow-hidden pointer-events-none ${isDark ? 'bg-[#0b0b0b]' : 'bg-[#FCFAF7]'}`}>
      {/* Dynamic Gold Stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className={`absolute rounded-full opacity-0 transition-colors duration-1000 ${isDark ? 'bg-white' : 'bg-orange-400'}`}
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animation: `pulse ${star.duration}s infinite ${star.delay}s`,
            boxShadow: star.size > 2 ? (isDark ? '0 0 10px rgba(255, 255, 255, 0.8)' : '0 0 10px rgba(255, 122, 0, 0.4)') : 'none'
          }}
        />
      ))}

      {/* Floating Zodiac Signs */}
      {floatingSigns.map((sign) => (
        <div
          key={sign.id}
          className="absolute text-orange-500/10 transition-opacity duration-1000"
          style={{
            top: sign.top,
            left: sign.left,
            width: `${sign.size}px`,
            height: `${sign.size}px`,
            animation: `float-slow ${sign.duration}s linear infinite`,
            animationDelay: `${sign.delay}s`,
            transform: `rotate(${sign.rotate}deg)`
          }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
            <path d={sign.path} />
          </svg>
        </div>
      ))}
      
      {/* Background Gradients */}
      <div className={`absolute top-[-20%] left-[-10%] w-[60%] h-[60%] blur-[120px] rounded-full animate-pulse transition-colors duration-1000 ${isDark ? 'bg-orange-900/15' : 'bg-orange-100/40'}`} style={{ animationDuration: '8s' }} />
      <div className={`absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] blur-[120px] rounded-full animate-pulse transition-colors duration-1000 ${isDark ? 'bg-orange-600/10' : 'bg-orange-200/20'}`} style={{ animationDuration: '12s' }} />
      
      {/* Subtle Grid */}
      <div 
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02] transition-opacity duration-1000"
        style={{
          backgroundImage: isDark ? `linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)` : `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
          backgroundSize: '120px 120px'
        }}
      />

      <style>{`
        @keyframes float-slow {
          0% { transform: translate(0, 0) rotate(0deg); opacity: 0; }
          10% { opacity: 0.15; }
          90% { opacity: 0.15; }
          100% { transform: translate(100px, -100px) rotate(360deg); opacity: 0; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0; transform: scale(0.5); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
      `}</style>
    </div>
  );
};

export default StarBackground;
