
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import HoroscopeSection from './components/HoroscopeSection';
import BookingForm from './components/BookingForm';
import PaymentGateway from './components/PaymentGateway';
import SuccessScreen from './components/SuccessScreen';
import StarBackground from './components/StarBackground';
import Journal from './components/Journal';
import HoroscopeAIModal from './components/HoroscopeAIModal';
import { CATEGORIES, TESTIMONIALS } from './constants';
import { ViewState, BookingDetails } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('HOME');
  const [booking, setBooking] = useState<BookingDetails | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [isHoroscopeModalOpen, setIsHoroscopeModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleBookingComplete = (details: BookingDetails) => {
    setBooking(details);
    setView('PAYMENT');
  };

  const handlePaymentSuccess = () => {
    setView('SUCCESS');
  };

  const reset = () => {
    setBooking(null);
    setView('HOME');
  };

  return (
    <div className={`${theme === 'dark' ? 'dark' : ''}`}>
      <div className="min-h-screen transition-colors duration-500 bg-white dark:bg-[#0b0b0b] text-zinc-900 dark:text-white relative font-sans">
        <StarBackground theme={theme} />
        <Navbar 
          onNavigate={(v) => setView(v)} 
          theme={theme} 
          onToggleTheme={toggleTheme} 
        />
        
        {view === 'HOME' && (
          <main>
            <Hero 
              onBookingClick={() => setView('BOOKING')} 
              onHoroscopeClick={() => setIsHoroscopeModalOpen(true)}
            />
            
            {/* About / Categories Section */}
            <section className="py-24 px-6 max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {CATEGORIES.map((cat, i) => (
                  <div key={i} className="group p-8 rounded-3xl bg-white dark:bg-zinc-900/30 border border-zinc-100 dark:border-white/5 hover:border-orange-200 dark:hover:border-orange-500/30 transition-all shadow-sm dark:shadow-none hover:shadow-md">
                    <div className="w-12 h-12 bg-orange-50 dark:bg-black rounded-xl flex items-center justify-center mb-4 text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all shadow-sm">
                      {cat.icon}
                    </div>
                    <h3 className="font-mystic text-lg mb-2 text-zinc-900 dark:text-white">{cat.title}</h3>
                    <p className="text-zinc-500 dark:text-zinc-400 text-sm">{cat.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <HoroscopeSection />

            <Services />

            {/* Testimonials */}
            <section className="py-24 px-6 bg-zinc-50/80 dark:bg-zinc-900/20 backdrop-blur-sm border-y border-zinc-100 dark:border-white/5">
              <div className="max-w-7xl mx-auto">
                <h2 className="font-mystic text-4xl text-center mb-16 text-zinc-900 dark:text-white">Blessed By The Stars</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {TESTIMONIALS.map((t, i) => (
                    <div key={i} className="p-8 bg-white dark:bg-black border border-zinc-100 dark:border-white/10 rounded-3xl flex flex-col items-center text-center shadow-sm dark:shadow-none hover:shadow-md transition-shadow">
                      <img src={t.avatar} className="w-16 h-16 rounded-full mb-6 border-2 border-orange-100 dark:border-orange-500/20 p-1" alt={t.name} />
                      <p className="text-zinc-500 dark:text-zinc-400 italic mb-6 leading-relaxed">"{t.text}"</p>
                      <div className="mt-auto">
                        <div className="font-bold text-zinc-900 dark:text-white">{t.name}</div>
                        <div className="text-xs text-orange-500 uppercase tracking-widest font-semibold">{t.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* CTA Footer Section with Cosmic Texture - Orange and Blue Starry Theme */}
            <section className="py-32 px-6 text-center">
              <div className="max-w-4xl mx-auto p-16 rounded-[60px] border border-orange-500/30 shadow-[0_20px_50px_rgba(255,122,0,0.2)] relative overflow-hidden group bg-gradient-to-br from-[#001529] via-[#003366] to-[#ff7a00]">
                 
                 {/* Decorative background stars (Small glowing stars) */}
                 <div className="absolute inset-0 pointer-events-none opacity-40">
                    {[...Array(40)].map((_, i) => (
                      <div 
                        key={i}
                        className="absolute bg-white rounded-full animate-pulse"
                        style={{
                          top: `${Math.random() * 100}%`,
                          left: `${Math.random() * 100}%`,
                          width: `${Math.random() * 3}px`,
                          height: `${Math.random() * 3}px`,
                          animationDelay: `${Math.random() * 5}s`,
                          animationDuration: `${2 + Math.random() * 3}s`
                        }}
                      />
                    ))}
                 </div>

                 {/* Decorative background imagery (Cosmic wheel with blue/orange tint) */}
                 <div className="absolute inset-0 opacity-20 pointer-events-none transition-opacity duration-1000">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] animate-rotate-slow">
                      <svg viewBox="0 0 100 100" className="w-full h-full text-white/30">
                        <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.1" strokeDasharray="0.5 2" />
                        <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="0.05" />
                        {[...Array(24)].map((_, i) => (
                           <line key={i} x1="50" y1="10" x2="50" y2="15" transform={`rotate(${i * 15} 50 50)`} stroke="currentColor" strokeWidth="0.1" />
                        ))}
                      </svg>
                    </div>
                 </div>

                 {/* Glowing accents */}
                 <div className="relative z-10">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-400/20 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-orange-400/20 blur-[100px] rounded-full -translate-x-1/2 translate-y-1/2" />
                    
                    <h2 className="font-mystic text-5xl mb-8 leading-tight text-white drop-shadow-2xl">Your Destiny Awaits</h2>
                    <p className="text-blue-100/80 mb-10 text-lg font-medium">Don't leave your path to chance. Harness the wisdom of the ancients with professional guidance across the cosmic blue and orange horizons.</p>
                    
                    <button 
                     onClick={() => setView('BOOKING')}
                     className="px-12 py-5 bg-white text-[#001529] font-black text-xl rounded-full transition-all hover:scale-105 shadow-2xl hover:shadow-orange-500/50 hover:bg-orange-50"
                    >
                      Book Your Session Now
                    </button>
                 </div>
              </div>
            </section>
          </main>
        )}

        <HoroscopeAIModal 
          isOpen={isHoroscopeModalOpen} 
          onClose={() => setIsHoroscopeModalOpen(false)} 
        />

        {view === 'JOURNAL' && (
          <Journal />
        )}

        {view === 'BOOKING' && (
          <BookingForm onComplete={handleBookingComplete} />
        )}

        {view === 'PAYMENT' && booking && (
          <PaymentGateway booking={booking} onSuccess={handlePaymentSuccess} />
        )}

        {view === 'SUCCESS' && booking && (
          <SuccessScreen booking={booking} onClose={reset} />
        )}

        <footer className="py-12 border-t border-zinc-100 dark:border-white/5 px-6 bg-white/50 dark:bg-black/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
              </div>
              <span className="font-mystic text-xl tracking-widest text-zinc-900 dark:text-white">CELESTIAL</span>
            </div>
            <div className="text-zinc-400 dark:text-zinc-500 text-xs tracking-widest uppercase font-medium">
              © 2024 Celestial Arts. Guided by the Heavens.
            </div>
            <div className="flex gap-6 text-zinc-500 text-sm">
              <button onClick={() => setView('HOME')} className="hover:text-orange-500 transition-colors">Home</button>
              <button onClick={() => setView('JOURNAL')} className="hover:text-orange-500 transition-colors">Journal</button>
              <button className="hover:text-orange-500 transition-colors">Contact Us</button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
