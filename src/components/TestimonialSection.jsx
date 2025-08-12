import React, { useState, useEffect } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight, Award, Verified, Instagram, Twitter } from 'lucide-react';

// Avatar component for dummy profile images
const Avatar = ({ name, size = 64 }) => {
  const initials = name.split(' ').map(n => n[0]).join('');
  const colors = [
    'bg-purple-500',
    'bg-pink-500', 
    'bg-indigo-500',
    'bg-blue-500',
    'bg-green-500',
    'bg-yellow-500',
    'bg-red-500',
    'bg-teal-500'
  ];
  const colorIndex = name.length % colors.length;
  
  return (
    <div 
      className={`${colors[colorIndex]} rounded-full flex items-center justify-center text-white font-bold border-2 border-purple-400/50 flex-shrink-0`}
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      {initials}
    </div>
  );
};

const testimonials = [
  {
    id: 1,
    name: "Isabella Chen",
    role: "Luxury Lifestyle Blogger",
    content: "This fragrance collection is absolutely divine. The scents are so sophisticated and long-lasting, I get compliments everywhere I go. Each bottle is a work of art that deserves a place in any luxury collection.",
    company: "Elegance Today",
    rating: 5,
    location: "New York, NY",
    verified: true,
    social: {
      instagram: "@elegancetoday",
      followers: "125K"
    },
    purchasedProduct: "Royal Essence",
    date: "2 weeks ago"
  },
  {
    id: 2,
    name: "Marcus Rivera",
    role: "Celebrity Stylist",
    content: "I've recommended these fragrances to all my A-list clients. The quality and uniqueness are unmatched in the luxury market. My clients absolutely love the sophisticated scent profiles.",
    company: "Elite Style Studio",
    rating: 5,
    location: "Los Angeles, CA",
    verified: true,
    social: {
      twitter: "@marcuselitestyle",
      followers: "89K"
    },
    purchasedProduct: "Midnight Luxury",
    date: "1 month ago"
  },
  {
    id: 3,
    name: "Sophia Williams",
    role: "Fashion Editor",
    content: "These aren't just fragrances - they're olfactory masterpieces. Each scent tells a story of luxury and sophistication. The packaging alone is museum-worthy.",
    company: "Vogue Luxury",
    rating: 5,
    location: "Paris, France",
    verified: true,
    social: {
      instagram: "@sophiavoguelux",
      followers: "234K"
    },
    purchasedProduct: "Diamond Dreams",
    date: "3 weeks ago"
  },
  {
    id: 4,
    name: "Alexander Thompson",
    role: "Perfume Connoisseur",
    content: "After collecting fragrances for over 15 years, I can confidently say this collection stands among the finest. The complexity and depth of each scent is remarkable.",
    company: "Scent Society",
    rating: 5,
    location: "London, UK",
    verified: true,
    social: {
      twitter: "@scentexpert",
      followers: "67K"
    },
    purchasedProduct: "Royal Essence",
    date: "1 week ago"
  },
  {
    id: 5,
    name: "Elena Rodriguez",
    role: "Beauty Influencer",
    content: "This is hands down the most luxurious fragrance experience I've ever had. The longevity is incredible - I'm still getting compliments 12 hours later!",
    company: "Beauty Insider",
    rating: 5,
    location: "Miami, FL",
    verified: true,
    social: {
      instagram: "@elenabeautyinsider",
      followers: "156K"
    },
    purchasedProduct: "Midnight Luxury",
    date: "4 days ago"
  }
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [itemsPerView, setItemsPerView] = useState(1);

  // Calculate items per view based on screen size
  const getItemsPerView = () => {
    if (typeof window === 'undefined') return 1;
    const width = window.innerWidth;
    if (width < 768) return 1; // Mobile
    if (width < 1200) return 2; // Tablet
    return 3; // Desktop
  };

  useEffect(() => {
    const handleResize = () => {
      const newItemsPerView = getItemsPerView();
      setItemsPerView(newItemsPerView);
      // Reset to first slide when changing view mode to prevent index out of bounds
      setCurrentIndex(0);
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const maxIndex = Math.max(0, testimonials.length - itemsPerView);
    
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex >= maxIndex ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, itemsPerView]);

  const nextTestimonial = () => {
    const maxIndex = Math.max(0, testimonials.length - itemsPerView);
    setCurrentIndex((prevIndex) => 
      prevIndex >= maxIndex ? 0 : prevIndex + 1
    );
  };

  const prevTestimonial = () => {
    const maxIndex = Math.max(0, testimonials.length - itemsPerView);
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? maxIndex : prevIndex - 1
    );
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const maxSlides = Math.max(1, testimonials.length - itemsPerView + 1);

  return (
    <section className="py-16 lg:py-32 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Enhanced animated background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-20 lg:w-40 h-20 lg:h-40 bg-purple-500 rounded-full blur-xl animate-pulse" 
             style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-20 right-20 w-16 lg:w-32 h-16 lg:h-32 bg-pink-500 rounded-full blur-xl animate-bounce" 
             style={{ animationDuration: '6s' }} />
        <div className="absolute top-1/2 left-1/2 w-12 lg:w-24 h-12 lg:h-24 bg-indigo-500 rounded-full blur-xl animate-ping" 
             style={{ animationDuration: '8s' }} />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Enhanced header */}
        <div className="text-center mb-12 lg:mb-20">
          <div className="flex items-center justify-center gap-2 lg:gap-3 mb-4 lg:mb-6">
            <Award className="w-6 lg:w-8 h-6 lg:h-8 text-yellow-400" />
            <span className="text-yellow-400 font-medium tracking-wider uppercase text-xs lg:text-sm">
              Customer Reviews
            </span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold text-white mb-4 lg:mb-8">
            Luxury <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Testimonials
            </span>
          </h2>
          
          <p className="text-base md:text-lg lg:text-xl text-gray-300 max-w-2xl mx-auto mb-6 lg:mb-8">
            Hear what luxury connoisseurs say about our exclusive fragrance collection
          </p>

          {/* Stats */}
          <div className="flex items-center justify-center gap-6 lg:gap-8 mb-8 lg:mb-12">
            <div className="text-center">
              <div className="text-2xl lg:text-3xl font-bold text-white">4.9</div>
              <div className="flex items-center justify-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 lg:w-4 h-3 lg:h-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <div className="text-xs lg:text-sm text-gray-400">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-2xl lg:text-3xl font-bold text-white">2.5K+</div>
              <div className="text-xs lg:text-sm text-gray-400">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl lg:text-3xl font-bold text-white">98%</div>
              <div className="text-xs lg:text-sm text-gray-400">Satisfaction Rate</div>
            </div>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="flex items-center justify-center gap-4 mb-8 lg:mb-12">
          <button
            onClick={prevTestimonial}
            className="p-2 lg:p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all duration-300 hover:scale-110"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <ChevronLeft className="w-5 lg:w-6 h-5 lg:h-6" />
          </button>
          
          <div className="flex gap-2">
            {Array.from({ length: maxSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 lg:h-3 rounded-full transition-all duration-300 ${
                  currentIndex === index 
                    ? 'bg-purple-400 w-6 lg:w-8' 
                    : 'bg-white/30 hover:bg-white/50 w-2 lg:w-3'
                }`}
              />
            ))}
          </div>
          
          <button
            onClick={nextTestimonial}
            className="p-2 lg:p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all duration-300 hover:scale-110"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <ChevronRight className="w-5 lg:w-6 h-5 lg:h-6" />
          </button>
        </div>

        {/* Testimonials carousel */}
        <div className="relative overflow-hidden">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ 
              transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
            }}
          >
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className={`flex-shrink-0 px-2 lg:px-4 ${
                  itemsPerView === 1 ? 'w-full' : 
                  itemsPerView === 2 ? 'w-1/2' : 'w-1/3'
                }`}
                onMouseEnter={() => setHoveredCard(testimonial.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className={`bg-white/10 backdrop-blur-sm rounded-2xl p-6 lg:p-8 transition-all duration-500 border border-white/20 ${
                  hoveredCard === testimonial.id ? 'bg-white/20 transform scale-105 shadow-2xl' : 'hover:bg-white/15'
                } flex flex-col h-full`}>
                  
                  {/* Quote icon */}
                  <div className="mb-4 lg:mb-6">
                    <Quote className="w-6 lg:w-8 h-6 lg:h-8 text-purple-400 opacity-60" />
                  </div>
                  
                  {/* Content */}
                  <div className="mb-6 lg:mb-8 flex-1">
                    <p className="text-white/90 text-sm lg:text-lg leading-relaxed">
                      "{testimonial.content}"
                    </p>
                  </div>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4 lg:mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 lg:w-5 h-4 lg:h-5 text-yellow-400 fill-current" />
                    ))}
                    <span className="text-white/60 ml-2 text-sm">({testimonial.rating}.0)</span>
                  </div>
                  
                  {/* User info */}
                  <div className="flex items-start gap-3 lg:gap-4">
                    <Avatar name={testimonial.name} size={itemsPerView === 1 ? 56 : 48} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h4 className="text-white font-bold text-sm lg:text-lg">{testimonial.name}</h4>
                        {testimonial.verified && (
                          <Verified className="w-4 lg:w-5 h-4 lg:h-5 text-blue-400 fill-current flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-purple-300 text-xs lg:text-sm font-medium mb-1">{testimonial.role}</p>
                      <p className="text-white/60 text-xs lg:text-sm mb-2">{testimonial.company}</p>
                      
                      <div className="flex flex-wrap items-center gap-2 text-xs text-white/50 mb-3">
                        <span>{testimonial.location}</span>
                        <span>•</span>
                        <span>{testimonial.date}</span>
                      </div>
                      
                      {/* Social proof */}
                      <div className="flex items-center gap-3 lg:gap-4 mb-3">
                        {testimonial.social.instagram && (
                          <div className="flex items-center gap-1">
                            <Instagram className="w-3 lg:w-4 h-3 lg:h-4 text-pink-400" />
                            <span className="text-xs text-white/60">{testimonial.social.followers}</span>
                          </div>
                        )}
                        {testimonial.social.twitter && (
                          <div className="flex items-center gap-1">
                            <Twitter className="w-3 lg:w-4 h-3 lg:h-4 text-blue-400" />
                            <span className="text-xs text-white/60">{testimonial.social.followers}</span>
                          </div>
                        )}
                      </div>
                      
                      {/* Purchased product */}
                      <div className="pt-3 border-t border-white/10">
                        <span className="text-xs text-white/50">Purchased: </span>
                        <span className="text-xs text-purple-300 font-medium">{testimonial.purchasedProduct}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center mt-12 lg:mt-16">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 lg:p-8 max-w-2xl mx-auto border border-white/10">
            <h3 className="text-xl lg:text-2xl font-bold text-white mb-4">Join Our Satisfied Customers</h3>
            <p className="text-gray-300 mb-6 text-sm lg:text-base">
              Experience the luxury that thousands of customers rave about
            </p>
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-xl font-semibold transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl text-sm lg:text-base">
              Shop Collection
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;