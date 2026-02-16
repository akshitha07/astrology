
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Heart, Briefcase, Activity, Moon, Sun, ArrowLeft, Loader2, Calendar, Globe } from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";
import { ZODIAC_SIGNS } from '../constants';

interface HoroscopeSignDetailProps {
  sign: string | null;
  onClose: () => void;
}

interface PredictionContent {
  general: string;
  love: string;
  career: string;
  health: string;
  luckyNumber: string;
  luckyColor: string;
  dateStr: string;
}

const HoroscopeSignDetail: React.FC<HoroscopeSignDetailProps> = ({ sign, onClose }) => {
  const [day, setDay] = useState<'yesterday' | 'today' | 'tomorrow'>('today');
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState<PredictionContent | null>(null);

  const zodiacSign = ZODIAC_SIGNS.find(s => s.name === sign);

  useEffect(() => {
    if (sign) {
      fetchHoroscope();
    }
  }, [sign, day]);

  const fetchHoroscope = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const today = new Date();
      let targetDate = new Date();
      if (day === 'yesterday') targetDate.setDate(today.getDate() - 1);
      if (day === 'tomorrow') targetDate.setDate(today.getDate() + 1);
      
      const dateStr = targetDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

      // Using Google Search to ensure "accurate" predictions as requested
      const prompt = `Perform a Google Search to find the ACTUAL and ACCURATE daily horoscope for ${sign} on ${dateStr}. 
      Based on the latest astrological trends, generate a detailed horoscope including:
      1. General outlook for the day
      2. Love and relationships advice
      3. Career and finances forecast
      4. Health and wellness tips
      5. Lucky number for this specific day
      6. Lucky color for this specific day
      
      Tone: Mystical, sophisticated, and insightful. 
      Format: JSON.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              general: { type: Type.STRING },
              love: { type: Type.STRING },
              career: { type: Type.STRING },
              health: { type: Type.STRING },
              luckyNumber: { type: Type.STRING },
              luckyColor: { type: Type.STRING }
            },
            required: ["general", "love", "career", "health", "luckyNumber", "luckyColor"]
          }
        }
      });

      const data = JSON.parse(response.text || "{}");
      setPrediction({ ...data, dateStr });
    } catch (error) {
      console.error("Cosmic alignment error:", error);
      setPrediction({
        general: "The celestial bodies are in a complex transition. Focus on grounding yourself today. External data streams are currently clouded, but your inner intuition remains clear.",
        love: "Communication is key. Reach out to someone you've been thinking about.",
        career: "A new opportunity may arise from an unexpected source. Be vigilant.",
        health: "Pay attention to your sleep cycle. Rest is as productive as work.",
        luckyNumber: "7",
        luckyColor: "Royal Blue",
        dateStr: "Celestial Current"
      });
    } finally {
      setLoading(false);
    }
  };

  if (!sign) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 md:p-4">
      <AnimatePresence>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/95 backdrop-blur-2xl" 
          onClick={onClose}
        />
        
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 30 }}
          className="relative w-full max-w-5xl max-h-[90vh] bg-zinc-950 border border-orange-500/20 rounded-[30px] md:rounded-[40px] shadow-[0_0_100px_rgba(255,122,0,0.15)] overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="p-4 md:p-8 border-b border-white/5 flex flex-col md:flex-row items-center justify-between sticky top-0 bg-zinc-950/90 backdrop-blur-md z-20 gap-4">
            <div className="flex items-center gap-4 md:gap-6 w-full md:w-auto">
              <button onClick={onClose} className="p-2 md:p-3 rounded-full bg-white/5 hover:bg-orange-500/20 text-white transition-all group border border-white/10 shrink-0">
                <ArrowLeft className="w-4 h-4 md:w-5 md:h-5 group-hover:-translate-x-1 transition-transform" />
              </button>
              <div className="flex items-center gap-3 md:gap-4 overflow-hidden">
                <span className="text-4xl md:text-6xl text-orange-500 drop-shadow-[0_0_15px_rgba(255,122,0,0.3)] shrink-0">{zodiacSign?.icon}</span>
                <div className="min-w-0">
                  <h2 className="font-mystic text-2xl md:text-4xl text-white tracking-widest truncate">{sign}</h2>
                  <p className="text-zinc-500 uppercase tracking-tighter text-[8px] md:text-xs truncate">{zodiacSign?.date}</p>
                </div>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-3 bg-orange-500/5 px-4 py-2 rounded-full border border-orange-500/20">
              <Globe className="w-4 h-4 text-orange-500 animate-pulse" />
              <span className="text-[10px] uppercase tracking-widest font-black text-orange-500">Live Cosmic Grounding</span>
            </div>
            
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 md:static p-2 md:p-3 rounded-full bg-white/5 hover:bg-red-500/20 text-white/50 hover:text-red-500 transition-all border border-white/10"
            >
              <X className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
            {/* Day Selector */}
            <div className="flex justify-center mb-8 md:mb-12">
              <div className="inline-flex p-1 bg-white/5 border border-white/10 rounded-xl md:rounded-2xl backdrop-blur-xl">
                {(['yesterday', 'today', 'tomorrow'] as const).map((d) => (
                  <button
                    key={d}
                    onClick={() => setDay(d)}
                    className={`px-4 sm:px-8 py-2 md:py-3 rounded-lg md:rounded-xl text-[10px] md:text-xs font-black uppercase tracking-widest transition-all ${day === d ? 'bg-orange-500 text-black shadow-lg shadow-orange-500/20' : 'text-zinc-500 hover:text-white'}`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-20 md:py-32 flex flex-col items-center justify-center text-center"
                >
                  <div className="relative w-24 h-24 md:w-32 md:h-32 mb-8">
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 border-t-2 border-orange-500 rounded-full shadow-[0_0_20px_rgba(255,122,0,0.2)]"
                    />
                    <Loader2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 text-orange-500 animate-spin" />
                  </div>
                  <h3 className="font-mystic text-xl md:text-2xl text-white mb-4 tracking-[0.2em]">Searching the Heavens</h3>
                  <p className="text-zinc-500 italic text-xs md:text-sm max-w-xs mx-auto">
                    "Syncing with planetary transits for {prediction?.dateStr || 'the selected day'}..."
                  </p>
                </motion.div>
              ) : prediction ? (
                <motion.div 
                  key="content"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-8 md:space-y-10"
                >
                  <div className="text-center mb-4 md:mb-8">
                    <span className="text-orange-500 text-[8px] md:text-xs font-black tracking-[0.4em] uppercase">{prediction.dateStr}</span>
                  </div>

                  {/* General Outlook Card */}
                  <div className="relative p-6 md:p-10 bg-white/5 border border-white/10 rounded-2xl md:rounded-[40px] overflow-hidden group">
                     <div className="absolute top-0 right-0 w-48 h-48 md:w-64 md:h-64 bg-orange-500/5 blur-[80px] md:blur-[100px] -translate-y-1/2 translate-x-1/2" />
                     <h3 className="font-mystic text-2xl md:text-3xl text-orange-500 mb-6 md:mb-8 flex items-center gap-3 md:gap-4">
                       <Sparkles className="w-6 h-6 md:w-8 md:h-8" /> General Outlook
                     </h3>
                     <p className="text-white text-lg md:text-2xl leading-relaxed font-light italic opacity-90 first-letter:text-4xl md:first-letter:text-5xl first-letter:font-mystic first-letter:text-orange-500 first-letter:mr-2 md:first-letter:mr-3 first-letter:float-left">
                       {prediction.general}
                     </p>
                  </div>

                  {/* Detailed Sections */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {[
                      { title: 'Love', icon: <Heart className="w-5 h-5 md:w-6 md:h-6" />, content: prediction.love },
                      { title: 'Career', icon: <Briefcase className="w-5 h-5 md:w-6 md:h-6" />, content: prediction.career },
                      { title: 'Health', icon: <Activity className="w-5 h-5 md:w-6 md:h-6" />, content: prediction.health }
                    ].map((sec) => (
                      <div key={sec.title} className="p-6 md:p-8 bg-white/5 border border-white/10 rounded-2xl md:rounded-[32px] hover:border-orange-500/30 transition-all hover:bg-orange-500/[0.02]">
                        <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
                          <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-500 border border-orange-500/20">
                            {sec.icon}
                          </div>
                          <h4 className="font-mystic text-lg md:text-xl text-white">{sec.title}</h4>
                        </div>
                        <p className="text-zinc-400 leading-relaxed italic text-xs md:text-sm">"{sec.content}"</p>
                      </div>
                    ))}
                  </div>

                  {/* Lucky Stats */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                    <div className="p-6 md:p-8 bg-gradient-to-r from-orange-500/10 to-transparent border border-orange-500/20 rounded-2xl md:rounded-[32px] flex items-center justify-between group">
                       <div>
                         <div className="text-[8px] md:text-[10px] uppercase tracking-[0.3em] text-zinc-500 mb-1 md:mb-2">Lucky Number</div>
                         <div className="text-3xl md:text-4xl font-mystic text-white group-hover:text-orange-500 transition-colors">{prediction.luckyNumber}</div>
                       </div>
                       <Moon className="w-6 h-6 md:w-8 md:h-8 text-orange-500/30" />
                    </div>
                    <div className="p-6 md:p-8 bg-gradient-to-r from-orange-500/10 to-transparent border border-orange-500/20 rounded-2xl md:rounded-[32px] flex items-center justify-between group">
                       <div>
                         <div className="text-[8px] md:text-[10px] uppercase tracking-[0.3em] text-zinc-500 mb-1 md:mb-2">Lucky Color</div>
                         <div className="text-xl md:text-2xl font-mystic text-white group-hover:text-orange-500 transition-colors">{prediction.luckyColor}</div>
                       </div>
                       <Sun className="w-6 h-6 md:w-8 md:h-8 text-orange-500/30" />
                    </div>
                  </div>

                  <div className="pt-8 md:pt-12 text-center border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
                    <button 
                      onClick={onClose}
                      className="w-full sm:w-auto px-8 md:px-10 py-3 md:py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl md:rounded-2xl transition-all border border-white/10 text-sm md:text-base"
                    >
                      Close Astral View
                    </button>
                    <button 
                      className="w-full sm:w-auto px-8 md:px-10 py-3 md:py-4 bg-orange-500 hover:bg-orange-600 text-black font-black rounded-xl md:rounded-2xl transition-all shadow-xl shadow-orange-500/30 text-sm md:text-base"
                    >
                      Share Your Fate
                    </button>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </motion.div>
      </AnimatePresence>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        @media (min-width: 768px) {
          .custom-scrollbar::-webkit-scrollbar {
            width: 6px;
          }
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

export default HoroscopeSignDetail;
