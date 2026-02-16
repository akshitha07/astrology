
import React from 'react';
import { Sparkles, Moon, Sun, Heart, Briefcase, Activity, Landmark, BookOpen } from 'lucide-react';
import { Service } from './types';

export const SERVICES: Service[] = [
  {
    id: 'kundli',
    title: 'Free Online Kundli',
    description: 'Detailed Vedic birth charts calculated with high precision for self-discovery and timing.',
    price: 0,
    icon: 'BookOpen'
  },
  {
    id: 'tarot',
    title: 'Tarot Reading',
    description: 'Deep intuitive insights into your current path and future possibilities through the sacred Major Arcana.',
    price: 49,
    icon: 'Moon'
  },
  {
    id: 'birth-chart',
    title: 'Birth Chart Analysis',
    description: 'A comprehensive map of the heavens at your birth, revealing your soul purpose and destiny.',
    price: 89,
    icon: 'Sparkles'
  },
  {
    id: 'compatibility',
    title: 'Compatibility Matching',
    description: 'Synastry analysis of two cosmic charts to understand spiritual and emotional alignment.',
    price: 69,
    icon: 'Heart'
  },
  {
    id: 'horoscope',
    title: 'Personal Horoscope',
    description: 'Detailed monthly predictions based on planetary transits specific to your zodiac sign.',
    price: 29,
    icon: 'Sun'
  }
];

export const CATEGORIES = [
  { title: 'Love & Unions', icon: <Heart className="text-orange-500" />, desc: 'Relationship alignment' },
  { title: 'Career & Growth', icon: <Briefcase className="text-orange-500" />, desc: 'Professional path' },
  { title: 'Health & Vitality', icon: <Activity className="text-orange-500" />, desc: 'Holistic wellness' },
  { title: 'Wealth & Assets', icon: <Landmark className="text-orange-500" />, desc: 'Abundance guidance' }
];

export const TESTIMONIALS = [
  {
    name: "Elena Vance",
    role: "Entrepreneur",
    text: "The birth chart reading was life-altering. It explained patterns I've struggled with for years.",
    avatar: "https://picsum.photos/100/100?random=1"
  },
  {
    name: "Marcus Thorne",
    role: "Artist",
    text: "Celestial provides the most accurate tarot insights I've ever experienced. Truly premium service.",
    avatar: "https://picsum.photos/100/100?random=2"
  },
  {
    name: "Sarah Jenkins",
    role: "CEO",
    text: "I consult them for every major business expansion. The timing predictions are eerily precise.",
    avatar: "https://picsum.photos/100/100?random=3"
  }
];

export const ZODIAC_SIGNS = [
  { name: 'Aries', date: 'Mar 21 - Apr 19', icon: '♈' },
  { name: 'Taurus', date: 'Apr 20 - May 20', icon: '♉' },
  { name: 'Gemini', date: 'May 21 - Jun 20', icon: '♊' },
  { name: 'Cancer', date: 'Jun 21 - Jul 22', icon: '♋' },
  { name: 'Leo', date: 'Jul 23 - Aug 22', icon: '♌' },
  { name: 'Virgo', date: 'Aug 23 - Sep 22', icon: '♍' },
  { name: 'Libra', date: 'Sep 23 - Oct 22', icon: '♎' },
  { name: 'Scorpio', date: 'Oct 23 - Nov 21', icon: '♏' },
  { name: 'Sagittarius', date: 'Nov 22 - Dec 21', icon: '♐' },
  { name: 'Capricorn', date: 'Dec 22 - Jan 19', icon: '♑' },
  { name: 'Aquarius', date: 'Jan 20 - Feb 18', icon: '♒' },
  { name: 'Pisces', date: 'Feb 19 - Mar 20', icon: '♓' }
];
