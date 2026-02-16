
import React from 'react';
import { Moon, Sparkles, Heart, Sun, BookOpen } from 'lucide-react';
import { SERVICES } from '../constants';

const iconMap: Record<string, React.ReactNode> = {
  Moon: <Moon className="w-8 h-8" />,
  Sparkles: <Sparkles className="w-8 h-8" />,
  Heart: <Heart className="w-8 h-8" />,
  Sun: <Sun className="w-8 h-8" />,
  BookOpen: <BookOpen className="w-8 h-8" />
};

const Services: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-zinc-50/50 dark:bg-[#0b0b0b] transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-mystic text-4xl md:text-5xl mb-4 text-zinc-900 dark:text-white">Cosmic Services</h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto">Precision analysis of celestial movements tailored to your personal growth.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="group relative p-8 bg-white dark:bg-black border border-zinc-100 dark:border-white/10 rounded-3xl transition-all duration-500 hover:border-orange-200 dark:hover:border-orange-500/30 hover:shadow-xl dark:hover:shadow-none hover:-translate-y-2"
            >
              <div className="relative z-10">
                <div className="w-16 h-16 mb-6 flex items-center justify-center bg-orange-50 dark:bg-orange-500/10 border border-orange-100 dark:border-orange-500/20 rounded-2xl text-orange-500 group-hover:bg-orange-500 group-hover:text-white dark:group-hover:text-black transition-all duration-300">
                  {iconMap[service.icon]}
                </div>
                <h3 className="font-mystic text-xl mb-3 text-zinc-900 dark:text-white">{service.title}</h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed mb-6">{service.description}</p>
                <div className="text-orange-600 dark:text-orange-500 font-bold text-lg">{service.price === 0 ? 'FREE' : `$${service.price}`}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
