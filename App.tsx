import React, { useState, useEffect } from 'react';
import { Star, MapPin, Clock, ArrowRight, Flame } from 'lucide-react';
import { RESTAURANT_INFO, BACKGROUND_IMAGE } from './constants';
import { InfoCard } from './components/InfoCard';
import { Navbar } from './components/Navbar';

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    // Simulate initial mounting animation
    setIsLoaded(true);
    
    // Preload image
    const img = new Image();
    img.src = BACKGROUND_IMAGE;
    img.onload = () => setImageLoaded(true);
  }, []);

  const handleMenuClick = () => {
    console.log("Navigating to menu...");
    alert("Redirecionando para o cardápio digital...");
  };

  const yearsActive = new Date().getFullYear() - RESTAURANT_INFO.foundedYear;

  return (
    <div className="relative h-screen w-full overflow-hidden bg-brand-dark selection:bg-brand-orange selection:text-white">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className={`absolute inset-0 bg-cover bg-center transition-transform duration-[20s] ease-in-out ${imageLoaded ? 'scale-110' : 'scale-100'}`}
          style={{ 
            backgroundImage: `url(${BACKGROUND_IMAGE})`,
            opacity: imageLoaded ? 1 : 0,
            transition: 'opacity 1s ease-out, transform 20s ease-out'
          }}
        />
        {/* Gradient Overlays for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-transparent" />
      </div>

      <Navbar />

      {/* Main Content */}
      <main className="relative z-10 h-full flex flex-col justify-end pb-12 px-6 md:px-16 max-w-7xl mx-auto">
        
        {/* Hero Text Section */}
        <div className={`transition-all duration-1000 transform ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          
          <div className="flex items-center gap-2 mb-4">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-brand-orange/20 text-brand-orange">
              <Flame size={18} className="animate-pulse-slow" />
            </span>
            <span className="text-brand-orange font-bold uppercase tracking-widest text-sm">
              Desde {RESTAURANT_INFO.foundedYear}
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-6 leading-[0.9]">
            {RESTAURANT_INFO.name.split(' ')[0]} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-amber-500">
              {RESTAURANT_INFO.name.split(' ')[1]}
            </span>
          </h1>

          <p className="text-gray-300 text-lg md:text-xl max-w-xl mb-10 font-light leading-relaxed border-l-4 border-brand-orange pl-4">
            {RESTAURANT_INFO.tagline} Ingredientes selecionados, 
            carne fresca moída todo dia e o ponto perfeito que você respeita.
          </p>

          {/* CTA Button */}
          <div className="mb-16">
            <button 
              onClick={handleMenuClick}
              className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-brand-orange text-white text-lg font-bold uppercase tracking-wide rounded-full overflow-hidden transition-all duration-300 hover:bg-orange-600 hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(249,115,22,0.6)] focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 focus:ring-offset-black"
            >
              <span className="relative z-10">Entrar no Cardápio</span>
              <ArrowRight className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
              
              {/* Shine effect */}
              <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-0" />
            </button>
          </div>
        </div>

        {/* Info/Stats Strip - Glassmorphism */}
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 w-full glass-panel rounded-2xl p-4 transition-all duration-1000 delay-300 transform ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
          
          <InfoCard 
            icon={Star}
            title={`${RESTAURANT_INFO.rating}/5.0`}
            subtitle={`Baseado em ${RESTAURANT_INFO.reviewCount} avaliações`}
            delay={400}
          />
          
          <InfoCard 
            icon={Clock}
            title={`${yearsActive} Anos`}
            subtitle="De pura tradição e sabor"
            delay={500}
          />

          <InfoCard 
            icon={MapPin}
            title={RESTAURANT_INFO.neighborhood}
            subtitle={RESTAURANT_INFO.address}
            delay={600}
          />
          
        </div>

      </main>
    </div>
  );
}