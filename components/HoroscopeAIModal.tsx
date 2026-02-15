
import React, { useState, useEffect } from 'react';
import { X, Sparkles, MapPin, Calendar, Clock, User, Loader2, Heart, Briefcase, Activity, Moon, Star, Download, MessageSquare } from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";
import { ZODIAC_SIGNS } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';

interface HoroscopeAIModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface HoroscopeData {
  personality: string;
  career: string;
  love: string;
  emotional: string;
  advice: string;
  sunSign: string;
}

const HoroscopeAIModal: React.FC<HoroscopeAIModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<'form' | 'loading' | 'result'>('form');
  const [details, setDetails] = useState({
    name: '',
    dob: '',
    tob: '',
    pob: '',
    gender: 'Prefer not to say',
    sign: 'Aries'
  });
  const [horoscope, setHoroscope] = useState<HoroscopeData | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setDetails(prev => ({ ...prev, [name]: value }));
  };

  const generateHoroscope = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep('loading');

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Generate a highly personalized, premium, and mystical horoscope for ${details.name} (${details.gender}), born on ${details.dob} at ${details.tob} in ${details.pob}. Their sign is ${details.sign}. Provide deep insights for: personality, career, love, emotional nature, and today's cosmic advice. Respond in JSON format.`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              personality: { type: Type.STRING },
              career: { type: Type.STRING },
              love: { type: Type.STRING },
              emotional: { type: Type.STRING },
              advice: { type: Type.STRING },
              sunSign: { type: Type.STRING }
            },
            required: ["personality", "career", "love", "emotional", "advice", "sunSign"]
          }
        }
      });

      const data = JSON.parse(response.text || "{}");
      setHoroscope(data);
      setStep('result');
    } catch (error) {
      console.error("Celestial alignment failed:", error);
      // Fallback dummy data if AI fails
      setHoroscope({
        personality: "You possess a radiant energy that draws others toward your inner light. Your chart suggests a period of intense creative blooming.",
        career: "Expect a sudden alignment in professional spheres. A project long delayed will find its cosmic rhythm soon.",
        love: "Venus is transiting your house of connections. Open your heart to unexpected conversations; someone from the past may reach out.",
        emotional: "The moon influences your inner tides today. Practice stillness to hear the whispers of your intuition.",
        advice: "Light a candle, set your intentions, and trust that the universe is conspiring for your highest good.",
        sunSign: details.sign
      });
      setStep('result');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/90 backdrop-blur-xl" 
              onClick={onClose}
            />
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-4xl max-h-[90vh] bg-zinc-950 border border-orange-500/30 rounded-[40px] shadow-[0_0_100px_rgba(255,122,0,0.15)] overflow-hidden"
            >
              <button 
                onClick={onClose}
                className="absolute top-6 right-6 p-3 rounded-full bg-white/5 hover:bg-orange-500/20 transition-all text-white/50 hover:text-orange-500 z-50 border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="h-full overflow-y-auto custom-scrollbar">
                {step === 'form' && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-8 md:p-16 relative"
                  >
                    {/* Decorative background for form */}
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] animate-rotate-slow">
                        <img src="astro.jpg" className="w-full h-full object-contain opacity-20" alt="" />
                       </div>
                    </div>

                    <div className="text-center mb-12 relative z-10">
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="w-20 h-20 bg-orange-500/10 rounded-full flex items-center justify-center text-orange-500 mx-auto mb-6 border border-orange-500/30 shadow-[0_0_30px_rgba(255,122,0,0.2)]"
                      >
                        <Sparkles className="w-10 h-10" />
                      </motion.div>
                      <h2 className="font-mystic text-4xl md:text-5xl text-white mb-4">Cosmic Alignment</h2>
                      <p className="text-zinc-400 text-lg">Input your terrestrial origins to unlock celestial wisdom.</p>
                    </div>

                    <form onSubmit={generateHoroscope} className="space-y-8 relative z-10">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-3">
                          <label className="text-[10px] uppercase tracking-[0.3em] text-orange-500/70 font-black ml-1">Full Name</label>
                          <div className="group relative">
                            <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600 group-focus-within:text-orange-500 transition-colors" />
                            <input
                              required
                              name="name"
                              value={details.name}
                              onChange={handleInputChange}
                              className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-4 text-white focus:border-orange-500/50 focus:bg-orange-500/5 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all"
                              placeholder="E.g. Alexander Thorne"
                            />
                          </div>
                        </div>

                        <div className="space-y-3">
                          <label className="text-[10px] uppercase tracking-[0.3em] text-orange-500/70 font-black ml-1">Zodiac Sign</label>
                          <div className="relative">
                            <select
                              name="sign"
                              value={details.sign}
                              onChange={handleInputChange}
                              className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 text-white focus:border-orange-500/50 outline-none transition-all appearance-none cursor-pointer"
                            >
                              {ZODIAC_SIGNS.map(z => (
                                <option key={z.name} value={z.name} className="bg-zinc-900">{z.name}</option>
                              ))}
                            </select>
                            <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-orange-500">
                               <Sparkles className="w-4 h-4" />
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <label className="text-[10px] uppercase tracking-[0.3em] text-orange-500/70 font-black ml-1">Birth Date</label>
                          <div className="group relative">
                            <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600 group-focus-within:text-orange-500 transition-colors" />
                            <input
                              required
                              type="date"
                              name="dob"
                              value={details.dob}
                              onChange={handleInputChange}
                              className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-4 text-white focus:border-orange-500/50 outline-none transition-all"
                            />
                          </div>
                        </div>

                        <div className="space-y-3">
                          <label className="text-[10px] uppercase tracking-[0.3em] text-orange-500/70 font-black ml-1">Birth Time</label>
                          <div className="group relative">
                            <Clock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600 group-focus-within:text-orange-500 transition-colors" />
                            <input
                              required
                              type="time"
                              name="tob"
                              value={details.tob}
                              onChange={handleInputChange}
                              className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-4 text-white focus:border-orange-500/50 outline-none transition-all"
                            />
                          </div>
                        </div>
                        
                        <div className="space-y-3 md:col-span-2">
                          <label className="text-[10px] uppercase tracking-[0.3em] text-orange-500/70 font-black ml-1">Place of Birth</label>
                          <div className="group relative">
                            <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600 group-focus-within:text-orange-500 transition-colors" />
                            <input
                              required
                              name="pob"
                              value={details.pob}
                              onChange={handleInputChange}
                              className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-4 text-white focus:border-orange-500/50 outline-none transition-all"
                              placeholder="City, Country"
                            />
                          </div>
                        </div>

                        <div className="space-y-3 md:col-span-2">
                          <label className="text-[10px] uppercase tracking-[0.3em] text-orange-500/70 font-black ml-1">Gender Expression</label>
                          <div className="flex flex-wrap gap-4">
                            {['Male', 'Female', 'Non-Binary', 'Prefer not to say'].map(g => (
                              <button
                                key={g}
                                type="button"
                                onClick={() => setDetails(prev => ({ ...prev, gender: g }))}
                                className={`flex-1 min-w-[120px] py-4 rounded-xl border transition-all text-sm font-bold ${details.gender === g ? 'bg-orange-500 text-black border-orange-500' : 'bg-white/5 border-white/10 text-zinc-400 hover:border-orange-500/30'}`}
                              >
                                {g}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(255,122,0,0.3)" }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="w-full py-6 bg-orange-500 hover:bg-orange-600 text-black font-black text-xl rounded-2xl transition-all shadow-2xl shadow-orange-500/20"
                      >
                        REVEAL MY COSMIC PATH
                      </motion.button>
                    </form>
                  </motion.div>
                )}

                {step === 'loading' && (
                  <div className="p-20 text-center flex flex-col items-center justify-center min-h-[500px]">
                    <div className="relative w-64 h-64 mb-12">
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0"
                      >
                        <img src="astro.jpg" className="w-full h-full object-contain opacity-50" alt="" />
                      </motion.div>
                      <motion.div 
                        animate={{ rotate: -360 }}
                        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-[-20%] opacity-20 border-[0.5px] border-orange-500 rounded-full border-dashed"
                      />
                      <Loader2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 text-orange-500 animate-spin" />
                    </div>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 1 }}
                    >
                      <h3 className="font-mystic text-3xl text-white mb-6 tracking-widest">Reading the stars...</h3>
                      <p className="text-zinc-500 italic max-w-sm mx-auto leading-relaxed">
                        "Your celestial signature is being mapped across the infinite tapestry of time and space."
                      </p>
                    </motion.div>
                  </div>
                )}

                {step === 'result' && horoscope && (
                  <div className="p-8 md:p-16">
                    <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8 text-center md:text-left border-b border-orange-500/20 pb-10">
                      <div>
                        <motion.div 
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          className="text-orange-500 text-xs font-black tracking-[0.5em] uppercase mb-2"
                        >
                          Birthright Wisdom
                        </motion.div>
                        <motion.h3 
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.1 }}
                          className="font-mystic text-5xl text-white"
                        >
                          {details.name}'s Horoscope
                        </motion.h3>
                        <p className="text-zinc-500 mt-2 font-medium">Born in {details.pob} • {horoscope.sunSign} Sun Sign</p>
                      </div>
                      
                      <motion.div 
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="p-6 bg-white/5 border border-white/10 rounded-3xl text-center min-w-[180px]"
                      >
                        <div className="text-[10px] uppercase tracking-[0.2em] text-orange-500 font-bold mb-1">Celestial Date</div>
                        <div className="text-white font-mystic text-xl">
                          {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
                        </div>
                      </motion.div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                      {[
                        { title: 'Personality Insights', icon: <User className="w-5 h-5" />, content: horoscope.personality, delay: 0.2 },
                        { title: 'Career Guidance', icon: <Briefcase className="w-5 h-5" />, content: horoscope.career, delay: 0.3 },
                        { title: 'Love & Unions', icon: <Heart className="w-5 h-5" />, content: horoscope.love, delay: 0.4 },
                        { title: 'Emotional Nature', icon: <Moon className="w-5 h-5" />, content: horoscope.emotional, delay: 0.5 },
                      ].map((sec, i) => (
                        <motion.div 
                          key={i}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: sec.delay }}
                          className="relative p-8 bg-white/5 border border-white/10 rounded-[32px] hover:border-orange-500/30 transition-all group overflow-hidden"
                        >
                          <div className="absolute -top-4 -right-4 w-24 h-24 bg-orange-500/5 blur-3xl group-hover:bg-orange-500/10 transition-colors" />
                          <div className="flex items-center gap-4 mb-6">
                            <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 border border-orange-500/20">
                              {sec.icon}
                            </div>
                            <h4 className="font-mystic text-xl text-white group-hover:text-orange-500 transition-colors">{sec.title}</h4>
                          </div>
                          <p className="text-zinc-400 leading-relaxed text-sm italic line-clamp-4 hover:line-clamp-none transition-all">
                            "{sec.content}"
                          </p>
                        </motion.div>
                      ))}
                    </div>

                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.7 }}
                      className="relative p-10 bg-orange-500/5 border border-orange-500/30 rounded-[40px] mb-12 overflow-hidden text-center"
                    >
                       <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent" />
                       <Star className="w-8 h-8 text-orange-500 mx-auto mb-6 animate-pulse" />
                       <h4 className="font-mystic text-2xl text-orange-500 mb-4 uppercase tracking-widest">Today's Cosmic Advice</h4>
                       <p className="text-white text-xl md:text-2xl italic leading-relaxed font-light">
                         "{horoscope.advice}"
                       </p>
                    </motion.div>

                    <div className="flex flex-col sm:flex-row gap-6">
                      <button 
                        onClick={() => setStep('form')}
                        className="flex-1 py-5 bg-white/5 hover:bg-white/10 text-white font-bold rounded-2xl transition-all border border-white/10 flex items-center justify-center gap-3"
                      >
                        <Star className="w-5 h-5" /> New Reading
                      </button>
                      <button 
                        className="flex-1 py-5 bg-white/5 hover:bg-white/10 text-white font-bold rounded-2xl transition-all border border-white/10 flex items-center justify-center gap-3"
                      >
                        <Download className="w-5 h-5" /> Save Horoscope
                      </button>
                      <button 
                        onClick={onClose}
                        className="flex-[1.5] py-5 bg-orange-500 hover:bg-orange-600 text-black font-black text-xl rounded-2xl transition-all shadow-xl shadow-orange-500/30"
                      >
                        Book Astrology Consultation
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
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

export default HoroscopeAIModal;
