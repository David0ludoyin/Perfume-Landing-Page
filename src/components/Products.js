"use client"

import { useEffect, useRef, useState } from "react"
import { Heart, ShoppingCart, Star, Eye, Plus, Sparkles } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Vitamin C Serum",
    price: "$49",
    originalPrice: "$65",
    rating: 4.9,
    reviews: 1234,
    image: "./Vitaminserum.jpg",
    description: "Brightening serum with 20% Vitamin C for radiant skin",
    badge: "Best Seller",
    badgeColor: "from-pink-500 to-purple-600",
    discount: 25,
  },
  {
    id: 2,
    name: "Hyaluronic Moisturizer",
    price: "$39",
    originalPrice: "$52",
    rating: 4.8,
    reviews: 892,
    image: "./Hyaluronicmoisturizer.jpg",
    description: "Deep hydration with natural hyaluronic acid complex",
    badge: "New",
    badgeColor: "from-green-500 to-emerald-600",
    discount: 25,
  },
  {
    id: 3,
    name: "Retinol Night Cream",
    price: "$59",
    originalPrice: "$79",
    rating: 5.0,
    reviews: 567,
    image: "./Retinolcream.jpeg",
    description: "Anti-aging formula for overnight skin renewal",
    badge: "Premium",
    badgeColor: "from-yellow-500 to-orange-600",
    discount: 25,
  },
]

