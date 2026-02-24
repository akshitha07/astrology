
import React, { useState } from 'react';
import { Calendar, Clock, User, Mail, Phone, MessageSquare, Sparkles } from 'lucide-react';
import { SERVICES } from '../constants';
import { BookingDetails } from '../types';

interface BookingFormProps {
  onComplete: (details: BookingDetails) => void;
}

const BookingForm: React.FC<BookingFormProps> = ({ onComplete }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: SERVICES[0].id,
    date: '',
    time: '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete({
      ...formData,
      id: `CEL-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section className="py-24 px-6 min-h-screen">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left Side: Copy */}
        <div className="sticky top-32">
          <h2 className="font-mystic text-5xl mb-8 leading-tight text-zinc-900 dark:text-white">Secure Your Cosmic <span className="text-orange-500">Alignment</span></h2>
          <p className="text-zinc-500 dark:text-zinc-400 text-lg mb-8 leading-relaxed">
            Every moment counts. Our specialists analyze the specific planetary positions relative to your life to provide clarity and peace of mind.
          </p>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-500/20 flex items-center justify-center text-orange-600 dark:text-orange-500 shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold mb-1 text-zinc-800 dark:text-white">Expert Astrologers</h4>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">Over 15 years of cosmic interpretation experience.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-500/20 flex items-center justify-center text-orange-600 dark:text-orange-500 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold mb-1 text-zinc-800 dark:text-white">Timely Guidance</h4>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">Predictive insights to help you navigate future transitions.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="bg-white dark:bg-zinc-900/40 border border-zinc-100 dark:border-white/10 p-8 rounded-[40px] shadow-2xl backdrop-blur-md">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <label className="block">
                <span className="text-zinc-400 text-sm ml-1">Full Name</span>
                <div className="mt-1 relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                  <input
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    type="text"
                    placeholder="Enter your name"
                    className="w-full bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:border-orange-500 outline-none transition-all dark:text-white"
                  />
                </div>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-zinc-400 text-sm ml-1">Email</span>
                  <div className="mt-1 relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                    <input
                      required
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      type="email"
                      placeholder="Email address"
                      className="w-full bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:border-orange-500 outline-none transition-all dark:text-white"
                    />
                  </div>
                </label>
                <label className="block">
                  <span className="text-zinc-400 text-sm ml-1">Phone</span>
                  <div className="mt-1 relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                    <input
                      required
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      type="tel"
                      placeholder="Phone number"
                      className="w-full bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:border-orange-500 outline-none transition-all dark:text-white"
                    />
                  </div>
                </label>
              </div>

              <label className="block">
                <span className="text-zinc-400 text-sm ml-1">Select Service</span>
                <div className="mt-1 relative">
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-white/10 rounded-2xl py-4 px-4 focus:border-orange-500 outline-none transition-all appearance-none dark:text-white"
                  >
                    {SERVICES.map(s => (
                      <option key={s.id} value={s.id}>{s.title} (${s.price})</option>
                    ))}
                  </select>
                </div>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-zinc-400 text-sm ml-1">Preferred Date</span>
                  <div className="mt-1 relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                    <input
                      required
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      type="date"
                      className="w-full bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:border-orange-500 outline-none transition-all dark:text-white"
                    />
                  </div>
                </label>
                <label className="block">
                  <span className="text-zinc-400 text-sm ml-1">Time Slot</span>
                  <div className="mt-1 relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                    <select
                      required
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      className="w-full bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:border-orange-500 outline-none transition-all appearance-none dark:text-white"
                    >
                      <option value="">Select Time</option>
                      <option value="09:00 AM">09:00 AM</option>
                      <option value="11:30 AM">11:30 AM</option>
                      <option value="02:00 PM">02:00 PM</option>
                      <option value="04:30 PM">04:30 PM</option>
                      <option value="07:00 PM">07:00 PM</option>
                    </select>
                  </div>
                </label>
              </div>

              <label className="block">
                <span className="text-zinc-400 text-sm ml-1">Special Notes</span>
                <div className="mt-1 relative">
                  <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-zinc-400" />
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Tell us about your questions..."
                    rows={3}
                    className="w-full bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:border-orange-500 outline-none transition-all resize-none dark:text-white"
                  />
                </div>
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-5 bg-orange-500 hover:bg-orange-600 text-white dark:text-black dark:font-black text-lg rounded-2xl transition-all transform hover:scale-[1.02] shadow-lg shadow-orange-500/30"
            >
              PROCEED TO PAYMENT
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
