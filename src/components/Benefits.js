"use client"

import { useEffect, useRef, useState } from "react"
import { Sparkles, Shield, Leaf, Clock, Zap, Award } from "lucide-react"

const benefits = [
  {
    icon: Sparkles,
    title: "Instant Glow",
    description: "See visible results in just 7 days with our advanced formula",
    color: "from-pink-500 to-rose-500",
    particles: "✨",
    stat: "7 Days",
  },
  {
    icon: Shield,
    title: "Dermatologist Tested",
    description: "Clinically proven safe for all skin types and sensitivities",
    color: "from-blue-500 to-cyan-500",
    particles: "🛡️",
    stat: "Tested",
  },
  {
    icon: Leaf,
    title: "100% Natural",
    description: "Made with organic ingredients sourced from around the world",
    color: "from-green-500 to-emerald-500",
    particles: "🌿",
    stat: "Organic",
  },
  {
    icon: Clock,
    title: "Long-lasting",
    description: "Enjoy radiant skin that lasts throughout the day",
    color: "from-purple-500 to-violet-500",
    particles: "⏰",
    stat: "24 Hours",
  },
  {
    icon: Zap,
    title: "Fast Acting",
    description: "Advanced absorption technology for immediate results",
    color: "from-yellow-500 to-orange-500",
    particles: "⚡",
    stat: "Instant",
  },
  {
    icon: Award,
    title: "Award Winning",
    description: "Recognized by beauty experts and industry professionals",
    color: "from-indigo-500 to-purple-500",
    particles: "🏆",
    stat: "#1 Rated",
  },
]