const Products = () => {
  const [visibleItems, setVisibleItems] = useState([])
  const [likedItems, setLikedItems] = useState([])
  const [hoveredItem, setHoveredItem] = useState(null)
  const [addedToCart, setAddedToCart] = useState([])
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
            }, index * 200)
          }
        },
        { threshold: 0.1, rootMargin: "50px" },
      )

      observer.observe(ref)
      return observer
    })

    return () => {
      observers.forEach((observer) => observer?.disconnect())
    }
  }, [])

  const toggleLike = (index) => {
    setLikedItems((prev) => {
      const newState = [...prev]
      newState[index] = !newState[index]
      return newState
    })
  }

  const addToCart = (index) => {
    setAddedToCart((prev) => {
      const newState = [...prev]
      newState[index] = true
      return newState
    })

    // Reset after animation
    setTimeout(() => {
      setAddedToCart((prev) => {
        const newState = [...prev]
        newState[index] = false
        return newState
      })
    }, 2000)
  }

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-24 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 relative overflow-hidden"
    >
      {/* Enhanced Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Dynamic gradient orbs */}
        <div
          className="absolute w-96 h-96 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob-float"
          style={{
            top: "10%",
            left: "10%",
            transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
          }}
        />
        <div
          className="absolute w-80 h-80 bg-gradient-to-r from-orange-300 to-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob-float animation-delay-2000"
          style={{
            bottom: "10%",
            right: "10%",
            transform: `translate(${mousePosition.x * -0.015}px, ${mousePosition.y * 0.025}px)`,
          }}
        />
        <div
          className="absolute w-72 h-72 bg-gradient-to-r from-purple-300 to-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob-float animation-delay-4000"
          style={{
            top: "50%",
            left: "50%",
            transform: `translate(-50%, -50%) translate(${mousePosition.x * 0.01}px, ${mousePosition.y * -0.02}px)`,
          }}
        />

        {/* Floating sparkles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-sparkle-float opacity-20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${8 + Math.random() * 4}s`,
              }}
            >
              <Sparkles className="w-3 h-3 text-pink-400" />
            </div>
          ))}
        </div>

        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.02]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23000000' fillOpacity='0.4'%3E%3Ccircle cx='7' cy='7' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: "60px 60px",
            }}
          />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Enhanced Header */}
        <div className="text-center mb-12 sm:mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-pink-100 to-purple-100 rounded-full text-pink-600 text-sm font-medium mb-6 animate-fade-in-up">
            <Sparkles className="w-4 h-4 mr-2 animate-pulse" />
            Featured Collection
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            <span className="inline-block animate-slide-up">Our Best</span>
            <span className="block bg-gradient-to-r from-pink-500 via-purple-500 to-orange-500 bg-clip-text text-transparent animate-gradient-flow bg-300">
              Products
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-300">
            Discover our best-selling skincare essentials loved by thousands of customers worldwide
          </p>

          {/* Decorative elements */}
          <div className="mt-8 flex justify-center space-x-2">
            <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" />
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce animation-delay-200" />
            <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce animation-delay-400" />
          </div>
        </div>

        {/* Enhanced Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              ref={(el) => (itemRefs.current[index] = el)}
              className={`group relative bg-white/80 backdrop-blur-sm rounded-3xl p-4 sm:p-6 shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:scale-105 hover:-translate-y-4 border border-white/50 hover:border-pink-200/50 ${
                visibleItems[index] ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
              onMouseEnter={() => setHoveredItem(index)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-orange-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />

              {/* Product Image Container */}
              <div className="relative overflow-hidden rounded-2xl mb-4 sm:mb-6 bg-gradient-to-br from-gray-50 to-gray-100">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-48 sm:h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />

                {/* Shimmer effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />

                {/* Enhanced Overlay with actions */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-center justify-center space-x-4 transition-all duration-500 ${
                    hoveredItem === index ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <button className="bg-white/90 backdrop-blur-sm p-3 rounded-full hover:bg-white transition-all duration-300 hover:scale-110 transform hover:-translate-y-1 shadow-lg">
                    <Eye className="w-5 h-5 text-gray-700" />
                  </button>
                  <button className="bg-white/90 backdrop-blur-sm p-3 rounded-full hover:bg-white transition-all duration-300 hover:scale-110 transform hover:-translate-y-1 shadow-lg">
                    <Plus className="w-5 h-5 text-gray-700" />
                  </button>
                </div>

                {/* Enhanced Like button */}
                <button
                  onClick={() => toggleLike(index)}
                  className="absolute top-4 right-4 p-2.5 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all duration-300 hover:scale-110 transform hover:-translate-y-1 shadow-lg group/heart"
                >
                  <Heart
                    className={`w-5 h-5 transition-all duration-300 ${
                      likedItems[index]
                        ? "text-red-500 fill-current scale-110 animate-heart-beat"
                        : "text-gray-600 group-hover/heart:text-red-400"
                    }`}
                  />
                </button>

                {/* Enhanced Badge */}
                <div
                  className={`absolute top-4 left-4 bg-gradient-to-r ${product.badgeColor} text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg transform -rotate-3 group-hover:rotate-0 transition-transform duration-300`}
                >
                  {product.badge}
                </div>

                {/* Discount badge */}
                <div className="absolute bottom-4 left-4 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold animate-pulse-subtle">
                  -{product.discount}%
                </div>
              </div>

              {/* Enhanced Product Info */}
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-pink-500 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300 leading-tight">
                    {product.name}
                  </h3>
                  <div className="flex items-center space-x-1 bg-yellow-50 px-2 py-1 rounded-full">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-bold text-gray-900">{product.rating}</span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-gray-600 group-hover:text-gray-700 transition-colors duration-300 leading-relaxed">
                  {product.description}
                </p>

                {/* Enhanced Pricing */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-gray-900">{product.price}</span>
                    <span className="text-lg text-gray-500 line-through">{product.originalPrice}</span>
                  </div>
                  <div className="bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 px-3 py-1 rounded-full text-sm font-bold animate-pulse-subtle">
                    Save {product.discount}%
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{product.reviews.toLocaleString()} reviews</span>
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Enhanced Add to Cart Button */}
                <button
                  onClick={() => addToCart(index)}
                  className={`w-full py-3 rounded-full font-bold transition-all duration-300 flex items-center justify-center group/cart transform hover:-translate-y-1 shadow-lg hover:shadow-xl ${
                    addedToCart[index]
                      ? "bg-green-500 text-white"
                      : "bg-gradient-to-r from-pink-500 to-purple-600 text-white hover:shadow-pink-500/25"
                  }`}
                >
                  <ShoppingCart className="w-5 h-5 mr-2 group-hover/cart:scale-110 transition-transform" />
                  {addedToCart[index] ? "Added to Cart!" : "Add to Cart"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced View All Products Button */}
        <div className="text-center mt-16 sm:mt-20">
          <button className="group bg-white/80 backdrop-blur-sm text-gray-900 px-8 py-4 rounded-full font-bold border-2 border-gray-200 hover:border-pink-500 hover:text-pink-500 transition-all duration-300 hover:scale-105 hover:shadow-xl transform hover:-translate-y-1">
            <span className="mr-2">View All Products</span>
            <span className="inline-block group-hover:translate-x-1 transition-transform duration-300">→</span>
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob-float {
          0%, 100% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
          25% { transform: translate(20px, -30px) scale(1.05) rotate(90deg); }
          50% { transform: translate(-15px, 20px) scale(0.95) rotate(180deg); }
          75% { transform: translate(30px, 10px) scale(1.02) rotate(270deg); }
        }
        @keyframes sparkle-float {
          0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); opacity: 0.2; }
          25% { transform: translateY(-20px) rotate(90deg) scale(1.1); opacity: 0.4; }
          50% { transform: translateY(-40px) rotate(180deg) scale(0.9); opacity: 0.6; }
          75% { transform: translateY(-20px) rotate(270deg) scale(1.05); opacity: 0.3; }
        }
        @keyframes gradient-flow {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes heart-beat {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.2); }
        }
        @keyframes pulse-subtle {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.02); }
        }
        @keyframes slide-up {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes fade-in-up {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        .animate-blob-float { animation: blob-float 12s ease-in-out infinite; }
        .animate-sparkle-float { animation: sparkle-float 8s ease-in-out infinite; }
        .animate-gradient-flow { 
          animation: gradient-flow 4s ease-in-out infinite;
          background-size: 300% 300%;
        }
        .animate-heart-beat { animation: heart-beat 0.6s ease-in-out; }
        .animate-pulse-subtle { animation: pulse-subtle 2s ease-in-out infinite; }
        .animate-slide-up { animation: slide-up 0.8s ease-out; }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out; }
        .bg-300 { background-size: 300% 300%; }
        
        .animation-delay-200 { animation-delay: 0.2s; }
        .animation-delay-300 { animation-delay: 0.3s; }
        .animation-delay-400 { animation-delay: 0.4s; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </section>
  )
}

export default Products
