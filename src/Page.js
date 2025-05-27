"use client"

import { useState, useEffect } from "react"
import "./Page.css"

// Simple UI Components
const Button = ({ children, className = "", variant = "default", size = "default", onClick, ...props }) => {
  const baseClasses =
    "inline-flex items-center justify-center rounded-md font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background transform hover:scale-105 active:scale-95"

  const variants = {
    default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-xl",
    ghost: "hover:bg-accent hover:text-accent-foreground",
    outline: "border border-input hover:bg-accent hover:text-accent-foreground",
  }

  const sizes = {
    default: "h-10 py-2 px-4",
    lg: "h-11 px-8 rounded-md",
    icon: "h-10 w-10",
  }

  return (
    <button className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`} onClick={onClick} {...props}>
      {children}
    </button>
  )
}

const Card = ({ children, className = "", ...props }) => {
  return (
    <div
      className={`rounded-lg border bg-card text-card-foreground shadow-sm hover:shadow-xl transition-all duration-300 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

const CardContent = ({ children, className = "", ...props }) => {
  return (
    <div className={`p-4 sm:p-6 pt-0 ${className}`} {...props}>
      {children}
    </div>
  )
}

const Badge = ({ children, className = "", ...props }) => {
  return (
    <div
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 hover:scale-110 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

// Icons (simplified versions)
const Star = ({ className = "", fill = false }) => (
  <svg className={className} fill={fill ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
  </svg>
)

const ShoppingCart = ({ className = "" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="m1 1 4 4 2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
)

const Heart = ({ className = "", filled = false }) => (
  <svg className={className} fill={filled ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
    <path d="m19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7Z" />
  </svg>
)

const ArrowRight = ({ className = "" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
)

const Truck = ({ className = "" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M14 18V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
    <path d="M15 18H9" />
    <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
    <circle cx="17" cy="18" r="2" />
    <circle cx="7" cy="18" r="2" />
  </svg>
)

const Shield = ({ className = "" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
  </svg>
)

const Headphones = ({ className = "" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
  </svg>
)

const Menu = ({ className = "" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>
)

const X = ({ className = "" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="m18 6-12 12" />
    <path d="m6 6 12 12" />
  </svg>
)

const Search = ({ className = "" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
)

const User = ({ className = "" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)

const Moon = ({ className = "" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
)

const Sun = ({ className = "" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="5" />
    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
  </svg>
)

const Sparkles = ({ className = "" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
  </svg>
)

export default function EcommerceLanding() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [likedProducts, setLikedProducts] = useState([])
  const [cartItems, setCartItems] = useState(0)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("scroll", handleScroll)
    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 1000)
  }

  const toggleLike = (productId) => {
    setLikedProducts((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId],
    )
  }

  const addToCart = () => {
    setCartItems((prev) => prev + 1)
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 1000)
  }

  const products = [
    {
      id: 1,
      name: "Premium Leather Jacket",
      price: "₦89,700",
      originalPrice: "₦119,700",
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=400&fit=crop",
      rating: 4.8,
      reviews: 124,
      discount: 25,
    },
    {
      id: 2,
      name: "Designer Handbag",
      price: "₦56,700",
      originalPrice: "₦74,700",
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=300&h=400&fit=crop",
      rating: 4.9,
      reviews: 89,
      discount: 24,
    },
    {
      id: 3,
      name: "Luxury Watch",
      price: "₦179,700",
      originalPrice: "₦239,700",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=400&fit=crop",
      rating: 4.7,
      reviews: 156,
      discount: 25,
    },
    {
      id: 4,
      name: "Silk Scarf Collection",
      price: "₦23,700",
      originalPrice: "₦29,700",
      image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=300&h=400&fit=crop",
      rating: 4.6,
      reviews: 67,
      discount: 20,
    },
  ]

  return (
    <div
      className={`min-h-screen transition-all duration-500 overflow-x-hidden ${isDarkMode ? "dark bg-gray-900" : "bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50"}`}
    >
      {/* Cursor Trail Effect */}
      <div
        className="fixed w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full pointer-events-none z-50 mix-blend-difference transition-all duration-300 hidden md:block"
        style={{
          left: Math.max(0, Math.min(window.innerWidth - 16, mousePosition.x - 8)),
          top: Math.max(0, Math.min(window.innerHeight - 16, mousePosition.y - 8)),
          transform: "scale(1)",
        }}
      />

      {/* Confetti Effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-40">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-500 animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 0.5}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Floating Particles */}
      <div className="fixed inset-0 pointer-events-none z-10">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-1 h-1 ${isDarkMode ? "bg-white" : "bg-purple-300"} rounded-full animate-float-particle opacity-30`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Enhanced Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          isScrolled
            ? `${isDarkMode ? "bg-gray-800/95" : "bg-white/95"} backdrop-blur-lg shadow-lg shadow-purple-500/20`
            : `${isDarkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-md`
        } border-b ${isDarkMode ? "border-gray-700" : "border-purple-200"}`}
      >
        <div className="container mx-auto px-2 sm:px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg transform hover:rotate-12 transition-transform duration-300 animate-pulse"></div>
            <span
              className={`text-lg sm:text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent ${isDarkMode ? "drop-shadow-lg" : ""}`}
            >
              StyleHub
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {["Shop", "Categories", "About", "Contact"].map((item) => (
              <a
                key={item}
                href="#"
                className={`${isDarkMode ? "text-gray-300 hover:text-purple-400" : "text-gray-700 hover:text-purple-600"} transition-all duration-300 relative group font-medium`}
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-pink-600 transition-all duration-300 group-hover:w-full"></span>
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-ping"></span>
              </a>
            ))}
          </nav>

          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Dark Mode Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className={`${isDarkMode ? "hover:bg-gray-700 text-yellow-400" : "hover:bg-purple-100"} relative overflow-hidden`}
              onClick={toggleDarkMode}
            >
              <div className="relative">
                {isDarkMode ? (
                  <Sun className="h-5 w-5 animate-spin-slow" />
                ) : (
                  <Moon className="h-5 w-5 animate-bounce-gentle" />
                )}
                <Sparkles className="absolute -top-1 -right-1 h-3 w-3 text-purple-400 animate-twinkle" />
              </div>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className={`${isDarkMode ? "hover:bg-gray-700" : "hover:bg-purple-100"} hidden sm:flex`}
            >
              <Search className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={`${isDarkMode ? "hover:bg-gray-700" : "hover:bg-purple-100"} hidden sm:flex`}
            >
              <User className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={`${isDarkMode ? "hover:bg-gray-700" : "hover:bg-purple-100"} relative`}
            >
              <Heart className="h-5 w-5" />
              {likedProducts.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                  {likedProducts.length}
                </span>
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={`${isDarkMode ? "hover:bg-gray-700" : "hover:bg-purple-100"} relative`}
            >
              <ShoppingCart className="h-5 w-5" />
              {cartItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-purple-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-bounce">
                  {cartItems}
                </span>
              )}
            </Button>
            <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white transform hover:scale-105 transition-all duration-200 hidden sm:flex shadow-lg hover:shadow-xl">
              Sign In
            </Button>

            {/* Mobile Menu Button */}
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div
            className={`md:hidden ${isDarkMode ? "bg-gray-800" : "bg-white"} border-t ${isDarkMode ? "border-gray-700" : "border-purple-200"} animate-slide-down`}
          >
            <div className="container mx-auto px-2 sm:px-4 py-4 space-y-4">
              {["Shop", "Categories", "About", "Contact"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className={`block ${isDarkMode ? "text-gray-300 hover:text-purple-400" : "text-gray-700 hover:text-purple-600"} transition-colors font-medium`}
                >
                  {item}
                </a>
              ))}
              <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white">
                Sign In
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* Enhanced Hero Section */}
      <section className="relative overflow-hidden py-12 sm:py-20 lg:py-32">
        <div
          className={`absolute inset-0 ${isDarkMode ? "bg-gradient-to-r from-gray-800/50 to-gray-700/50" : "bg-gradient-to-r from-purple-100/50 to-pink-100/50"} animate-pulse-slow`}
        ></div>

        {/* Animated Background Shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-20 animate-float blur-xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full opacity-20 animate-float-reverse blur-xl"></div>
          <div className="absolute top-1/2 right-1/3 w-20 h-20 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full opacity-20 animate-bounce-slow blur-xl"></div>
        </div>

        <div className="container mx-auto px-2 sm:px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6 sm:space-y-8 animate-fade-in-up text-center lg:text-left">
              <div className="space-y-4">
                <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 animate-bounce-gentle text-xs sm:text-sm">
                  ✨ Luxury Collection 2024
                </Badge>
                <h1
                  className={`text-3xl sm:text-4xl lg:text-6xl font-bold leading-tight ${isDarkMode ? "text-white" : ""}`}
                >
                  Discover Your
                  <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient block sm:inline">
                    {" "}
                    Perfect Style
                  </span>
                </h1>
                <p
                  className={`text-lg sm:text-xl ${isDarkMode ? "text-gray-300" : "text-gray-600"} max-w-lg mx-auto lg:mx-0 animate-fade-in-delayed`}
                >
                  Explore our curated collection of premium fashion, accessories, and lifestyle products that define
                  modern elegance. All prices in Nigerian Naira (₦).
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl animate-pulse-glow"
                >
                  Shop Now
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className={`${isDarkMode ? "border-gray-600 text-purple-400 hover:bg-gray-800" : "border-purple-300 text-purple-600 hover:bg-purple-50"} transform hover:scale-105 transition-all duration-200`}
                >
                  View Lookbook
                </Button>
              </div>
              <div className="flex items-center justify-center lg:justify-start space-x-4 sm:space-x-8 pt-4">
                {[
                  { number: "50K+", label: "Happy Customers" },
                  { number: "1000+", label: "Products" },
                  { number: "4.9", label: "Rating", showStars: true },
                ].map((stat, index) => (
                  <div key={index} className="text-center group cursor-pointer">
                    <div
                      className={`text-xl sm:text-2xl font-bold ${isDarkMode ? "text-white group-hover:text-purple-400" : "text-gray-900 group-hover:text-purple-600"} transition-colors`}
                    >
                      {stat.number}
                    </div>
                    <div className={`text-xs sm:text-sm ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>
                      {stat.label}
                    </div>
                    {stat.showStars && (
                      <div className="flex items-center justify-center mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="h-3 w-3 sm:h-4 sm:w-4 fill-yellow-400 text-yellow-400 animate-twinkle"
                            fill={true}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mt-8 lg:mt-0">
              {/* Enhanced Floating Background Elements */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-3xl transform rotate-6 opacity-60 animate-float blur-sm"></div>
              <div className="absolute inset-0 bg-gradient-to-l from-indigo-400 to-purple-400 rounded-3xl transform -rotate-3 opacity-40 animate-float-reverse blur-sm"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-rose-400 rounded-3xl transform rotate-12 opacity-30 animate-float-slow blur-sm"></div>

              {/* Main Image */}
              <img
                src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=500&h=600&fit=crop"
                alt="Fashion Model"
                className="relative z-10 rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-500 w-full h-auto max-w-md mx-auto lg:max-w-none"
                loading="lazy"
              />

              {/* Floating Info Card */}
              <div
                className={`absolute -bottom-2 sm:-bottom-4 lg:-bottom-6 left-2 sm:-left-2 lg:-left-6 ${isDarkMode ? "bg-gray-800" : "bg-white"} rounded-2xl p-2 sm:p-3 lg:p-4 shadow-lg animate-bounce-slow z-20 max-w-[200px] sm:max-w-xs`}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
                    <Truck className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                  </div>
                  <div>
                    <div
                      className={`font-semibold text-sm sm:text-base ${isDarkMode ? "text-white" : "text-gray-900"}`}
                    >
                      Free Shipping
                    </div>
                    <div className={`text-xs sm:text-sm ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>
                      On orders over ₦30,000
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Floating Elements */}
              <div className="absolute -top-2 sm:-top-4 -right-2 sm:-right-4 w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full opacity-70 animate-pulse-slow z-5"></div>
              <div className="absolute top-1/2 -left-2 sm:-left-4 lg:-left-8 w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full opacity-60 animate-bounce-gentle z-5"></div>
              <div className="absolute bottom-1/4 -right-1 sm:-right-3 lg:-right-6 w-6 h-6 sm:w-8 sm:h-8 lg:w-12 lg:h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-50 animate-float z-5"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Featured Categories */}
      <section className={`py-12 sm:py-20 ${isDarkMode ? "bg-gray-800" : "bg-white"} transition-colors duration-500`}>
        <div className="container mx-auto px-2 sm:px-4">
          <div className="text-center mb-12 sm:mb-16">
            <h2
              className={`text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 animate-fade-in-up ${isDarkMode ? "text-white" : ""}`}
            >
              Shop by Category
            </h2>
            <p
              className={`text-lg sm:text-xl ${isDarkMode ? "text-gray-300" : "text-gray-600"} max-w-2xl mx-auto animate-fade-in-delayed`}
            >
              Discover our carefully curated collections designed for every style and occasion
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                name: "Women's Fashion",
                image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300&h=400&fit=crop",
                items: "2,500+ items",
                color: "from-pink-500 to-rose-500",
              },
              {
                name: "Men's Collection",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop",
                items: "1,800+ items",
                color: "from-purple-500 to-indigo-500",
              },
              {
                name: "Accessories",
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=400&fit=crop",
                items: "950+ items",
                color: "from-indigo-500 to-purple-500",
              },
            ].map((category, index) => (
              <Card
                key={index}
                className={`group cursor-pointer border-0 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden ${isDarkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-white"}`}
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden">
                    <img
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      className="w-full h-48 sm:h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}
                    ></div>
                    <div
                      className={`absolute top-4 right-4 ${isDarkMode ? "bg-gray-800/90" : "bg-white/90"} backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                    >
                      <ArrowRight className="h-4 w-4 text-gray-700" />
                    </div>
                  </div>
                  <div className="p-4 sm:p-6">
                    <h3
                      className={`text-lg sm:text-xl font-semibold mb-2 ${isDarkMode ? "text-white group-hover:text-purple-400" : "group-hover:text-purple-600"} transition-colors`}
                    >
                      {category.name}
                    </h3>
                    <p className={`${isDarkMode ? "text-gray-400" : "text-gray-600"} mb-4 text-sm sm:text-base`}>
                      {category.items}
                    </p>
                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-gradient-to-r group-hover:from-purple-500 group-hover:to-pink-500 group-hover:text-white group-hover:border-transparent transition-all duration-300 transform group-hover:scale-105"
                    >
                      Explore Collection
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Featured Products */}
      <section
        className={`py-12 sm:py-20 ${isDarkMode ? "bg-gradient-to-r from-gray-900 to-gray-800" : "bg-gradient-to-r from-purple-50 to-pink-50"} transition-colors duration-500`}
      >
        <div className="container mx-auto px-2 sm:px-4">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className={`text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 ${isDarkMode ? "text-white" : ""}`}>
              Trending Now
            </h2>
            <p className={`text-lg sm:text-xl ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
              Our most popular items this season
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {products.map((product) => (
              <Card
                key={product.id}
                className={`group cursor-pointer border-0 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 ${isDarkMode ? "bg-gray-800 hover:bg-gray-700" : "bg-white"} overflow-hidden`}
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-48 sm:h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    <Button
                      size="icon"
                      variant="ghost"
                      className={`absolute top-4 right-4 ${isDarkMode ? "bg-gray-800/80 hover:bg-gray-700" : "bg-white/80 hover:bg-white"} opacity-0 group-hover:opacity-100 transition-all duration-300 ${
                        likedProducts.includes(product.id) ? "text-red-500" : ""
                      }`}
                      onClick={() => toggleLike(product.id)}
                    >
                      <Heart className="h-5 w-5" filled={likedProducts.includes(product.id)} />
                    </Button>
                    <Badge className="absolute top-4 left-4 bg-red-500 text-white animate-pulse text-xs">
                      -{product.discount}%
                    </Badge>
                    <div className="absolute bottom-4 left-4 bg-black/70 text-white px-2 py-1 rounded text-xs sm:text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Quick View
                    </div>
                  </div>
                  <div className="p-4 sm:p-6">
                    <h3
                      className={`font-semibold mb-2 text-sm sm:text-base ${isDarkMode ? "text-white group-hover:text-purple-400" : "group-hover:text-purple-600"} transition-colors`}
                    >
                      {product.name}
                    </h3>
                    <div className="flex items-center mb-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 sm:h-4 sm:w-4 transition-colors duration-200 ${
                              i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                            }`}
                            fill={i < Math.floor(product.rating)}
                          />
                        ))}
                      </div>
                      <span className={`text-xs sm:text-sm ${isDarkMode ? "text-gray-400" : "text-gray-600"} ml-2`}>
                        ({product.reviews})
                      </span>
                    </div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <span className={`text-lg sm:text-xl font-bold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                          {product.price}
                        </span>
                        <span
                          className={`text-xs sm:text-sm ${isDarkMode ? "text-gray-500" : "text-gray-500"} line-through`}
                        >
                          {product.originalPrice}
                        </span>
                      </div>
                    </div>
                    <Button
                      className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg text-sm"
                      onClick={addToCart}
                    >
                      Add to Cart
                      <ShoppingCart className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Features */}
      <section className={`py-12 sm:py-20 ${isDarkMode ? "bg-gray-800" : "bg-white"} transition-colors duration-500`}>
        <div className="container mx-auto px-2 sm:px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: Truck,
                title: "Free Shipping",
                description: "Free shipping on all orders over ₦30,000",
                color: "from-green-500 to-emerald-500",
              },
              {
                icon: Shield,
                title: "Secure Payment",
                description: "Your payment information is safe with us",
                color: "from-purple-500 to-indigo-500",
              },
              {
                icon: Headphones,
                title: "24/7 Support",
                description: "Get help whenever you need it",
                color: "from-pink-500 to-rose-500",
              },
            ].map((feature, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div
                  className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r ${feature.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg group-hover:shadow-xl`}
                >
                  <feature.icon className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                </div>
                <h3
                  className={`text-lg sm:text-xl font-semibold mb-2 ${isDarkMode ? "text-white group-hover:text-purple-400" : "group-hover:text-purple-600"} transition-colors`}
                >
                  {feature.title}
                </h3>
                <p className={`text-sm sm:text-base ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Newsletter */}
      <section className="py-12 sm:py-20 bg-gradient-to-r from-purple-500 to-pink-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-2 sm:px-4 text-center relative z-10">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">Stay in Style</h2>
            <p className="text-lg sm:text-xl text-purple-100 mb-6 sm:mb-8">
              Subscribe to our newsletter and be the first to know about new collections, exclusive offers, and style
              tips.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white focus:outline-none transition-all duration-200 text-sm sm:text-base"
              />
              <Button className="bg-white text-purple-600 hover:bg-gray-100 px-6 sm:px-8 py-3 font-semibold transform hover:scale-105 transition-all duration-200 shadow-lg text-sm sm:text-base">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer
        className={`${isDarkMode ? "bg-gray-900" : "bg-gray-900"} text-white py-12 sm:py-16 transition-colors duration-500`}
      >
        <div className="container mx-auto px-2 sm:px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg"></div>
                <span className="text-lg sm:text-xl font-bold">StyleHub</span>
              </div>
              <p className="text-gray-400 mb-4 text-sm sm:text-base">
                Your destination for premium fashion and lifestyle products.
              </p>
            </div>
            {[
              {
                title: "Shop",
                links: ["Women", "Men", "Accessories", "Sale"],
              },
              {
                title: "Support",
                links: ["Contact Us", "Size Guide", "Returns", "FAQ"],
              },
              {
                title: "Company",
                links: ["About", "Careers", "Press", "Privacy"],
              },
            ].map((section, index) => (
              <div key={index}>
                <h3 className="font-semibold mb-4 text-purple-400 text-sm sm:text-base">{section.title}</h3>
                <ul className="space-y-2 text-gray-400">
                  {section.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="hover:text-white transition-colors hover:translate-x-1 transform duration-200 inline-block text-sm sm:text-base"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 mt-8 sm:mt-12 pt-6 sm:pt-8 text-center text-gray-400">
            <p className="text-sm sm:text-base">&copy;Developed By David. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
