import { useState, useEffect } from 'react';
import {
  ArrowRight, Shield, Star, Award, TrendingUp, Users,
  Target, Zap, CheckCircle, PlayCircle,
  Instagram, Youtube, Linkedin, Facebook
} from 'lucide-react';

interface HeroProps {
  onNavigate: (page: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const [currentWord, setCurrentWord] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const words = ['Leaders', 'Officers', 'Champions', 'Defenders'];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full overflow-x-hidden">
      <section className="relative min-h-screen bg-gradient-to-br from-navy via-olive to-navy text-white overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-pattern opacity-50"></div>
        <div className="absolute top-20 -left-20 w-64 h-64 md:w-96 md:h-96 bg-gold/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 -right-20 w-72 h-72 md:w-[500px] md:h-[500px] bg-olive/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-[calc(100vh-8rem)]">
            <div className={`space-y-6 md:space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-gold/20 to-olive/20 px-4 md:px-6 py-2.5 md:py-3 rounded-full border border-gold/30 shadow-xl">
                <Shield className="w-4 h-4 md:w-5 md:h-5 text-gold" />
                <span className="text-xs md:text-sm font-bold bg-gradient-to-r from-gold to-olive bg-clip-text text-transparent">
                  India's Most Trusted SSB Academy
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight">
                <span className="block text-white">Where Defence</span>
                <span className="block text-white">Aspirants Transform</span>
                <span className="inline-block mt-2 md:mt-4 text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold to-olive animate-pulse">
                  Into Officers
                </span>
              </h1>
              <p className="text-base md:text-lg lg:text-xl text-slate-300 max-w-xl">
                At <span className="text-gold font-bold">Enlift Hub</span>, we sculpt future officers through
                <span className="text-olive font-semibold"> personalized mentorship</span>,
                comprehensive development, and proven SSB strategies.
              </p>
              <div className="grid grid-cols-2 gap-3 md:gap-4 pt-2">
                {[{ icon: CheckCircle, text: 'Expert Mentorship' }, { icon: Target, text: 'Personalized Training' }, { icon: Zap, text: 'Proven Strategies' }, { icon: Users, text: '3000+ Success Stories' }].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 group">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold/20 to-olive/20 flex items-center justify-center">
                      <item.icon className="w-4 h-4 text-gold" />
                    </div>
                    <span className="text-xs font-semibold text-slate-200">{item.text}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <button
                  onClick={() => { onNavigate('programs'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="bg-gradient-to-r from-gold to-gold text-navy font-bold px-6 py-4 rounded-xl flex items-center gap-2 hover:scale-105"
                >
                  <span>Explore Programs</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a href="#" className="border-2 border-olive text-white px-6 py-4 rounded-xl flex items-center gap-2 hover:bg-olive/10">
                  <PlayCircle className="w-4 h-4" />
                  <span>Watch Success Stories</span>
                </a>
              </div>
              <div className="flex items-center gap-4 pt-6">
                <span className="text-sm text-slate-300 font-semibold">Follow Us:</span>
                <div className="flex gap-3">
                  {[Instagram, Youtube, Linkedin, Facebook].map((Icon, i) => (
                    <a key={i} href="#" className="w-10 h-10 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center hover:scale-110">
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:gap-5">
              {[{ value: '30+', label: 'Officers Recommended' }, { value: '85%', label: 'Interview Success' }, { value: '5+', label: 'Years Excellence' }, { value: '3K+', label: 'Candidates Trained' }].map((stat, i) => (
                <div key={i} className="bg-white/5 p-4 rounded-xl border border-white/20 hover:scale-105 transition">
                  <div className="text-3xl font-black text-gold mb-1">{stat.value}</div>
                  <div className="text-sm text-slate-300">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
      </section>
    </div>
  );
}