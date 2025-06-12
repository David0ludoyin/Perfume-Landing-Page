import React, { useState, useEffect } from 'react';
import { Mail, Gift, CheckCircle, Sparkles, Star } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (email) {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsLoading(false);
      setIsSubscribed(true);
      setTimeout(() => {
        setIsSubscribed(false);
        setEmail('');
      }, 4000);
    }
  };

  return (
    <section className="relative py-16 sm:py-24 bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-600 overflow-hidden">
      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -20px) scale(1.1); }
          50% { transform: translate(-15px, 15px) scale(0.9); }
          75% { transform: translate(10px, 10px) scale(1.05); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(5deg); }
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(255, 255, 255, 0.3); }
          50% { box-shadow: 0 0 40px rgba(255, 255, 255, 0.5), 0 0 60px rgba(255, 255, 255, 0.2); }
        }
        
        @keyframes sparkle {
          0%, 100% { opacity: 0; transform: rotate(0deg) scale(0); }
          50% { opacity: 1; transform: rotate(180deg) scale(1); }
        }
        
        @keyframes slide-up {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes bounce-in {
          0% { transform: scale(0) rotate(-180deg); opacity: 0; }
          50% { transform: scale(1.2) rotate(-90deg); opacity: 1; }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        
        .animate-blob { animation: blob 8s infinite ease-in-out; }
        .animate-float { animation: float 3s infinite ease-in-out; }
        .animate-pulse-glow { animation: pulse-glow 2s infinite ease-in-out; }
        .animate-sparkle { animation: sparkle 2s infinite ease-in-out; }
        .animate-slide-up { animation: slide-up 0.6s ease-out; }
        .animate-bounce-in { animation: bounce-in 0.8s ease-out; }
        .animation-delay-1000 { animation-delay: 1s; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-3000 { animation-delay: 3s; }
        .animation-delay-4000 { animation-delay: 4s; }
        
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
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          animation: shimmer 3s infinite;
        }
        
        .glass-morphism {
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .magnetic-effect {
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        
        .floating-particles::before,
        .floating-particles::after {
          content: '';
          position: absolute;
          width: 4px;
          height: 4px;
          background: rgba(255, 255, 255, 0.6);
          border-radius: 50%;
          animation: float 4s infinite ease-in-out;
        }
        
        .floating-particles::before {
          top: 10%;
          left: 10%;
          animation-delay: -2s;
        }
        
        .floating-particles::after {
          bottom: 10%;
          right: 10%;
          animation-delay: -1s;
        }
      `}</style>

      {/* Dynamic Background with Mouse Interaction */}
      <div className="absolute inset-0">
        <div 
          className="absolute w-96 h-96 bg-white/10 rounded-full animate-blob blur-xl"
          style={{
            top: '10%',
            left: '5%',
            transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`
          }}
        ></div>
        <div 
          className="absolute w-80 h-80 bg-white/10 rounded-full animate-blob animation-delay-2000 blur-xl"
          style={{
            bottom: '10%',
            right: '5%',
            transform: `translate(${mousePosition.x * -0.015}px, ${mousePosition.y * -0.015}px)`
          }}
        ></div>
        <div 
          className="absolute w-64 h-64 bg-white/5 rounded-full animate-blob animation-delay-4000 blur-xl"
          style={{
            top: '50%',
            left: '25%',
            transform: `translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.01}px)`
          }}
        ></div>
      </div>

      {/* Floating Sparkles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <Star
            key={i}
            className={`absolute w-4 h-4 text-white/40 animate-sparkle animation-delay-${i * 1000}`}
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Enhanced Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-repeat opacity-30" 
             style={{ 
               backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3Ccircle cx="15" cy="15" r="1"/%3E%3Ccircle cx="45" cy="45" r="1"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
               animation: 'float 20s infinite linear'
             }}>
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="glass-morphism rounded-3xl p-6 sm:p-8 lg:p-12 shadow-2xl hover:shadow-3xl transition-all duration-700 transform hover:scale-[1.02] shimmer-effect floating-particles animate-slide-up animate-pulse-glow">
          
          {/* Enhanced Icon Section */}
          <div className="relative inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-white/30 to-white/10 rounded-full mb-6 sm:mb-8 animate-float">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full animate-pulse opacity-50"></div>
            <Gift className="relative w-8 h-8 sm:w-10 sm:h-10 text-white drop-shadow-lg" />
            <Sparkles className="absolute w-6 h-6 sm:w-8 sm:h-8 text-yellow-300 animate-sparkle animation-delay-1000" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-bounce"></div>
          </div>
          
          {/* Enhanced Title with Gradient Text */}
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white via-pink-100 to-white bg-clip-text text-transparent animate-slide-up">
            <span className="drop-shadow-lg">Get 20% Off</span>
            <br />
            <span className="text-2xl sm:text-3xl lg:text-4xl bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
              Your First Order
            </span>
          </h2>
          
          <p className="text-lg sm:text-xl text-white/90 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed animate-slide-up animation-delay-1000">
            Subscribe to our newsletter and be the first to know about new products, 
            exclusive offers, and skincare tips from our experts.
          </p>

          {!isSubscribed ? (
            <div className="animate-slide-up animation-delay-2000">
              <div className="max-w-md mx-auto">
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <div className="flex-1 relative group">
                    <Mail className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400 transition-colors group-hover:text-purple-500" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full pl-10 sm:pl-12 pr-4 py-3 sm:py-4 rounded-full border-0 focus:ring-4 focus:ring-white/30 transition-all duration-500 text-sm sm:text-base bg-white/95 backdrop-blur-sm hover:bg-white focus:bg-white hover:scale-[1.02] focus:scale-[1.02]"
                      required
                      disabled={isLoading}
                    />
                  </div>
                  <button
                    onClick={handleSubmit}
                    disabled={isLoading}
                    className="bg-gradient-to-r from-white to-gray-100 text-purple-600 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:from-gray-100 hover:to-white transition-all duration-500 hover:scale-110 hover:shadow-xl hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[120px] magnetic-effect"
                  >
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <span>Subscribe</span>
                        <Sparkles className="ml-2 w-4 h-4 animate-pulse" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-md mx-auto animate-bounce-in">
              <div className="bg-gradient-to-r from-green-500/30 to-emerald-500/30 border border-green-400/50 rounded-full p-6 text-white backdrop-blur-sm">
                <div className="flex items-center justify-center space-x-3 mb-2">
                  <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-green-400 animate-bounce" />
                  <span className="font-bold text-lg sm:text-xl">Thank you for subscribing!</span>
                </div>
                <p className="text-sm sm:text-base text-white/90">
                  Check your email for your 20% discount code
                </p>
                <div className="mt-3 flex justify-center space-x-1">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className={`w-2 h-2 bg-green-400 rounded-full animate-bounce animation-delay-${i * 1000}`}></div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Enhanced Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 mt-8 sm:mt-10 text-sm sm:text-base text-white/80 animate-slide-up animation-delay-3000">
            {['No spam', 'Unsubscribe anytime', 'Data protected'].map((text, index) => (
              <div key={text} className="flex items-center space-x-2 hover:text-white transition-colors duration-300">
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
                <span className="font-medium">{text}</span>
              </div>
            ))}
          </div>

          {/* Subtle Bottom Accent */}
          <div className="mt-6 h-1 w-24 mx-auto bg-gradient-to-r from-transparent via-white/50 to-transparent rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;