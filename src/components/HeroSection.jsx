"use client"

import { useState, useEffect } from "react"
import { Crown, Star, ArrowRight, Play, Gift, Zap, Heart, ShoppingBag, Award, Gem } from "lucide-react"

const HeroSection = () => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  const heroData = {
    title: "Discover Your",
    highlight: "Signature Scent",
    subtitle: "Luxury Fragrances That Define Elegance",
    description:
      "Experience the art of perfumery with our exclusive collection of handcrafted luxury fragrances, each bottle telling a unique story of sophistication and allure.",
    image: "./hero2.jpeg",
    cta: "Explore Collection",
    badge: "New Arrivals",
    color: "from-purple-600 to-purple-800",
  }

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-900 to-purple-800">
      {/* Enhanced background elements with parallax */}
      <div className="absolute inset-0" style={{ transform: `translateY(${scrollY * 0.5}px)` }}>
        <div className="absolute top-20 right-20 w-32 h-32 bg-gradient-to-r from-purple-500/20 to-amber-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-32 left-16 w-24 h-24 bg-gradient-to-r from-rose-500/20 to-amber-400/20 rounded-full blur-2xl animate-pulse" />
        <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-gradient-to-r from-amber-500/30 to-purple-500/30 rounded-2xl blur-xl animate-bounce" />

        {/* Floating luxury elements */}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-1.5 h-1.5 bg-amber-400/40 rounded-full animate-pulse`}
            style={{
              left: `${15 + i * 15}%`,
              top: `${25 + (i % 3) * 25}%`,
              animationDelay: `${i * 1.2}s`,
              animationDuration: `${5 + i * 0.8}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
          {/* Enhanced left content */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 text-center lg:text-left">
            {/* Animated badge */}
            <div className="flex items-center gap-3 justify-center lg:justify-start animate-fade-in">
              <div className="relative">
                <Crown className="w-6 h-6 text-amber-400 animate-pulse" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-amber-300 rounded-full animate-ping" />
              </div>
              <span
                className={`text-sm font-bold tracking-wider uppercase bg-gradient-to-r ${heroData.color} bg-clip-text text-transparent px-4 py-2 rounded-full border border-amber-400/30 backdrop-blur-sm`}
              >
                {heroData.badge}
              </span>
            </div>

            {/* Main heading with enhanced animations */}
            <div className="space-y-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-tight">
                <span className="text-white drop-shadow-2xl">{heroData.title}</span>
                <br />
                <span
                  className={`bg-gradient-to-r ${heroData.color} bg-clip-text text-transparent animate-pulse relative`}
                >
                  {heroData.highlight}
                  <div className="absolute -top-4 -right-4 w-6 h-6 bg-amber-400 rounded-full opacity-80 animate-bounce" />
                </span>
              </h1>
              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-amber-200/90 font-light tracking-wide">
                {heroData.subtitle}
              </h2>
            </div>

            {/* Enhanced description */}
            <p
              className="text-base sm:text-lg md:text-xl text-gray-200/80 leading-relaxed max-w-2xl mx-auto lg:mx-0 animate-fade-in"
              style={{ animationDelay: "0.4s" }}
            >
              {heroData.description}
            </p>

            {/* Enhanced stats */}
            <div
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-8 animate-fade-in"
              style={{ animationDelay: "0.6s" }}
            >
              <div className="text-center group">
                <div className="text-3xl font-bold text-amber-400 mb-1">500+</div>
                <div className="text-sm text-gray-200/70 group-hover:text-amber-400 transition-colors">
                  Unique Scents
                </div>
              </div>
              <div className="w-px h-12 bg-amber-400/30"></div>
              <div className="text-center group">
                <div className="text-3xl font-bold text-amber-400 mb-1">50K+</div>
                <div className="text-sm text-gray-200/70 group-hover:text-amber-400 transition-colors">
                  Happy Customers
                </div>
              </div>
              <div className="w-px h-12 bg-amber-400/30"></div>
              <div className="text-center group">
                <div className="flex items-center justify-center gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-amber-400 fill-current animate-pulse"
                      style={{ animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>
                <div className="text-sm text-gray-200/70 group-hover:text-amber-400 transition-colors">5.0 Rating</div>
              </div>
            </div>

            {/* Enhanced CTA buttons */}
            <div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in"
              style={{ animationDelay: "0.8s" }}
            >
              <button
                className={`bg-gradient-to-r ${heroData.color} hover:shadow-2xl text-white font-bold py-4 px-8 rounded-2xl text-lg transform hover:scale-105 transition-all duration-300 flex items-center gap-3 group`}
              >
                <ShoppingBag className="w-5 h-5 group-hover:animate-bounce" />
                {heroData.cta}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                className="bg-white/10 backdrop-blur-sm border-2 border-amber-400/50 text-white hover:bg-amber-400/20 hover:border-amber-400 font-semibold py-4 px-8 rounded-2xl text-lg transform hover:scale-105 transition-all duration-300 flex items-center gap-3 group"
                onClick={() => setIsVideoPlaying(true)}
              >
                <Play className="w-5 h-5 group-hover:animate-pulse" />
                Watch Story
              </button>
            </div>

            {/* Enhanced trust indicators */}
            <div
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6 pt-8 animate-fade-in"
              style={{ animationDelay: "1s" }}
            >
              <div className="flex items-center gap-2 group">
                <Award className="w-5 h-5 text-amber-400 group-hover:animate-bounce" />
                <span className="text-gray-200/70 text-sm font-medium group-hover:text-amber-400 transition-colors">
                  Award Winning
                </span>
              </div>
              <div className="flex items-center gap-2 group">
                <Gem className="w-5 h-5 text-amber-400 group-hover:animate-bounce" />
                <span className="text-gray-200/70 text-sm font-medium group-hover:text-amber-400 transition-colors">
                  Premium Quality
                </span>
              </div>
              <div className="flex items-center gap-2 group">
                <Heart className="w-5 h-5 text-amber-400 group-hover:animate-bounce" />
                <span className="text-gray-200/70 text-sm font-medium group-hover:text-amber-400 transition-colors">
                  Loved by 50K+
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative animate-fade-in mt-8 lg:mt-0">
            <div className="relative max-w-sm mx-auto">
              {/* Main product showcase - single perfume bottle */}
              <div className="relative group">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm border border-amber-400/20 shadow-2xl hover:shadow-amber-500/20 transition-all duration-500 transform hover:scale-105 hover:-rotate-1 relative">
                  {/* Perfume bottle background gradient */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-amber-400/10 rounded-3xl"></div>

                  <img
                    src={heroData.image || "/placeholder.svg"}
                    alt={`${heroData.title} ${heroData.highlight}`}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110 relative z-10"
                    style={{
                      objectPosition: "center center",
                      imageRendering: "crisp-edges",
                    }}
                    loading="lazy"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent rounded-3xl"></div>

                  {/* Elegant reflection effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>

                  {/* Luxury brand badge */}
                  <div className="absolute top-4 left-4 bg-amber-400/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-bold text-purple-900">
                    LUXURY
                  </div>

                  {/* Price tag */}
                  <div className="absolute top-4 right-4 bg-purple-900/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-bold text-amber-400">
                    $299
                  </div>
                </div>

                {/* Floating elements around the image */}
                <div className="absolute -top-3 -right-3 bg-gradient-to-r from-amber-400 to-amber-300 rounded-xl p-2 shadow-lg animate-pulse hover:scale-110 transition-transform cursor-pointer">
                  <Crown className="w-4 h-4 text-purple-900" />
                </div>

                <div className="absolute -bottom-3 -left-3 bg-gradient-to-r from-rose-500 to-purple-600 rounded-full p-2 shadow-lg animate-bounce hover:scale-110 transition-transform cursor-pointer">
                  <Gift className="w-4 h-4 text-white" />
                </div>

                <div className="absolute top-1/2 -right-2 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg p-1.5 shadow-lg animate-pulse hover:scale-110 transition-transform cursor-pointer">
                  <Zap className="w-3 h-3 text-white" />
                </div>
              </div>

              {/* Enhanced testimonial card */}
              <div className="absolute -bottom-6 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-xl border border-gray-200/20 animate-fade-in">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-amber-500 rounded-full flex items-center justify-center">
                    <Star className="w-4 h-4 text-white fill-current" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-amber-500 fill-current" />
                      ))}
                    </div>
                    <p className="text-purple-900 font-medium text-xs italic">
                      "Absolutely divine! Perfect signature scent."
                    </p>
                    <p className="text-gray-600 text-xs mt-1">- Sarah M.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced scroll indicator */}
      <div className="absolute bottom-4 sm:bottom-8 right-4 sm:right-8 animate-bounce">
        <div className="flex flex-col items-center gap-2 text-gray-200/60">
          <span className="text-xs font-medium tracking-wider uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-amber-400 to-transparent"></div>
        </div>
      </div>

      {/* Video modal */}
      {isVideoPlaying && (
        <div className="fixed inset-0 bg-purple-900/90 flex items-center justify-center z-50 backdrop-blur-md">
          <div className="relative max-w-4xl w-full mx-4">
            <button
              onClick={() => setIsVideoPlaying(false)}
              className="absolute -top-12 right-0 text-white hover:text-amber-400 text-2xl font-bold transition-colors"
            >
              ×
            </button>
            <div className="aspect-video bg-purple-800 rounded-2xl flex items-center justify-center">
              <div className="text-center text-white">
                <Play className="w-16 h-16 mx-auto mb-4 text-amber-400" />
                <p className="text-xl">Luxury Fragrance Story</p>
                <p className="text-gray-200/70 mt-2">Coming Soon</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
      `}</style>
    </section>
  )
}

export default HeroSection
