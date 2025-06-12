"use client"

import { useEffect, useState, useRef } from "react"
import { Star, ChevronLeft, ChevronRight, Quote, Sparkles, Heart, CheckCircle } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Beauty Blogger",
    avatar: "https://ui-avatars.com/api/?name=Sarah+Johnson&size=100&background=ff6b9d&color=fff&rounded=true&bold=true",
    content:
      "This skincare routine has completely transformed my skin! The glow is incredible and I get compliments daily. I've tried countless products, but nothing compares to this.",
    rating: 5,
    verified: true,
    location: "New York, NY",
    beforeAfter: true,
  },
  {
    id: 2,
    name: "Emma Davis",
    role: "Makeup Artist",
    avatar: "https://ui-avatars.com/api/?name=Emma+Davis&size=100&background=8b5cf6&color=fff&rounded=true&bold=true",
    content:
      "As a makeup artist, I need products that work. This line delivers amazing results for all my clients. The texture and finish are absolutely perfect.",
    rating: 5,
    verified: true,
    location: "Los Angeles, CA",
    beforeAfter: false,
  },
  {
    id: 3,
    name: "Lisa Chen",
    role: "Skincare Enthusiast",
    avatar: "https://ui-avatars.com/api/?name=Lisa+Chen&size=100&background=f59e0b&color=fff&rounded=true&bold=true",
    content:
      "I have sensitive skin and these products are gentle yet effective. Finally found my holy grail routine! My skin has never looked better.",
    rating: 5,
    verified: true,
    location: "San Francisco, CA",
    beforeAfter: true,
  },
  {
    id: 4,
    name: "Maria Rodriguez",
    role: "Dermatologist",
    avatar: "https://ui-avatars.com/api/?name=Maria+Rodriguez&size=100&background=10b981&color=fff&rounded=true&bold=true",
    content:
      "I recommend these products to my patients. The formulation is scientifically sound and the results speak for themselves. Truly impressive quality.",
    rating: 5,
    verified: true,
    location: "Miami, FL",
    beforeAfter: false,
  },
]

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const [progress, setProgress] = useState(0)
  const sectionRef = useRef(null)
  const intervalRef = useRef(null)

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect()
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        })
      }
    }

    const section = sectionRef.current
    if (section) {
      section.addEventListener("mousemove", handleMouseMove)
      return () => section.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isAutoPlaying) return

    let startTime = Date.now()
    const duration = 5000

    const updateProgress = () => {
      const elapsed = Date.now() - startTime
      const newProgress = (elapsed / duration) * 100

      if (newProgress >= 100) {
        setCurrentSlide((prev) => (prev + 1) % testimonials.length)
        startTime = Date.now()
        setProgress(0)
      } else {
        setProgress(newProgress)
      }
    }

    intervalRef.current = setInterval(updateProgress, 50)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isAutoPlaying, currentSlide])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlaying(false)
    setProgress(0)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlaying(false)
    setProgress(0)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
    setIsAutoPlaying(false)
    setProgress(0)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  return (
    <section
      ref={sectionRef}
      className="py-10 sm:py-16 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 relative overflow-hidden"
    >
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0">
        {/* Dynamic gradient orbs */}
        <div
          className="absolute w-96 h-96 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob-drift"
          style={{
            top: "20%",
            left: "10%",
            transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
          }}
        />
        <div
          className="absolute w-80 h-80 bg-gradient-to-r from-orange-300 to-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob-drift animation-delay-3000"
          style={{
            bottom: "20%",
            right: "10%",
            transform: `translate(${mousePosition.x * -0.015}px, ${mousePosition.y * 0.025}px)`,
          }}
        />
        <div
          className="absolute w-72 h-72 bg-gradient-to-r from-blue-300 to-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob-drift animation-delay-6000"
          style={{
            top: "60%",
            left: "60%",
            transform: `translate(-50%, -50%) translate(${mousePosition.x * 0.01}px, ${mousePosition.y * -0.02}px)`,
          }}
        />

        {/* Floating hearts and sparkles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-float-gentle opacity-20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
                animationDuration: `${12 + Math.random() * 6}s`,
              }}
            >
              {i % 3 === 0 ? (
                <Heart className="w-4 h-4 text-pink-400" />
              ) : i % 3 === 1 ? (
                <Sparkles className="w-3 h-3 text-purple-400" />
              ) : (
                <Star className="w-3 h-3 text-orange-400" />
              )}
            </div>
          ))}
        </div>

        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23000000' fillOpacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: "60px 60px",
            }}
          />
        </div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Enhanced Header */}
        <div className="text-center mb-12 sm:mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-pink-100 to-purple-100 rounded-full text-pink-600 text-sm font-medium mb-6 animate-fade-in-up">
            <Heart className="w-4 h-4 mr-2 animate-pulse" />
            Customer Love
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            <span className="inline-block animate-slide-up">What Our</span>
            <span className="block bg-gradient-to-r from-pink-500 via-purple-500 to-orange-500 bg-clip-text text-transparent animate-gradient-flow bg-300">
              Customers Say
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-300">
            Join thousands of satisfied customers who have transformed their skin with our revolutionary products
          </p>

          {/* Stats */}
          <div className="flex justify-center items-center space-x-8 mt-8 animate-fade-in-up animation-delay-500">
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">50K+</div>
              <div className="text-sm text-gray-600">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">4.9</div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">98%</div>
              <div className="text-sm text-gray-600">Would Recommend</div>
            </div>
          </div>
        </div>

        {/* Enhanced Testimonials Carousel */}
        <div className="relative max-w-5xl mx-auto">
          <div className="overflow-hidden rounded-3xl">
            <div
              className="flex transition-all duration-1000 ease-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={testimonial.id} className="w-full flex-shrink-0 px-2 sm:px-4">
                  <div className="relative bg-white/90 backdrop-blur-sm p-4 sm:p-5 lg:p-6 rounded-3xl shadow-2xl border border-white/50 hover:shadow-3xl transition-all duration-700 transform hover:scale-[1.02] hover:-translate-y-2 group">
                    {/* Glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-orange-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />

                    {/* Quote decoration */}
                    <div className="absolute -top-3 -left-3 w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg transform -rotate-12 group-hover:rotate-0 transition-transform duration-500">
                      <Quote className="w-5 h-5 text-white" />
                    </div>

                    {/* Rating stars with enhanced animation */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-6 h-6 text-yellow-400 fill-current animate-star-sparkle"
                            style={{ animationDelay: `${i * 0.1}s` }}
                          />
                        ))}
                      </div>
                      {testimonial.beforeAfter && (
                        <div className="bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 px-3 py-1 rounded-full text-sm font-bold animate-pulse-subtle">
                          Before & After Available
                        </div>
                      )}
                    </div>

                    {/* Enhanced testimonial content */}
                    <blockquote className="text-sm sm:text-base lg:text-lg text-gray-700 mb-4 leading-relaxed font-medium relative">
                      <span className="text-3xl text-pink-200 absolute -top-2 -left-1 font-serif">"</span>
                      <span className="relative z-10">{testimonial.content}</span>
                      <span className="text-3xl text-pink-200 absolute -bottom-6 -right-1 font-serif">"</span>
                    </blockquote>

                    {/* Enhanced author section */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="relative">
                          <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full animate-pulse-ring" />
                          <img
                            src={testimonial.avatar}
                            alt={testimonial.name}
                            className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover mr-4 ring-4 ring-white shadow-xl transform group-hover:scale-110 transition-transform duration-300"
                            loading="lazy"
                          />
                          {testimonial.verified && (
                            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-lg animate-bounce-subtle">
                              <CheckCircle className="w-4 h-4 text-white" />
                            </div>
                          )}
                        </div>
                        <div>
                          <div className="font-bold text-gray-900 text-base sm:text-lg">{testimonial.name}</div>
                          <div className="text-sm sm:text-base text-gray-600 font-medium">{testimonial.role}</div>
                          <div className="text-xs sm:text-sm text-gray-500">{testimonial.location}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        {testimonial.verified && (
                          <span className="bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 px-3 py-1.5 rounded-full text-sm font-bold shadow-sm">
                            ✓ Verified Purchase
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Floating particles on hover */}
                    <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {[...Array(3)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute animate-particle-rise"
                          style={{
                            left: `${20 + Math.random() * 60}%`,
                            top: `${20 + Math.random() * 60}%`,
                            animationDelay: `${i * 0.2}s`,
                          }}
                        >
                          <Sparkles className="w-3 h-3 text-pink-400 opacity-60" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Enhanced Navigation */}
          <button
            onClick={prevSlide}
            className="absolute left-2 sm:-left-6 top-1/2 transform -translate-y-1/2 bg-white/90 backdrop-blur-sm p-3 sm:p-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-white group border border-white/50"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600 group-hover:text-pink-500 transition-colors" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-2 sm:-right-6 top-1/2 transform -translate-y-1/2 bg-white/90 backdrop-blur-sm p-3 sm:p-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-white group border border-white/50"
          >
            <ChevronRight className="w-6 h-6 text-gray-600 group-hover:text-pink-500 transition-colors" />
          </button>

          {/* Enhanced Dots with progress */}
          <div className="flex justify-center space-x-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`relative h-3 rounded-full transition-all duration-500 hover:scale-110 ${
                  currentSlide === index
                    ? "bg-gradient-to-r from-pink-500 to-purple-600 w-8 shadow-lg"
                    : "bg-gray-300 hover:bg-gray-400 w-3"
                }`}
              >
                {currentSlide === index && (
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-700 rounded-full transition-all duration-100"
                    style={{ width: `${progress}%` }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Overall Progress Bar */}
          <div className="mt-6 w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-pink-500 to-purple-600 h-full rounded-full transition-all duration-300 relative"
              style={{ width: `${((currentSlide + 1) / testimonials.length) * 100}%` }}
            >
              <div className="absolute inset-0 bg-white/30 animate-shimmer" />
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 sm:mt-20">
          <button className="group bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-full font-bold shadow-xl hover:shadow-2xl hover:shadow-pink-500/25 transition-all duration-300 hover:scale-105 transform hover:-translate-y-1">
            <span className="mr-2">Join Our Happy Customers</span>
            <Heart className="inline-block w-5 h-5 group-hover:animate-bounce" />
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob-drift {
          0%, 100% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
          25% { transform: translate(30px, -40px) scale(1.1) rotate(90deg); }
          50% { transform: translate(-20px, 30px) scale(0.9) rotate(180deg); }
          75% { transform: translate(40px, 20px) scale(1.05) rotate(270deg); }
        }
        @keyframes float-gentle {
          0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); opacity: 0.2; }
          25% { transform: translateY(-15px) rotate(90deg) scale(1.1); opacity: 0.4; }
          50% { transform: translateY(-30px) rotate(180deg) scale(0.9); opacity: 0.6; }
          75% { transform: translateY(-15px) rotate(270deg) scale(1.05); opacity: 0.3; }
        }
        @keyframes star-sparkle {
          0%, 100% { transform: scale(1) rotate(0deg); }
          25% { transform: scale(1.2) rotate(90deg); }
          50% { transform: scale(1.1) rotate(180deg); }
          75% { transform: scale(1.15) rotate(270deg); }
        }
        @keyframes pulse-ring {
          0% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.1); opacity: 0.4; }
          100% { transform: scale(1.2); opacity: 0; }
        }
        @keyframes particle-rise {
          0% { transform: translateY(0px) scale(0) rotate(0deg); opacity: 0; }
          50% { transform: translateY(-30px) scale(1) rotate(180deg); opacity: 1; }
          100% { transform: translateY(-60px) scale(0) rotate(360deg); opacity: 0; }
        }
        @keyframes bounce-subtle {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes gradient-flow {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes slide-up {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes fade-in-up {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes pulse-subtle {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.02); }
        }

        .animate-blob-drift { animation: blob-drift 15s ease-in-out infinite; }
        .animate-float-gentle { animation: float-gentle 12s ease-in-out infinite; }
        .animate-star-sparkle { animation: star-sparkle 2s ease-in-out infinite; }
        .animate-pulse-ring { animation: pulse-ring 2s ease-out infinite; }
        .animate-particle-rise { animation: particle-rise 2s ease-out forwards; }
        .animate-bounce-subtle { animation: bounce-subtle 2s ease-in-out infinite; }
        .animate-shimmer { animation: shimmer 2s ease-in-out infinite; }
        .animate-gradient-flow { 
          animation: gradient-flow 4s ease-in-out infinite;
          background-size: 300% 300%;
        }
        .animate-slide-up { animation: slide-up 0.8s ease-out; }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out; }
        .animate-pulse-subtle { animation: pulse-subtle 2s ease-in-out infinite; }
        .bg-300 { background-size: 300% 300%; }
        
        .animation-delay-300 { animation-delay: 0.3s; }
        .animation-delay-500 { animation-delay: 0.5s; }
        .animation-delay-3000 { animation-delay: 3s; }
        .animation-delay-6000 { animation-delay: 6s; }
      `}</style>
    </section>
  )
}

export default Testimonials