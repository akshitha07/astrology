
import React from 'react';
import { Brain, Sparkles, MessageSquare, Rocket, Compass, Moon, User, Target, Scale, Heart, History } from 'lucide-react';

interface JournalProps {
  onExploreClick?: () => void;
}

const Journal: React.FC<JournalProps> = ({ onExploreClick }) => {
  const benefits = [
    {
      title: "Self-Understanding",
      icon: <User className="w-6 h-6" />,
      desc: "Strengthen self-understanding by uncovering latent personality traits and soul purpose."
    },
    {
      title: "Strategic Planning",
      icon: <Target className="w-6 h-6" />,
      desc: "Helpful for strategic planning by identifying opportune windows for growth and action."
    },
    {
      title: "Decision-Making",
      icon: <Scale className="w-6 h-6" />,
      desc: "Guide better decision-making through awareness of planetary cycles and cosmic timing."
    },
    {
      title: "Emotional Awareness",
      icon: <Heart className="w-6 h-6" />,
      desc: "Improve emotional awareness by understanding the moon's phases and internal rhythms."
    }
  ];

  const aiSections = [
    {
      title: "Artificial Intelligence (AI) Astrology",
      icon: <Brain className="w-8 h-8" />,
      content: "Are you ready to experience astrology powered by modern technology? Welcome to the future of spiritual guidance with our advanced AI-driven astrology platform. Our intelligent system combines ancient astrological knowledge with Artificial Intelligence to deliver highly personalized horoscope insights, smart Kundli generation, and instant astrological guidance.",
      highlight: "By analyzing complex planetary data and time-based calculations, our AI provides accurate predictions tailored specifically to your life journey."
    },
    {
      title: "Consult Trusted Online Astrologers",
      icon: <MessageSquare className="w-8 h-8" />,
      content: "Finding a reliable astrologer online can often feel difficult. Our platform solves this by connecting you with verified and experienced astrology experts. Chat or talk live, receive instant consultations, and get personalized remedies.",
      highlight: "Our specialists in Vedic Astrology, KP System, and Reiki Healing ensure authentic guidance for every seeker."
    },
    {
      title: "A New Era of Digital Astrology",
      icon: <Rocket className="w-8 h-8" />,
      content: "Our platform represents the evolution of astrology in the digital age. Trusted by millions, we continue to innovate by combining advanced technology with timeless spiritual wisdom. We aim to make astrology accessible, accurate, and meaningful for everyone.",
      highlight: "From instant horoscope insights to deep life analysis, we are redefining how astrology is experienced — bringing cosmic guidance closer to you."
    }
  ];

  return (
    <div className="pt-20 min-h-screen">
      {/* What is a Horoscope? Hero Section with The New Image Background */}
      <section className="relative py-32 md:py-48 px-6 overflow-hidden bg-zinc-50 dark:bg-black text-zinc-900 dark:text-white">
        {/* Background Image Container */}
        <div className="absolute inset-0 z-0">
          {/* Main Space Backdrop */}
          <img 
            src="https://images.unsplash.com/photo-1464802686167-b939a6910659?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-20 dark:opacity-60" 
            alt="Deep space"
          />
          
          {/* Ornate Celestial Wheel - Scaled for Journal hero */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] md:w-[1000px] md:h-[1000px] animate-rotate-slow opacity-30 dark:opacity-40 mix-blend-multiply dark:mix-blend-screen pointer-events-none">
            <img 
              src="https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&q=80&w=1200" 
              alt="Celestial Wheel"
              className="w-full h-full object-contain filter hue-rotate-[15deg] brightness-110 dark:brightness-125"
            />
          </div>

          {/* Golden Center Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-orange-500/10 dark:bg-orange-500/20 blur-[100px] md:blur-[150px] rounded-full" />
          
          {/* Overlay Gradients */}
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-50/80 via-transparent to-zinc-50 dark:from-black/80 dark:via-transparent dark:to-[#0b0b0b]" />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <span className="inline-block px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-600 dark:text-orange-500 text-[10px] tracking-[0.3em] uppercase mb-6 md:mb-8 font-bold">
            Celestial Knowledge
          </span>
          <h1 className="font-mystic text-4xl sm:text-6xl md:text-8xl mb-6 md:mb-8 leading-tight animate-[fadeIn_1.5s_ease-out] text-zinc-900 dark:text-white drop-shadow-[0_2px_5px_rgba(0,0,0,0.05)] dark:drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)]">
            What is a <span className="text-orange-500">Horoscope?</span>
          </h1>
          <p className="text-zinc-600 dark:text-zinc-200 text-base md:text-xl max-w-3xl mx-auto leading-relaxed font-light mb-8 md:mb-12 px-4 md:px-0">
            A cosmic map of the stars at the moment of your birth, guiding your unique journey through the universe and unveiling your destiny.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
            <button 
              onClick={onExploreClick}
              className="w-full sm:w-auto px-8 md:px-10 py-4 bg-orange-500 hover:bg-orange-600 text-white dark:text-black font-black rounded-full transition-all hover:scale-105 shadow-2xl shadow-orange-500/40 text-sm md:text-base"
            >
              Explore Your Sign
            </button>
            <button className="w-full sm:w-auto px-8 md:px-10 py-4 border border-orange-200 dark:border-white/30 backdrop-blur-md hover:bg-white/10 text-zinc-800 dark:text-white font-bold rounded-full transition-all text-sm md:text-base">
              View Birth Chart
            </button>
          </div>
        </div>
      </section>

      {/* The Celestial Blueprint Detail Section */}
      <section className="py-16 md:py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="space-y-6 md:space-y-8">
            <div className="flex items-center gap-3 text-orange-500">
              <Sparkles className="w-5 h-5 md:w-6 md:h-6" />
              <h2 className="font-mystic text-2xl md:text-3xl font-bold">The Celestial Blueprint</h2>
            </div>
            <p className="text-zinc-600 dark:text-zinc-400 text-base md:text-lg leading-relaxed">
              A horoscope is an astrological forecast based on the position of planets, the sun, and the moon at a specific moment in time, such as a person's birth. It serves as a symbolic language, mapping the cosmic energies that influence our personality, path, and potential.
            </p>
            <p className="text-zinc-600 dark:text-zinc-400 text-base md:text-lg leading-relaxed">
              By interpreting the angular relationships between celestial bodies, astrologers can gain insights into the various facets of an individual's life—from career trajectories to emotional landscapes and spiritual growth.
            </p>
            <div className="p-6 md:p-8 border border-orange-100 dark:border-orange-500/20 bg-orange-50/30 dark:bg-orange-500/5 rounded-2xl md:rounded-3xl italic text-zinc-800 dark:text-zinc-200 text-lg md:text-xl leading-relaxed">
              "The stars do not compel, they impel. Understanding your horoscope is the first step toward conscious evolution."
            </div>
          </div>

          <div className="relative group mt-8 lg:mt-0">
            <div className="absolute -inset-4 bg-orange-500/10 blur-2xl rounded-full group-hover:bg-orange-500/20 transition-all duration-700" />
            <div className="relative bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-white/10 rounded-[30px] md:rounded-[40px] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1515594016229-850810dbbb7a?auto=format&fit=crop&q=80&w=800" 
                className="w-full h-64 md:h-80 object-cover" 
                alt="Ancient Armillary Sphere"
              />
              <div className="p-6 md:p-10">
                <div className="flex items-center gap-3 text-orange-500 mb-4">
                  <History className="w-5 h-5 md:w-6 md:h-6" />
                  <h3 className="font-mystic text-lg md:text-xl font-bold">Ancient Origins</h3>
                </div>
                <p className="text-sm md:text-base text-zinc-500 dark:text-zinc-400">
                  Horoscopy has its roots in Hellenistic astrology from the 2nd century BCE, blending Babylonian techniques with Egyptian philosophy to create the 12-sign zodiac we use today.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24 px-6 bg-zinc-100/50 dark:bg-black/40 relative overflow-hidden">
        {/* Subtle Decorative Wheel */}
        <div className="absolute bottom-0 right-0 w-64 h-64 md:w-96 md:h-96 opacity-[0.03] dark:opacity-[0.05] pointer-events-none translate-x-1/2 translate-y-1/2">
           <svg viewBox="0 0 100 100" className="w-full h-full text-orange-500 animate-rotate-slow">
             <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1 2" />
           </svg>
        </div>

        <div className="max-w-7xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="font-mystic text-3xl md:text-5xl mb-4 md:mb-6 text-zinc-900 dark:text-white">Benefits of Horoscopes</h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto text-base md:text-lg">
            Discover how cosmic alignment can provide clarity and purpose in your daily life through ancient wisdom.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-7xl mx-auto">
          {benefits.map((benefit, i) => (
            <div key={i} className="p-6 md:p-8 bg-white dark:bg-zinc-900/50 border border-zinc-100 dark:border-white/10 rounded-2xl md:rounded-[32px] hover:border-orange-200 dark:hover:border-orange-500/30 transition-all group shadow-sm dark:shadow-none">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-50 dark:bg-orange-500/10 text-orange-500 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-500 group-hover:text-white transition-all shadow-sm">
                {benefit.icon}
              </div>
              <h3 className="font-mystic text-lg md:text-xl mb-3 md:mb-4 text-zinc-900 dark:text-white">{benefit.title}</h3>
              <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AI Astrology Cards */}
      <section className="py-16 md:py-24 px-6 max-w-7xl mx-auto">
        <header className="text-center mb-12 md:mb-20">
          <h2 className="font-mystic text-3xl md:text-5xl mb-4 md:mb-6 text-zinc-900 dark:text-white">Future of <span className="text-orange-500">Celestial Insight</span></h2>
          <p className="text-zinc-500 dark:text-zinc-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Exploring the intersection of ancient wisdom and modern innovation.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {aiSections.map((section, idx) => (
            <article 
              key={idx}
              className="group relative bg-white dark:bg-zinc-900/40 border border-zinc-100 dark:border-white/5 rounded-3xl md:rounded-[40px] p-6 md:p-8 transition-all duration-500 hover:border-orange-200 dark:hover:border-orange-500/30 hover:shadow-2xl dark:hover:shadow-none"
            >
              <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-orange-500/5 blur-3xl rounded-full group-hover:bg-orange-500/10 transition-colors" />
              
              <div className="relative z-10">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-orange-50 dark:bg-orange-500/10 rounded-xl md:rounded-2xl flex items-center justify-center text-orange-500 mb-6 md:mb-8 transition-transform duration-500 group-hover:scale-110 shadow-sm">
                  {section.icon}
                </div>
                
                <h3 className="font-mystic text-lg md:text-xl mb-3 md:mb-4 text-zinc-900 dark:text-white group-hover:text-orange-500 transition-colors">
                  {section.title}
                </h3>
                
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6 text-xs md:text-sm">
                  {section.content}
                </p>
                
                <div className="p-4 bg-orange-50/50 dark:bg-orange-500/5 border-l-4 border-orange-500 rounded-r-xl md:rounded-r-2xl italic text-zinc-800 dark:text-zinc-300 text-xs md:text-sm">
                  {section.highlight}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Dynamic Quote Section */}
        <div className="mt-16 md:mt-24 text-center py-12 md:py-16 border-t border-zinc-100 dark:border-white/5 px-4 md:px-0">
           <div className="inline-block p-2 bg-orange-50 dark:bg-orange-500/10 rounded-full mb-6">
             <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-orange-500 animate-pulse" />
           </div>
           <blockquote className="font-mystic text-2xl md:text-4xl text-zinc-900 dark:text-white max-w-4xl mx-auto italic">
             "The stars are not just lights in the sky; they are the map of our soul's journey through the infinite."
           </blockquote>
        </div>
      </section>
      
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default Journal;
