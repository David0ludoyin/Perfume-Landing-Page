import React, { useState, useEffect } from 'react';
import { Heart, Instagram, Facebook, Twitter, Mail, MapPin, Phone, Clock, Send, Sparkles, Star, ChevronRight } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleSubscribe = () => {
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-12 sm:py-16 relative overflow-hidden">
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(5deg); }
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        @keyframes glow-pulse {
          0%, 100% { box-shadow: 0 0 20px rgba(236, 72, 153, 0.3); }
          50% { box-shadow: 0 0 40px rgba(236, 72, 153, 0.6), 0 0 60px rgba(147, 51, 234, 0.3); }
        }
        
        @keyframes slide-in-up {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes bounce-in {
          0% { transform: scale(0); opacity: 0; }
          50% { transform: scale(1.1); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        
        @keyframes sparkle {
          0%, 100% { opacity: 0; transform: rotate(0deg) scale(0); }
          50% { opacity: 1; transform: rotate(180deg) scale(1); }
        }
        
        @keyframes wave {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(5deg); }
          75% { transform: rotate(-5deg); }
        }
        
        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        .animate-float { animation: float 3s infinite ease-in-out; }
        .animate-glow-pulse { animation: glow-pulse 2s infinite ease-in-out; }
        .animate-slide-in-up { animation: slide-in-up 0.6s ease-out; }
        .animate-bounce-in { animation: bounce-in 0.8s ease-out; }
        .animate-sparkle { animation: sparkle 2s infinite ease-in-out; }
        .animate-wave { animation: wave 2s infinite ease-in-out; }
        .animate-gradient-shift { 
          background-size: 200% 200%;
          animation: gradient-shift 3s ease infinite;
        }
        
        .animation-delay-200 { animation-delay: 0.2s; }
        .animation-delay-400 { animation-delay: 0.4s; }
        .animation-delay-600 { animation-delay: 0.6s; }
        .animation-delay-800 { animation-delay: 0.8s; }
        .animation-delay-1000 { animation-delay: 1s; }
        .animation-delay-1200 { animation-delay: 1.2s; }
        
        .shimmer-effect {
          position: relative;
          overflow: hidden;
        }
        
        .shimmer-effect::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
          animation: shimmer 3s infinite;
        }
        
        .glass-effect {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .hover-lift {
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        
        .hover-lift:hover {
          transform: translateY(-2px) scale(1.05);
        }
        
        .text-gradient {
          background: linear-gradient(45deg, #ec4899, #8b5cf6);
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        
        .floating-orb {
          position: absolute;
          border-radius: 50%;
          background: linear-gradient(45deg, rgba(236, 72, 153, 0.3), rgba(139, 92, 246, 0.3));
          filter: blur(1px);
          animation: float 6s infinite ease-in-out;
        }
      `}</style>

      {/* Enhanced Background with Floating Orbs */}
      <div className="absolute inset-0">
        <div 
          className="floating-orb w-32 h-32"
          style={{
            top: '10%',
            left: '5%',
            animationDelay: '0s',
            transform: `translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.01}px)`
          }}
        ></div>
        <div 
          className="floating-orb w-24 h-24"
          style={{
            top: '60%',
            right: '10%',
            animationDelay: '-2s',
            transform: `translate(${mousePosition.x * -0.008}px, ${mousePosition.y * -0.008}px)`
          }}
        ></div>
        <div 
          className="floating-orb w-16 h-16"
          style={{
            bottom: '20%',
            left: '30%',
            animationDelay: '-4s',
            transform: `translate(${mousePosition.x * 0.005}px, ${mousePosition.y * 0.005}px)`
          }}
        ></div>
      </div>

      {/* Enhanced Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M30 30c0-8.3-6.7-15-15-15s-15 6.7-15 15 6.7 15 15 15 15-6.7 15-15zm15 0c0-8.3-6.7-15-15-15s-15 6.7-15 15 6.7 15 15 15 15-6.7 15-15z'/%3E%3Ccircle cx='15' cy='15' r='2'/%3E%3Ccircle cx='45' cy='45' r='2'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px',
          animation: 'float 20s infinite linear'
        }}></div>
      </div>

      {/* Floating Sparkles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <Star
            key={i}
            className={`absolute w-3 h-3 text-pink-400/30 animate-sparkle animation-delay-${i * 200}`}
            style={{
              top: `${10 + Math.random() * 80}%`,
              left: `${10 + Math.random() * 80}%`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8 sm:mb-12">
          
          {/* Enhanced Brand Section */}
          <div className="lg:col-span-2 animate-slide-in-up">
            <div className="flex items-center space-x-3 mb-4 sm:mb-6 hover-lift">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full animate-glow-pulse"></div>
                <Sparkles className="absolute inset-0 w-10 h-10 text-white/50 animate-sparkle" />
              </div>
              <span className="text-2xl sm:text-3xl font-bold text-gradient">GlowSkin</span>
            </div>
            
            <p className="text-gray-300 mb-6 sm:mb-8 max-w-md text-sm sm:text-base leading-relaxed">
              Transform your skin with our revolutionary skincare line. 
              Scientifically formulated with natural ingredients for radiant, healthy skin.
            </p>
            
            {/* Enhanced Contact Info */}
            <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 text-sm sm:text-base">
              {[
                { icon: MapPin, text: "123 Beauty Street, Skincare City, SC 12345" },
                { icon: Phone, text: "+1 (555) 123-GLOW" },
                { icon: Clock, text: "Mon-Fri: 9AM-6PM EST" }
              ].map(({ icon: Icon, text }, index) => (
                <div key={text} className={`flex items-center space-x-3 text-gray-300 hover:text-white transition-all duration-300 hover:translate-x-2 animate-slide-in-up animation-delay-${(index + 2) * 200}`}>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500/20 to-purple-600/20 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-pink-400" />
                  </div>
                  <span className="hover:text-pink-300 transition-colors">{text}</span>
                </div>
              ))}
            </div>

            {/* Enhanced Social Icons */}
            <div className="flex space-x-4 animate-slide-in-up animation-delay-800">
              {[
                { icon: Instagram, href: '#', label: 'Instagram', color: 'from-pink-500 to-purple-600' },
                { icon: Facebook, href: '#', label: 'Facebook', color: 'from-blue-500 to-indigo-600' },
                { icon: Twitter, href: '#', label: 'Twitter', color: 'from-blue-400 to-cyan-500' },
                { icon: Mail, href: '#', label: 'Email', color: 'from-green-500 to-teal-600' }
              ].map(({ icon: Icon, href, label, color }) => (
                <a 
                  key={label}
                  href={href} 
                  className={`relative p-3 rounded-full bg-gradient-to-r ${color} opacity-80 hover:opacity-100 transition-all duration-500 hover:scale-125 hover:-translate-y-2 group shimmer-effect`}
                  aria-label={label}
                >
                  <Icon className="w-5 h-5 text-white group-hover:animate-wave" />
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </a>
              ))}
            </div>
          </div>

          {/* Enhanced Quick Links */}
          <div className="animate-slide-in-up animation-delay-400">
            <h3 className="text-lg sm:text-xl font-bold mb-6 text-white flex items-center">
              <span className="text-gradient">Quick Links</span>
              <ChevronRight className="w-4 h-4 ml-2 text-pink-400" />
            </h3>
            <ul className="space-y-3">
              {['Home', 'Products', 'About Us', 'Contact', 'FAQ', 'Blog'].map((link, index) => (
                <li key={link} className={`animate-slide-in-up animation-delay-${600 + index * 100}`}>
                  <a 
                    href="#" 
                    className="text-gray-300 hover:text-pink-300 transition-all duration-300 text-sm sm:text-base hover:translate-x-2 transform inline-flex items-center group"
                  >
                    <ChevronRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Enhanced Customer Care */}
          <div className="animate-slide-in-up animation-delay-600">
            <h3 className="text-lg sm:text-xl font-bold mb-6 text-white flex items-center">
              <span className="text-gradient">Customer Care</span>
              <Heart className="w-4 h-4 ml-2 text-pink-400 animate-pulse" />
            </h3>
            <ul className="space-y-3">
              {['Shipping Info', 'Returns & Exchanges', 'Size Guide', 'Track Order', 'Support Center', 'Live Chat'].map((link, index) => (
                <li key={link} className={`animate-slide-in-up animation-delay-${800 + index * 100}`}>
                  <a 
                    href="#" 
                    className="text-gray-300 hover:text-pink-300 transition-all duration-300 text-sm sm:text-base hover:translate-x-2 transform inline-flex items-center group"
                  >
                    <ChevronRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Enhanced Newsletter Signup */}
        <div className="border-t border-gradient-to-r from-transparent via-gray-700 to-transparent pt-8 mb-8 animate-slide-in-up animation-delay-1000">
          <div className="text-center glass-effect rounded-2xl p-6 sm:p-8 shimmer-effect">
            <div className="flex items-center justify-center mb-4">
              <Mail className="w-6 h-6 text-pink-400 mr-2 animate-float" />
              <h4 className="text-xl sm:text-2xl font-bold text-gradient">Stay Updated</h4>
            </div>
            <p className="text-gray-300 mb-6 text-sm sm:text-base">Get the latest skincare tips and exclusive offers</p>
            
            {!isSubscribed ? (
              <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-3">
                <div className="relative flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="w-full px-4 py-3 rounded-full bg-gray-800/50 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base backdrop-blur-sm"
                  />
                </div>
                <button 
                  onClick={handleSubscribe}
                  className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 text-sm sm:text-base flex items-center justify-center animate-gradient-shift"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Subscribe
                </button>
              </div>
            ) : (
              <div className="max-w-md mx-auto animate-bounce-in">
                <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-400/30 rounded-full p-4 text-white">
                  <div className="flex items-center justify-center space-x-2">
                    <Heart className="w-5 h-5 text-green-400 animate-pulse" />
                    <span className="font-semibold">Thank you for subscribing!</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Enhanced Bottom Bar */}
        <div className="border-t border-gradient-to-r from-transparent via-gray-700 to-transparent pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0 animate-slide-in-up animation-delay-1200">
          <p className="text-gray-400 text-xs sm:text-sm text-center sm:text-left">
            © 2025 Developed By <span className="text-gradient font-semibold">David</span>. All rights reserved. | 
            <a href="#" className="hover:text-pink-300 transition-colors ml-1">Privacy Policy</a> | 
            <a href="#" className="hover:text-pink-300 transition-colors ml-1">Terms of Service</a>
          </p>
          <p className="text-gray-400 text-xs sm:text-sm flex items-center">
            Made with <Heart className="w-4 h-4 text-red-500 mx-2 animate-pulse" /> for beautiful skin
            <Sparkles className="w-3 h-3 text-pink-400 ml-2 animate-sparkle" />
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;