import React, { useState } from 'react';
import { Diamond, Zap, Crown, Sparkles, Star, ChevronRight, Award, Gem } from 'lucide-react';

const benefits = [
  {
    icon: Diamond,
    title: "Precious Ingredients",
    description: "Rare botanicals and precious oils sourced from exclusive locations worldwide",
    details: "Hand-selected from over 50 countries",
    color: "from-luxury-gold to-luxury-champagne",
    accent: "luxury-gold"
  },
  {
    icon: Zap,
    title: "Long-Lasting Power",
    description: "Advanced formulation ensures your scent stays vibrant throughout the day",
    details: "Up to 12+ hours of lasting fragrance",
    color: "from-luxury-electric-purple to-luxury-royal-purple",
    accent: "luxury-electric-purple"
  },
  {
    icon: Crown,
    title: "Royal Treatment",
    description: "Experience the luxury and sophistication fit for royalty",
    details: "Crafted by master perfumers",
    color: "from-luxury-rose-gold to-luxury-gold",
    accent: "luxury-rose-gold"
  },
  {
    icon: Sparkles,
    title: "Signature Elegance",
    description: "Create your unique aura with our distinctive fragrance profiles",
    details: "Over 100 unique scent combinations",
    color: "from-luxury-champagne to-luxury-pearl",
    accent: "luxury-champagne"
  }
];

export const BenefitsSection = () => {
  const [activeCard, setActiveCard] = useState(null);

  return (
    <section className="py-32 bg-gradient-to-br from-luxury-deep-purple via-luxury-royal-purple to-luxury-electric-purple relative overflow-hidden">
      {/* Subtle background elements */}
      <div className="absolute inset-0">
        {/* Refined pattern overlay */}
        <div className="absolute inset-0 opacity-5" 
             style={{ 
               backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Cpath d='M40 40c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm20 0c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` 
             }} 
        />
        
        {/* Minimal floating shapes */}
        <div className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-r from-luxury-gold/10 to-luxury-champagne/10 rounded-3xl opacity-60" />
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-gradient-to-r from-luxury-rose-gold/10 to-luxury-gold/10 rounded-full opacity-50" />
        <div className="absolute top-1/2 left-10 w-20 h-20 bg-gradient-to-r from-luxury-champagne/8 to-luxury-pearl/8 rounded-2xl opacity-40" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Refined header section */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Award className="w-6 h-6 text-luxury-gold" />
            <span className="text-luxury-champagne font-medium tracking-wider uppercase text-sm">
              Premium Quality
            </span>
            <Award className="w-6 h-6 text-luxury-gold" />
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 leading-tight">
            The Art of{' '}
            <span className="bg-gradient-to-r from-luxury-champagne via-luxury-gold to-luxury-rose-gold bg-clip-text text-transparent">
              Luxury
            </span>
          </h2>
          
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-8">
            Discover what makes our fragrances the epitome of sophistication and elegance
          </p>
          
          {/* Statistics bar */}
          <div className="flex justify-center items-center gap-8 text-white/60">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-luxury-gold fill-current" />
              <span className="text-sm">4.9/5 Rating</span>
            </div>
            <div className="w-px h-4 bg-white/30" />
            <div className="flex items-center gap-2">
              <Gem className="w-4 h-4 text-luxury-champagne" />
              <span className="text-sm">50K+ Happy Customers</span>
            </div>
          </div>
        </div>

        {/* Refined benefits grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            const isActive = activeCard === index;
            
            return (
              <div
                key={index}
                className="group text-center transform transition-all duration-500 hover:scale-105 cursor-pointer"
                onMouseEnter={() => setActiveCard(index)}
                onMouseLeave={() => setActiveCard(null)}
              >
                <div className="relative">
                  {/* Card container with refined glassmorphism */}
                  <div className={`
                    relative p-8 rounded-3xl backdrop-blur-xl border transition-all duration-500
                    ${isActive 
                      ? 'bg-white/20 border-white/40 shadow-2xl scale-105' 
                      : 'bg-white/10 border-white/20 hover:bg-white/15 hover:border-white/30'
                    }
                  `}>
                    {/* Icon container */}
                    <div className="relative mb-8">
                      {/* Main icon with gradient background */}
                      <div className={`
                        relative w-20 h-20 mx-auto rounded-2xl flex items-center justify-center transition-all duration-500
                        bg-gradient-to-r ${benefit.color} shadow-lg
                        ${isActive ? 'scale-110 shadow-2xl' : 'group-hover:scale-105'}
                      `}>
                        <Icon className="w-10 h-10 text-white" />
                      </div>
                      
                      {/* Subtle glow effect */}
                      <div className={`
                        absolute inset-0 w-20 h-20 mx-auto rounded-2xl transition-all duration-500 blur-md -z-10
                        bg-gradient-to-r ${benefit.color}
                        ${isActive ? 'opacity-40 scale-125' : 'opacity-20 group-hover:opacity-30 group-hover:scale-110'}
                      `} />
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-xl font-bold text-white mb-4 transition-colors duration-300">
                      {benefit.title}
                    </h3>
                    
                    <p className="text-white/70 leading-relaxed mb-4 transition-colors duration-300">
                      {benefit.description}
                    </p>
                    
                    {/* Additional details that appear on hover */}
                    <div className={`
                      overflow-hidden transition-all duration-500
                      ${isActive ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}
                    `}>
                      <div className="border-t border-white/20 pt-4 mt-4">
                        <div className="flex items-center justify-center gap-2 text-luxury-champagne text-sm font-medium">
                          <ChevronRight className="w-4 h-4" />
                          {benefit.details}
                        </div>
                      </div>
                    </div>
                    
                    {/* Hover indicator */}
                    <div className={`
                      absolute bottom-4 left-1/2 transform -translate-x-1/2 transition-all duration-300
                      ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}
                    `}>
                      <div className="flex gap-1">
                        {[...Array(3)].map((_, i) => (
                          <div
                            key={i}
                            className="w-1.5 h-1.5 bg-luxury-gold rounded-full"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Call to action section */}
        <div className="text-center mt-20">
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">Experience the Difference</h3>
            <p className="text-white/70 mb-6">Join thousands who have discovered their signature scent</p>
            <div className="flex justify-center items-center gap-4 text-luxury-champagne">
              <Star className="w-5 h-5 fill-current" />
              <span className="font-medium">"The most luxurious fragrance I've ever owned"</span>
              <Star className="w-5 h-5 fill-current" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;