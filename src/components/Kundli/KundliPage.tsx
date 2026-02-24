
import React, { useState } from 'react';
import { User, Calendar, Clock, MapPin, Search, Loader2, Sparkles, BookOpen, ChevronRight, Globe, Table } from 'lucide-react';
import NorthIndianChart, { PlanetPosition } from './NorthIndianChart';

interface KundliData {
  basic: {
    name: string;
    dob: string;
    tob: string;
    pob: string;
    tithi: string;
    nakshatra: string;
    yoga: string;
    karan: string;
    rashi: string;
    lagna: string;
  };
  planets: PlanetPosition[];
  lagnaRashi: number;
}

const KundliPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<KundliData | null>(null);
  const [activeTab, setActiveTab] = useState<'details' | 'charts' | 'planets'>('details');

  const [form, setForm] = useState({
    name: '',
    gender: 'Male',
    dob: '',
    tob: '',
    pob: ''
  });

  const mockFetch = async () => {
    setLoading(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockData: KundliData = {
      basic: {
        name: form.name,
        dob: form.dob,
        tob: form.tob,
        pob: form.pob,
        tithi: "Shukla Ashtami",
        nakshatra: "Pushya",
        yoga: "Siddha",
        karan: "Bava",
        rashi: "Cancer",
        lagna: "Leo"
      },
      lagnaRashi: 5, // Leo
      planets: [
        { name: 'Sun', house: 10, rashi: 2 },
        { name: 'Moo', house: 12, rashi: 4 },
        { name: 'Mar', house: 1, rashi: 5 },
        { name: 'Mer', house: 10, rashi: 2 },
        { name: 'Jup', house: 9, rashi: 1 },
        { name: 'Ven', house: 11, rashi: 3 },
        { name: 'Sat', house: 4, rashi: 8 },
        { name: 'Rah', house: 6, rashi: 10 },
        { name: 'Ket', house: 12, rashi: 4 },
        { name: 'Asc', house: 1, rashi: 5 },
      ]
    };
    
    setData(mockData);
    setLoading(false);
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-zinc-50 dark:bg-black transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-600 dark:text-orange-500 text-xs font-black tracking-widest uppercase mb-6">
            <BookOpen className="w-4 h-4" /> Accurate Vedic Calculations
          </div>
          <h1 className="font-mystic text-5xl md:text-7xl mb-4 text-zinc-900 dark:text-white">Free Online <span className="text-orange-500">Kundli</span></h1>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto">Generate your detailed Vedic birth chart and planetary analysis instantly. Enter your birth details below to start your cosmic journey.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Form Side */}
          <div className="lg:col-span-5 bg-white dark:bg-zinc-900 p-8 rounded-[40px] border border-zinc-100 dark:border-white/10 shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 blur-3xl pointer-events-none" />
             
             <h2 className="font-mystic text-2xl mb-8 text-zinc-900 dark:text-white flex items-center gap-3">
               <User className="text-orange-500" /> Birth Details
             </h2>

             <form onSubmit={(e) => { e.preventDefault(); mockFetch(); }} className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-1">Full Name</label>
                    <div className="relative group">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400 group-focus-within:text-orange-500 transition-colors" />
                      <input 
                        required
                        type="text" 
                        value={form.name}
                        onChange={(e) => setForm({...form, name: e.target.value})}
                        className="w-full bg-zinc-50 dark:bg-black/40 border border-zinc-200 dark:border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-orange-500 dark:text-white transition-all"
                        placeholder="E.g. Aarav Sharma"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-1">Gender</label>
                    <div className="flex p-1 bg-zinc-50 dark:bg-black/40 border border-zinc-200 dark:border-white/10 rounded-2xl">
                      {['Male', 'Female', 'Other'].map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setForm({...form, gender: g})}
                          className={`flex-1 py-3 text-xs font-black rounded-xl transition-all ${form.gender === g ? 'bg-orange-500 text-white shadow-lg' : 'text-zinc-500'}`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-1">Date of Birth</label>
                      <div className="relative group">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                        <input 
                          required
                          type="date" 
                          value={form.dob}
                          onChange={(e) => setForm({...form, dob: e.target.value})}
                          className="w-full bg-zinc-50 dark:bg-black/40 border border-zinc-200 dark:border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-orange-500 dark:text-white transition-all text-sm"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-1">Time of Birth</label>
                      <div className="relative group">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                        <input 
                          required
                          type="time" 
                          value={form.tob}
                          onChange={(e) => setForm({...form, tob: e.target.value})}
                          className="w-full bg-zinc-50 dark:bg-black/40 border border-zinc-200 dark:border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-orange-500 dark:text-white transition-all text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-1">Birth Place</label>
                    <div className="relative group">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400 group-focus-within:text-orange-500 transition-colors" />
                      <input 
                        required
                        type="text" 
                        value={form.pob}
                        onChange={(e) => setForm({...form, pob: e.target.value})}
                        className="w-full bg-zinc-50 dark:bg-black/40 border border-zinc-200 dark:border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-orange-500 dark:text-white transition-all"
                        placeholder="Enter City Name"
                      />
                    </div>
                    <p className="text-[10px] text-zinc-400 mt-2 italic px-2">Searching worldwide locations...</p>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-5 bg-orange-500 hover:bg-orange-600 disabled:bg-zinc-200 dark:disabled:bg-zinc-800 text-white dark:text-black font-black text-lg rounded-2xl transition-all shadow-xl shadow-orange-500/30 flex items-center justify-center gap-3"
                >
                  {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <>GET MY KUNDLI <ChevronRight className="w-5 h-5" /></>}
                </button>
             </form>
          </div>

          {/* Results Side */}
          <div className="lg:col-span-7">
            {data ? (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                {/* Result Tabs */}
                <div className="bg-white dark:bg-zinc-900 rounded-[40px] border border-zinc-100 dark:border-white/10 shadow-xl overflow-hidden">
                  <div className="flex border-b border-zinc-100 dark:border-white/10 bg-zinc-50 dark:bg-black/20">
                    <button 
                      onClick={() => setActiveTab('details')}
                      className={`flex-1 flex items-center justify-center gap-2 py-6 text-xs font-black tracking-widest transition-all ${activeTab === 'details' ? 'text-orange-500 border-b-4 border-orange-500' : 'text-zinc-400 hover:text-zinc-600'}`}
                    >
                      <Globe className="w-4 h-4" /> BASIC DETAILS
                    </button>
                    <button 
                      onClick={() => setActiveTab('charts')}
                      className={`flex-1 flex items-center justify-center gap-2 py-6 text-xs font-black tracking-widest transition-all ${activeTab === 'charts' ? 'text-orange-500 border-b-4 border-orange-500' : 'text-zinc-400 hover:text-zinc-600'}`}
                    >
                      <Sparkles className="w-4 h-4" /> KUNDLI CHARTS
                    </button>
                    <button 
                      onClick={() => setActiveTab('planets')}
                      className={`flex-1 flex items-center justify-center gap-2 py-6 text-xs font-black tracking-widest transition-all ${activeTab === 'planets' ? 'text-orange-500 border-b-4 border-orange-500' : 'text-zinc-400 hover:text-zinc-600'}`}
                    >
                      <Table className="w-4 h-4" /> PLANETARY POSITIONS
                    </button>
                  </div>

                  <div className="p-8">
                    {activeTab === 'details' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-6">
                           <h3 className="font-mystic text-xl text-zinc-900 dark:text-white flex items-center gap-2">
                             <Sparkles className="w-5 h-5 text-orange-500" /> Panchang Details
                           </h3>
                           <div className="space-y-3">
                              {[
                                {label: 'Tithi', value: data.basic.tithi},
                                {label: 'Nakshatra', value: data.basic.nakshatra},
                                {label: 'Yoga', value: data.basic.yoga},
                                {label: 'Karan', value: data.basic.karan},
                              ].map((item) => (
                                <div key={item.label} className="flex justify-between items-center py-3 border-b border-zinc-100 dark:border-white/5">
                                  <span className="text-zinc-500 text-xs font-bold uppercase">{item.label}</span>
                                  <span className="text-zinc-900 dark:text-white font-black">{item.value}</span>
                                </div>
                              ))}
                           </div>
                        </div>
                        <div className="space-y-6">
                           <h3 className="font-mystic text-xl text-zinc-900 dark:text-white flex items-center gap-2">
                             <User className="w-5 h-5 text-orange-500" /> Identity Info
                           </h3>
                           <div className="space-y-3">
                              {[
                                {label: 'Sun Rashi', value: data.basic.rashi},
                                {label: 'Lagna (Ascendant)', value: data.basic.lagna},
                                {label: 'Gender', value: form.gender},
                                {label: 'Birth City', value: data.basic.pob},
                              ].map((item) => (
                                <div key={item.label} className="flex justify-between items-center py-3 border-b border-zinc-100 dark:border-white/5">
                                  <span className="text-zinc-500 text-xs font-bold uppercase">{item.label}</span>
                                  <span className="text-zinc-900 dark:text-white font-black">{item.value}</span>
                                </div>
                              ))}
                           </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'charts' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <NorthIndianChart 
                          title="Lagna (D1) Chart" 
                          planets={data.planets} 
                          ascendantRashi={data.lagnaRashi} 
                        />
                        <NorthIndianChart 
                          title="Navmansha (D9) Chart" 
                          planets={data.planets} 
                          ascendantRashi={(data.lagnaRashi * 9) % 12 || 12} 
                        />
                      </div>
                    )}

                    {activeTab === 'planets' && (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left">
                          <thead>
                            <tr className="border-b border-zinc-100 dark:border-white/10">
                              <th className="py-4 text-[10px] font-black uppercase text-zinc-400 tracking-widest">Planet</th>
                              <th className="py-4 text-[10px] font-black uppercase text-zinc-400 tracking-widest">Sign (Rashi)</th>
                              <th className="py-4 text-[10px] font-black uppercase text-zinc-400 tracking-widest">Degree</th>
                              <th className="py-4 text-[10px] font-black uppercase text-zinc-400 tracking-widest">House</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
                            {data.planets.map((p) => (
                              <tr key={p.name} className="group hover:bg-orange-500/5 transition-colors">
                                <td className="py-4 text-sm font-black text-zinc-900 dark:text-white">{p.name}</td>
                                <td className="py-4 text-sm text-zinc-600 dark:text-zinc-400">{p.rashi}</td>
                                <td className="py-4 text-sm text-zinc-600 dark:text-zinc-400">12° 45' 10"</td>
                                <td className="py-4 text-sm font-bold text-orange-500">{p.house}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-8 bg-orange-500 rounded-[40px] text-black shadow-2xl flex flex-col md:flex-row items-center gap-8">
                  <div className="flex-1">
                    <h3 className="font-mystic text-3xl mb-2">Want a deeper analysis?</h3>
                    <p className="font-medium opacity-80">Talk to our verified astrologers for a complete 1-on-1 reading of your Kundli.</p>
                  </div>
                  <button className="px-10 py-5 bg-black text-white font-black rounded-2xl shadow-xl hover:scale-105 transition-transform shrink-0">
                    TALK TO ASTROLOGER
                  </button>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-zinc-200 dark:border-white/10 rounded-[40px]">
                <div className="w-24 h-24 bg-zinc-100 dark:bg-white/5 rounded-full flex items-center justify-center text-zinc-400 mb-8">
                  <Sparkles className="w-10 h-10" />
                </div>
                <h3 className="font-mystic text-2xl text-zinc-900 dark:text-white mb-4">Your Cosmic Report Awaits</h3>
                <p className="text-zinc-500 max-w-sm">Complete the birth details form to generate your traditional North Indian Kundli and planetary report.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default KundliPage;
