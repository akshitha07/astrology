
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, MapPin, ArrowRight, ArrowLeft, Sparkles, Loader2, Star } from 'lucide-react';
import { getZodiacSign, ZodiacInfo } from '../utils/zodiacUtils';

interface ExploreSignModalProps {
  isOpen: boolean;
  onClose: () => void;
  onViewHoroscope: (sign: string) => void;
}

const ExploreSignModal: React.FC<ExploreSignModalProps> = ({ isOpen, onClose, onViewHoroscope }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [dob, setDob] = useState('');
  const [tob, setTob] = useState('');
  const [pob, setPob] = useState('');
  const [result, setResult] = useState<ZodiacInfo | null>(null);

  const handleNext = () => {
    if (step === 1 && !dob) return;
    if (step < 3) {
      setStep(step + 1);
    } else {
      calculateResult();
    }
  };

  const calculateResult = () => {
    setLoading(true);
    // Simulate cosmic calculation
    setTimeout(() => {
      const info = getZodiacSign(dob);
      setResult(info);
      setLoading(false);
      setStep(4);
      // Persist to local storage
      localStorage.setItem('user_zodiac', JSON.stringify(info));
    }, 1500);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  if (!isOpen) return null;

  const stepsCount = 3;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/95 backdrop-blur-xl"
          onClick={onClose}
        />

        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-zinc-950 border border-orange-500/20 rounded-3xl md:rounded-[40px] shadow-[0_0_80px_rgba(255,122,0,0.1)] custom-scrollbar"
        >
          {/* Progress Bar (steps 1-3) */}
          {step <= 3 && (
            <div className="absolute top-0 left-0 right-0 h-1 bg-white/5">
              <motion.div 
                className="h-full bg-orange-500 shadow-[0_0_10px_rgba(255,122,0,0.5)]"
                initial={{ width: '0%' }}
                animate={{ width: `${(step / stepsCount) * 100}%` }}
              />
            </div>
          )}

          <button
            onClick={onClose}
            className="absolute top-4 md:top-6 right-4 md:right-6 p-2 rounded-full bg-white/5 hover:bg-orange-500/20 text-zinc-500 hover:text-orange-500 transition-all z-20"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="p-6 md:p-14">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6 md:space-y-8"
                >
                  <div className="text-center">
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-orange-500/10 rounded-2xl flex items-center justify-center text-orange-500 mx-auto mb-4 md:mb-6 border border-orange-500/20">
                      <Calendar className="w-6 h-6 md:w-8 md:h-8" />
                    </div>
                    <h2 className="font-mystic text-2xl md:text-3xl text-white mb-2">When were you born?</h2>
                    <p className="text-sm md:text-base text-zinc-500">Your zodiac sign is determined by the stars at your birth.</p>
                  </div>

                  <div className="space-y-4">
                    <label className="block">
                      <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-orange-500/60 font-black ml-1">Date of Birth</span>
                      <input
                        type="date"
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl md:rounded-2xl py-4 md:py-5 px-5 md:px-6 text-white focus:border-orange-500/50 outline-none transition-all mt-2 text-sm md:text-base"
                      />
                    </label>
                  </div>

                  <button
                    onClick={handleNext}
                    disabled={!dob}
                    className="w-full py-4 md:py-5 bg-orange-500 disabled:opacity-30 disabled:hover:scale-100 hover:bg-orange-600 text-black font-black text-base md:text-lg rounded-xl md:rounded-2xl transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
                  >
                    Continue <ArrowRight className="w-5 h-5" />
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6 md:space-y-8"
                >
                  <div className="text-center">
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-orange-500/10 rounded-2xl flex items-center justify-center text-orange-500 mx-auto mb-4 md:mb-6 border border-orange-500/20">
                      <Clock className="w-6 h-6 md:w-8 md:h-8" />
                    </div>
                    <h2 className="font-mystic text-2xl md:text-3xl text-white mb-2">Time of Birth?</h2>
                    <p className="text-sm md:text-base text-zinc-500">Optional, but increases calculation accuracy.</p>
                  </div>

                  <div className="space-y-4">
                    <label className="block">
                      <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-orange-500/60 font-black ml-1">Time (Optional)</span>
                      <input
                        type="time"
                        value={tob}
                        onChange={(e) => setTob(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl md:rounded-2xl py-4 md:py-5 px-5 md:px-6 text-white focus:border-orange-500/50 outline-none transition-all mt-2 text-sm md:text-base"
                      />
                    </label>
                  </div>

                  <div className="flex flex-col-reverse sm:flex-row gap-3 md:gap-4">
                    <button
                      onClick={handleBack}
                      className="flex-1 py-4 md:py-5 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl md:rounded-2xl transition-all flex items-center justify-center gap-2 text-sm md:text-base"
                    >
                      <ArrowLeft className="w-5 h-5" /> Back
                    </button>
                    <button
                      onClick={handleNext}
                      className="flex-[2] py-4 md:py-5 bg-orange-500 hover:bg-orange-600 text-black font-black text-base md:text-lg rounded-xl md:rounded-2xl transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
                    >
                      Continue <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6 md:space-y-8"
                >
                  <div className="text-center">
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-orange-500/10 rounded-2xl flex items-center justify-center text-orange-500 mx-auto mb-4 md:mb-6 border border-orange-500/20">
                      <MapPin className="w-6 h-6 md:w-8 md:h-8" />
                    </div>
                    <h2 className="font-mystic text-2xl md:text-3xl text-white mb-2">Place of Birth?</h2>
                    <p className="text-sm md:text-base text-zinc-500">Determines your rising sign in future readings.</p>
                  </div>

                  <div className="space-y-4">
                    <label className="block">
                      <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-orange-500/60 font-black ml-1">City, Country</span>
                      <input
                        type="text"
                        value={pob}
                        onChange={(e) => setPob(e.target.value)}
                        placeholder="E.g. London, UK"
                        className="w-full bg-white/5 border border-white/10 rounded-xl md:rounded-2xl py-4 md:py-5 px-5 md:px-6 text-white focus:border-orange-500/50 outline-none transition-all mt-2 text-sm md:text-base"
                      />
                    </label>
                  </div>

                  <div className="flex flex-col-reverse sm:flex-row gap-3 md:gap-4">
                    <button
                      onClick={handleBack}
                      className="flex-1 py-4 md:py-5 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl md:rounded-2xl transition-all flex items-center justify-center gap-2 text-sm md:text-base"
                    >
                      <ArrowLeft className="w-5 h-5" /> Back
                    </button>
                    <button
                      onClick={handleNext}
                      className="flex-[2] py-4 md:py-5 bg-orange-500 hover:bg-orange-600 text-black font-black text-base md:text-lg rounded-xl md:rounded-2xl transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
                    >
                      {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Calculate Sign"}
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 4 && result && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center relative py-2 md:py-4"
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 md:w-64 md:h-64 bg-orange-500/20 blur-[80px] md:blur-[100px] rounded-full z-0 pointer-events-none" />
                  
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="relative z-10"
                  >
                    <div className="text-7xl md:text-9xl text-orange-500 drop-shadow-[0_0_30px_rgba(255,122,0,0.5)] mb-4 md:mb-6">
                      {result.icon}
                    </div>
                    <h2 className="font-mystic text-3xl md:text-5xl text-white mb-2 tracking-widest">{result.name}</h2>
                    <p className="text-orange-500/70 text-[10px] md:text-sm font-black tracking-[0.3em] uppercase mb-6 md:mb-8">{result.dateRange}</p>
                    
                    <div className="p-5 md:p-8 bg-white/5 border border-white/10 rounded-2xl md:rounded-[32px] mb-8 md:mb-10 backdrop-blur-md">
                      <p className="text-zinc-300 italic text-sm md:text-lg leading-relaxed">"{result.description}"</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                      <button
                        onClick={() => onViewHoroscope(result.name)}
                        className="py-4 md:py-5 bg-orange-500 hover:bg-orange-600 text-black font-black rounded-xl md:rounded-2xl transition-all shadow-xl shadow-orange-500/20 flex items-center justify-center gap-2 text-sm md:text-base"
                      >
                        <Sparkles className="w-5 h-5" /> Today's Horoscope
                      </button>
                      <button
                        onClick={onClose}
                        className="py-4 md:py-5 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl md:rounded-2xl transition-all border border-white/10 flex items-center justify-center gap-2 text-sm md:text-base"
                      >
                         Generate Kundli <Star className="w-5 h-5" />
                      </button>
                    </div>
                    
                    <button 
                      onClick={() => setStep(1)}
                      className="mt-6 md:mt-8 text-zinc-500 hover:text-white text-[10px] md:text-xs uppercase tracking-widest font-bold transition-colors"
                    >
                      Start Over
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </AnimatePresence>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 122, 0, 0.2);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 122, 0, 0.4);
        }
      `}</style>
    </div>
  );
};

export default ExploreSignModal;