const Benefits = () => {
  const [visibleItems, setVisibleItems] = useState([])
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const itemRefs = useRef([])
  const sectionRef = useRef(null)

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
    const observers = itemRefs.current.map((ref, index) => {
      if (!ref) return null

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setVisibleItems((prev) => {
                const newState = [...prev]
                newState[index] = true
                return newState
              })
            }, index * 150)
          }
        },
        { threshold: 0.1, rootMargin: "100px" },
      )

      observer.observe(ref)
      return observer
    })

    return () => {
      observers.forEach((observer) => observer?.disconnect())
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-24 bg-gradient-to-br from-purple-50 via-pink-50 to-white relative overflow-hidden"
    >
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0">
        {/* Animated gradient orbs */}
        <div
          className="absolute w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob-slow"
          style={{
            top: "10%",
            left: "5%",
            transform: `translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.01}px)`,
          }}
        />
        <div
          className="absolute w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob-slow animation-delay-2000"
          style={{
            top: "60%",
            right: "5%",
            transform: `translate(${mousePosition.x * -0.01}px, ${mousePosition.y * 0.02}px)`,
          }}
        />
        <div
          className="absolute w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob-slow animation-delay-4000"
          style={{
            bottom: "20%",
            left: "50%",
            transform: `translate(-50%, 0) translate(${mousePosition.x * 0.005}px, ${mousePosition.y * -0.01}px)`,
          }}
        />

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-float-particle opacity-20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
                animationDuration: `${10 + Math.random() * 4}s`,
              }}
            >
              <div className="w-2 h-2 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full" />
            </div>
          ))}
        </div>

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fillOpacity='0.8'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Enhanced Header */}
        <div className="text-center mb-12 sm:mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-pink-100 rounded-full text-pink-600 text-sm font-medium mb-6 animate-fade-in-up">
            <Sparkles className="w-4 h-4 mr-2 animate-pulse" />
            Why Choose Us
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            <span className="inline-block animate-slide-up">Transform Your</span>
            <span className="block bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent animate-gradient-flow bg-300">
              Skincare Routine
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-300">
            Experience the perfect blend of science and nature with our revolutionary skincare products
          </p>

          {/* Decorative line */}
          <div className="mt-8 flex justify-center">
            <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full animate-expand-width" />
          </div>
        </div>

        {/* Enhanced Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            const isHovered = hoveredIndex === index

            return (
              <div
                key={index}
                ref={(el) => (itemRefs.current[index] = el)}
                className={`group relative text-center p-6 sm:p-8 rounded-3xl bg-white/90 backdrop-blur-sm border border-gray-100 hover:border-pink-200 transition-all duration-700 transform hover:scale-105 hover:shadow-2xl hover:-translate-y-3 cursor-pointer overflow-hidden ${
                  visibleItems[index] ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
                }`}
                style={{
                  transitionDelay: `${index * 100}ms`,
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Animated background gradient on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl`}
                />

                {/* Floating particles on hover - reduced */}
                {isHovered && (
                  <div className="absolute inset-0 pointer-events-none">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute animate-particle-float text-lg opacity-60"
                        style={{
                          left: `${30 + Math.random() * 40}%`,
                          top: `${30 + Math.random() * 40}%`,
                          animationDelay: `${i * 0.3}s`,
                        }}
                      >
                        {benefit.particles}
                      </div>
                    ))}
                  </div>
                )}

                {/* Stats badge - ENHANCED VISIBILITY */}
                <div className="absolute -top-3 -right-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-base font-extrabold px-5 py-3 rounded-xl shadow-xl border-2 border-white transform rotate-6 group-hover:rotate-0 group-hover:scale-110 transition-all duration-300 z-20 animate-pulse-slow">
                  <div className="relative">
                    <span className="relative z-10">{benefit.stat}</span>
                    {/* Glow effect behind text */}
                    <div className="absolute inset-0 blur-sm bg-white opacity-30" />
                  </div>
                </div>

                {/* Icon with enhanced animation */}
                <div className="relative mb-6">
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r ${benefit.color} rounded-2xl group-hover:rounded-full mb-2 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg group-hover:shadow-2xl`}
                  >
                    <Icon className="w-7 h-7 sm:w-9 sm:h-9 text-white group-hover:animate-bounce" />
                  </div>

                  {/* Subtle pulsing ring effect */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${benefit.color} rounded-2xl opacity-10 scale-110 group-hover:animate-pulse`}
                  />
                </div>

                {/* Content with enhanced typography */}
                <div className="relative z-10">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-pink-500 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                    {benefit.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                    {benefit.description}
                  </p>
                </div>

                {/* Bottom accent line */}
                <div
                  className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r ${benefit.color} rounded-full group-hover:w-16 transition-all duration-500`}
                />
              </div>
            )
          })}
        </div>

        {/* Call to action */}
        <div className="text-center mt-16 sm:mt-20">
          <button className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-pink-500/25 hover:scale-105 transform hover:-translate-y-1">
            <span>Experience the Difference</span>
            <Sparkles className="ml-2 w-5 h-5 group-hover:animate-spin" />
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob-slow {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(40px, -60px) scale(1.1); }
          66% { transform: translate(-30px, 30px) scale(0.9); }
        }
        @keyframes float-particle {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-20px) rotate(90deg); }
          50% { transform: translateY(-40px) rotate(180deg); }
          75% { transform: translateY(-20px) rotate(270deg); }
        }
        @keyframes particle-float {
          0% { transform: translateY(0px) scale(0); opacity: 0; }
          50% { transform: translateY(-30px) scale(1); opacity: 1; }
          100% { transform: translateY(-60px) scale(0); opacity: 0; }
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
        @keyframes expand-width {
          from { width: 0; }
          to { width: 6rem; }
        }
        @keyframes pulse-slow {
          0%, 100% { transform: rotate(6deg) scale(1); }
          50% { transform: rotate(6deg) scale(1.05); }
        }

        .animate-blob-slow { animation: blob-slow 8s ease-in-out infinite; }
        .animate-float-particle { animation: float-particle 12s ease-in-out infinite; }
        .animate-particle-float { animation: particle-float 2s ease-out forwards; }
        .animate-gradient-flow { 
          animation: gradient-flow 4s ease-in-out infinite;
          background-size: 300% 300%;
        }
        .animate-slide-up { animation: slide-up 0.8s ease-out; }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out; }
        .animate-expand-width { animation: expand-width 1s ease-out 0.8s forwards; width: 0; }
        .animate-pulse-slow { animation: pulse-slow 2s ease-in-out infinite; }
        .bg-300 { background-size: 300% 300%; }
        
        .animation-delay-300 { animation-delay: 0.3s; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </section>
  )
}

export default Benefits
