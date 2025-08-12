"use client"

import React, { useState, useEffect, useCallback, useMemo, useRef } from "react"
import { Button } from "./ui/button"
import {
  Star,
  Heart,
  ShoppingBag,
  Sparkles,
  Zap,
  Award,
  Eye,
  Share2,
  ArrowRight,
  Gift,
  Clock,
  Truck,
  Shield,
  ShoppingCart,
} from "lucide-react"

const products = [
  {
    id: 1,
    name: "Royal Essence",
    price: 340,
    originalPrice: 420,
    collection: "CROWN SERIES",
    image: "./Royal.jpeg",
    hoverImage: "./Royal.jpeg",
    description: "Majestic blend of rare florals and precious oils with golden accents, embodying regal elegance.",
    rating: 4.9,
    reviews: 127,
    badge: "Best Seller",
    isNew: false,
    ingredients: ["Rose Petals", "Jasmine", "Sandalwood", "Gold Leaf"],
    color: "from-rose-400 to-pink-600",
    discount: 19,
    notes: {
      top: ["Bulgarian Rose", "Pink Pepper"],
      heart: ["Jasmine Sambac", "Peony"],
      base: ["Sandalwood", "White Musk"],
    },
    sillage: "Strong",
    longevity: "8-12 hours",
    category: "Floral Oriental",
  },
  {
    id: 2,
    name: "Midnight Luxury",
    price: 295,
    originalPrice: null,
    collection: "SIGNATURE",
    image: "./Midnight.jpg",
    hoverImage: "./Midnight.jpg",
    description:
      "Sophisticated evening fragrance with golden undertones and mysterious allure, perfect for special nights.",
    rating: 4.8,
    reviews: 89,
    badge: "Limited Edition",
    isNew: true,
    ingredients: ["Amber", "Vanilla", "Musk", "Black Orchid"],
    color: "from-amber-400 to-orange-600",
    discount: 0,
    notes: {
      top: ["Black Currant", "Bergamot"],
      heart: ["Black Orchid", "Dark Chocolate"],
      base: ["Amber", "Vanilla", "Patchouli"],
    },
    sillage: "Moderate",
    longevity: "6-10 hours",
    category: "Oriental Gourmand",
  },
  {
    id: 3,
    name: "Diamond Dreams",
    price: 480,
    originalPrice: null,
    collection: "EXCLUSIVE",
    image: "./Diamond.jpeg",
    hoverImage: "./Diamond.jpeg",
    description: "Ultra-premium essence with crystalline clarity and diamond-infused luxury, a truly unique scent.",
    rating: 5.0,
    reviews: 45,
    badge: "Exclusive",
    isNew: false,
    ingredients: ["White Tea", "Bergamot", "Cedar", "Diamond Dust"],
    color: "from-cyan-400 to-blue-600",
    discount: 0,
    notes: {
      top: ["Bergamot", "White Tea", "Grapefruit"],
      heart: ["Iris", "Lily of the Valley"],
      base: ["Cedar", "White Musk", "Crystalline Amber"],
    },
    sillage: "Elegant",
    longevity: "10-14 hours",
    category: "Fresh Woody",
  },
  {
    id: 4,
    name: "Velvet Noir",
    price: 385,
    originalPrice: 450,
    collection: "MIDNIGHT",
    image: "./Velvet.png",
    hoverImage: "./Velvet.png",
    description: "Seductive and mysterious with deep velvet undertones, a captivating and long-lasting aroma.",
    rating: 4.7,
    reviews: 73,
    badge: "Editor's Choice",
    isNew: false,
    ingredients: ["Black Rose", "Velvet", "Oud", "Smoke"],
    color: "from-purple-600 to-indigo-800",
    discount: 14,
    notes: {
      top: ["Black Pepper", "Pink Pepper"],
      heart: ["Black Rose", "Velvet Orchid"],
      base: ["Oud", "Smoky Incense", "Dark Vanilla"],
    },
    sillage: "Intense",
    longevity: "12+ hours",
    category: "Oriental Spicy",
  },
]

// Enhanced LazyImage with better error handling and fallbacks
const LazyImage = React.memo(({ src, hoverSrc, alt, className, onLoad }) => {
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)
  const [inView, setInView] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [currentSrc, setCurrentSrc] = useState(null)
  const imgRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 },
    )
    if (imgRef.current) {
      observer.observe(imgRef.current)
    }
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (inView) {
      if (isHovered && hoverSrc) {
        setCurrentSrc(hoverSrc)
      } else {
        setCurrentSrc(src)
      }
    }
  }, [isHovered, src, hoverSrc, inView])

  const handleLoad = useCallback(() => {
    setLoaded(true)
    setError(false)
    onLoad?.()
  }, [onLoad])

  const handleError = useCallback(() => {
    setError(true)
    setLoaded(false)
    // Try fallback to placeholder
    if (currentSrc !== `/placeholder.svg?height=400&width=300&text=${encodeURIComponent(alt)}`) {
      setCurrentSrc(`/placeholder.svg?height=400&width=300&text=${encodeURIComponent(alt)}`)
      setError(false)
    }
  }, [currentSrc, alt])

  return (
    <div
      ref={imgRef}
      className={`relative ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Loading state */}
      {inView && !loaded && !error && (
        <div className="absolute inset-0 bg-gradient-to-br from-luxury-pearl to-luxury-silver/30 flex items-center justify-center rounded-xl animate-pulse">
          <div className="flex flex-col items-center gap-3">
            <div className="animate-spin">
              <Sparkles className="w-8 h-8 text-luxury-electric-purple" />
            </div>
            <span className="text-luxury-deep-purple text-sm font-medium">Loading...</span>
          </div>
        </div>
      )}

      {/* Main image */}
      {inView && currentSrc && (
        <img
          src={currentSrc || "/placeholder.svg"}
          alt={alt}
          className={`${className} transition-all duration-700 ${loaded ? "opacity-100" : "opacity-0"} ${isHovered ? "scale-110" : "scale-100"}`}
          onLoad={handleLoad}
          onError={handleError}
          loading="lazy"
          decoding="async"
        />
      )}

      {/* Error state with styled placeholder */}
      {error && (
        <div className="absolute inset-0 bg-gradient-to-br from-luxury-pearl via-luxury-silver/20 to-luxury-champagne/10 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-luxury-silver/40">
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-luxury-electric-purple/10 rounded-full flex items-center justify-center mb-4 mx-auto">
              <Sparkles className="w-8 h-8 text-luxury-electric-purple/60" />
            </div>
            <h3 className="text-luxury-deep-purple font-semibold text-lg mb-2">{alt}</h3>
            <p className="text-luxury-navy/60 text-sm">Luxury Fragrance</p>
            <div className="mt-4 flex justify-center">
              <div className="w-12 h-2 bg-gradient-to-r from-luxury-electric-purple to-luxury-gold rounded-full opacity-60"></div>
            </div>
          </div>
        </div>
      )}

      {/* Placeholder when not in view */}
      {!inView && (
        <div className="absolute inset-0 bg-gradient-to-br from-luxury-pearl to-luxury-silver/20 rounded-xl"></div>
      )}
    </div>
  )
})
LazyImage.displayName = "LazyImage"

// Enhanced Quick View Modal with fragrance notes
const QuickViewModal = React.memo(({ product, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState("overview")

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-luxury-midnight/80 flex items-center justify-center z-50 p-4 backdrop-blur-md">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto scrollbar-thin animate-in fade-in zoom-in duration-300 shadow-luxury border border-luxury-silver/20">
        <div className="p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-3xl font-bold text-luxury-deep-purple mb-2 luxury-text-gradient">{product.name}</h3>
              <p className="text-luxury-electric-purple font-semibold tracking-wider text-sm">{product.collection}</p>
            </div>
            <button
              onClick={onClose}
              className="p-3 hover:bg-luxury-silver/20 rounded-full transition-all duration-300 text-luxury-deep-purple hover:text-luxury-electric-purple text-2xl font-bold hover:scale-110"
            >
              ×
            </button>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="aspect-square rounded-2xl overflow-hidden relative group bg-gradient-to-br from-luxury-pearl to-luxury-silver/20">
                <LazyImage
                  src={product.image}
                  hoverSrc={product.hoverImage}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onLoad={() => {}}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-midnight/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Enhanced Fragrance Pyramid */}
              <div className="bg-gradient-to-br from-luxury-pearl to-white rounded-2xl p-6 border border-luxury-silver/30 shadow-lg">
                <h4 className="font-bold text-luxury-deep-purple mb-4 flex items-center">
                  <Sparkles className="w-5 h-5 mr-2 text-luxury-electric-purple animate-twinkle" />
                  Fragrance Notes
                </h4>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-semibold text-luxury-deep-purple mb-2">Top Notes</p>
                    <div className="flex flex-wrap gap-2">
                      {product.notes.top.map((note, i) => (
                        <span
                          key={i}
                          className="text-xs bg-gradient-to-r from-luxury-champagne/20 to-luxury-gold/20 text-luxury-deep-purple px-3 py-1 rounded-full border border-luxury-gold/30 font-medium"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-luxury-deep-purple mb-2">Heart Notes</p>
                    <div className="flex flex-wrap gap-2">
                      {product.notes.heart.map((note, i) => (
                        <span
                          key={i}
                          className="text-xs bg-gradient-to-r from-luxury-rose-gold/20 to-luxury-electric-purple/20 text-luxury-deep-purple px-3 py-1 rounded-full border border-luxury-rose-gold/30 font-medium"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-luxury-deep-purple mb-2">Base Notes</p>
                    <div className="flex flex-wrap gap-2">
                      {product.notes.base.map((note, i) => (
                        <span
                          key={i}
                          className="text-xs bg-gradient-to-r from-luxury-silver/20 to-luxury-pearl/20 text-luxury-deep-purple px-3 py-1 rounded-full border border-luxury-silver/30 font-medium"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-luxury-navy/80 text-lg leading-relaxed">{product.description}</p>

              <div className="flex items-center gap-3">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 transition-colors duration-200 ${
                        i < Math.floor(product.rating)
                          ? "text-luxury-gold fill-current animate-twinkle"
                          : "text-luxury-silver/50"
                      }`}
                      style={{ animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>
                <span className="text-lg font-semibold text-luxury-deep-purple">{product.rating}</span>
                <span className="text-luxury-navy/60">({product.reviews} reviews)</span>
              </div>

              {/* Enhanced Product Details Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-luxury-pearl to-luxury-silver/20 rounded-xl p-4 border border-luxury-silver/30">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4 text-luxury-electric-purple" />
                    <span className="text-sm font-semibold text-luxury-deep-purple">Longevity</span>
                  </div>
                  <p className="text-luxury-navy/70 font-medium">{product.longevity}</p>
                </div>
                <div className="bg-gradient-to-br from-luxury-pearl to-luxury-silver/20 rounded-xl p-4 border border-luxury-silver/30">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="w-4 h-4 text-luxury-electric-purple" />
                    <span className="text-sm font-semibold text-luxury-deep-purple">Sillage</span>
                  </div>
                  <p className="text-luxury-navy/70 font-medium">{product.sillage}</p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-semibold text-luxury-deep-purple">
                  Category: <span className="text-luxury-electric-purple">{product.category}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.ingredients.map((ingredient, i) => (
                    <span
                      key={i}
                      className={`text-xs bg-gradient-to-r ${product.color} text-white px-3 py-1 rounded-full shadow-sm font-medium`}
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-luxury-silver/30">
                <span className="text-4xl font-bold luxury-text-gradient">${product.price}</span>
                {product.originalPrice && (
                  <div className="flex flex-col">
                    <span className="text-xl text-luxury-navy/50 line-through">${product.originalPrice}</span>
                    <span className="text-sm text-green-600 font-semibold bg-green-50 px-2 py-1 rounded-full">
                      Save ${product.originalPrice - product.price}
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <Button
                  className={`w-full bg-gradient-to-r ${product.color} hover:shadow-lg text-white font-semibold py-3 px-4 rounded-lg text-base transform hover:scale-105 transition-all duration-300 flex items-center justify-center whitespace-nowrap`}
                >
                  <ShoppingBag className="w-5 h-5 mr-2 flex-shrink-0" />
                  Add to Cart - ${product.price}
                </Button>

                <div className="grid grid-cols-3 gap-2">
                  <Button
                    variant="outline"
                    className="flex items-center justify-center gap-2 py-3 bg-transparent border-luxury-silver/50 text-luxury-deep-purple hover:bg-luxury-silver/20 hover:border-luxury-electric-purple hover:text-luxury-electric-purple transition-all duration-300"
                  >
                    <Heart className="w-4 h-4" />
                    Wishlist
                  </Button>
                  <Button
                    variant="outline"
                    className="flex items-center justify-center gap-2 py-3 bg-transparent border-luxury-silver/50 text-luxury-deep-purple hover:bg-luxury-silver/20 hover:border-luxury-electric-purple hover:text-luxury-electric-purple transition-all duration-300"
                  >
                    <Share2 className="w-4 h-4" />
                    Share
                  </Button>
                  <Button
                    variant="outline"
                    className="flex items-center justify-center gap-2 py-3 bg-transparent border-luxury-silver/50 text-luxury-deep-purple hover:bg-luxury-silver/20 hover:border-luxury-electric-purple hover:text-luxury-electric-purple transition-all duration-300"
                  >
                    <Gift className="w-4 h-4" />
                    Gift
                  </Button>
                </div>
              </div>

              {/* Enhanced trust badges */}
              <div className="flex items-center justify-around pt-6 border-t border-luxury-silver/30">
                <div className="text-center group">
                  <Truck className="w-6 h-6 text-green-500 mx-auto mb-1 group-hover:animate-bounce" />
                  <p className="text-xs text-luxury-navy/60 font-medium">Free Shipping</p>
                </div>
                <div className="text-center group">
                  <Shield className="w-6 h-6 text-blue-500 mx-auto mb-1 group-hover:animate-bounce" />
                  <p className="text-xs text-luxury-navy/60 font-medium">Authentic</p>
                </div>
                <div className="text-center group">
                  <Gift className="w-6 h-6 text-luxury-electric-purple mx-auto mb-1 group-hover:animate-bounce" />
                  <p className="text-xs text-luxury-navy/60 font-medium">Gift Wrap</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
})
QuickViewModal.displayName = "QuickViewModal"

// Enhanced ProductCard with proper button styling
const ProductCard = React.memo(({ product, isFavorite, onToggleFavorite, onAddToCart, onQuickView }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [isImageLoaded, setIsImageLoaded] = useState(false)
  const cardRef = useRef(null)

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true)
  }, [])

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false)
  }, [])

  const handleFavoriteClick = useCallback(
    (e) => {
      e.stopPropagation()
      onToggleFavorite(product.id)
    },
    [product.id, onToggleFavorite],
  )

  const handleAddToCart = useCallback(
    (e) => {
      e.stopPropagation()
      onAddToCart(product)
    },
    [product, onAddToCart],
  )

  const handleQuickView = useCallback(
    (e) => {
      e.stopPropagation()
      onQuickView(product)
    },
    [product, onQuickView],
  )

  const formatPrice = useCallback((price) => `$${price}`, [])

  return (
    <div
      ref={cardRef}
      className="group cursor-pointer transform hover:scale-[1.02] transition-all duration-500 hover:-translate-y-3 will-change-transform luxury-card"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleQuickView}
    >
      <div className="bg-white transition-all duration-500 rounded-3xl overflow-hidden shadow-lg hover:shadow-luxury border border-luxury-silver/20 relative">
        {/* Enhanced image container */}
        <div className="relative overflow-hidden bg-gradient-to-br from-luxury-pearl to-luxury-silver/20">
          <LazyImage
            src={product.image}
            hoverSrc={product.hoverImage}
            alt={product.name}
            className="w-full h-64 sm:h-72 object-cover transition-all duration-700"
            onLoad={() => setIsImageLoaded(true)}
          />

          {/* Animated gradient overlay */}
          <div
            className={`absolute inset-0 bg-gradient-to-t from-luxury-midnight/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Enhanced badges with animations */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            <div
              className={`bg-gradient-to-r ${product.color} text-white px-4 py-2 text-xs font-bold tracking-wider rounded-full shadow-lg transform transition-all duration-300 ${
                isHovered ? "scale-105 rotate-1" : "scale-100"
              }`}
            >
              {product.collection}
            </div>
            {product.isNew && (
              <div className="bg-gradient-to-r from-green-400 to-emerald-500 text-white px-3 py-1 text-xs font-bold rounded-full shadow-lg flex items-center animate-pulse">
                <Zap className="w-3 h-3 mr-1" />
                NEW
              </div>
            )}
            {product.badge && (
              <div className="bg-gradient-to-r from-luxury-gold to-luxury-champagne text-luxury-deep-purple px-3 py-1 text-xs font-bold rounded-full shadow-lg flex items-center">
                <Award className="w-3 h-3 mr-1" />
                {product.badge}
              </div>
            )}
            {product.discount > 0 && (
              <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 text-xs font-bold rounded-full shadow-lg animate-bounce">
                -{product.discount}% OFF
              </div>
            )}
          </div>

          {/* Enhanced action buttons with proper styling */}
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            <Button
              size="sm"
              onClick={handleFavoriteClick}
              className={`p-3 rounded-full transition-all duration-300 transform hover:scale-110 border-0 ${
                isFavorite
                  ? "bg-gradient-to-r from-red-400 to-pink-500 hover:from-red-500 hover:to-pink-600 text-white shadow-lg animate-pulse"
                  : "bg-white/90 backdrop-blur-sm text-luxury-deep-purple shadow-lg hover:bg-red-50 hover:text-red-500"
              } ${isHovered ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}
              style={{ transitionDelay: "0ms" }}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? "fill-current" : ""}`} />
            </Button>
            <Button
              size="sm"
              className={`bg-white/90 backdrop-blur-sm text-luxury-deep-purple p-3 rounded-full shadow-lg hover:bg-luxury-electric-purple/10 hover:text-luxury-electric-purple transform hover:scale-110 transition-all duration-300 border-0 ${
                isHovered ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
              }`}
              style={{ transitionDelay: "100ms" }}
              onClick={handleQuickView}
            >
              <Eye className="w-4 h-4" />
            </Button>
            <Button
              size="sm"
              className={`bg-white/90 backdrop-blur-sm text-luxury-deep-purple p-3 rounded-full shadow-lg hover:bg-luxury-electric-purple/10 hover:text-luxury-electric-purple transform hover:scale-110 transition-all duration-300 border-0 ${
                isHovered ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              <Share2 className="w-4 h-4" />
            </Button>
          </div>

          {/* Fragrance info overlay */}
          <div
            className={`absolute inset-x-4 bottom-4 transform transition-all duration-300 ${
              isHovered ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
            }`}
          >
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-luxury-silver/20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-luxury-deep-purple">Longevity</span>
                <span className="text-sm text-luxury-navy/70 font-medium">{product.longevity}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-luxury-deep-purple">Sillage</span>
                <span className="text-sm text-luxury-navy/70 font-medium">{product.sillage}</span>
              </div>
            </div>
          </div>

          {/* Enhanced bottom action bar */}
          <div
            className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-luxury-midnight/95 to-luxury-midnight/80 backdrop-blur-sm p-4 transform transition-all duration-500 ${
              isHovered ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
            }`}
          >
            <div className="flex gap-2">
              <Button
                className="flex-1 bg-white/20 backdrop-blur-sm text-white font-semibold py-3 rounded-xl shadow-lg hover:bg-white/30 border-0 btn-luxury"
                onClick={handleQuickView}
              >
                <Eye className="w-4 h-4 mr-2" />
                Quick View
              </Button>
              <Button
                className={`flex-1 bg-gradient-to-r ${product.color} hover:shadow-luxury text-white font-semibold py-3 rounded-xl transform hover:scale-105 transition-all duration-300 border-0 btn-luxury`}
                onClick={handleAddToCart}
              >
                <ShoppingBag className="w-4 h-4 mr-2" />
                Add to Cart
              </Button>
            </div>
          </div>
        </div>

        {/* Enhanced content section */}
        <div className="p-4 sm:p-6 space-y-4">
          <div className="space-y-3">
            <div className="flex items-start justify-between">
              <h3 className="text-xl font-bold text-luxury-deep-purple group-hover:text-luxury-electric-purple transition-colors duration-300 line-clamp-1 flex-1">
                {product.name}
              </h3>
              <div className="ml-2 text-right">
                <div className="text-2xl font-bold luxury-text-gradient">{formatPrice(product.price)}</div>
                {product.originalPrice && (
                  <div className="text-sm text-luxury-navy/50 line-through">{formatPrice(product.originalPrice)}</div>
                )}
              </div>
            </div>

            <p className="text-sm text-luxury-navy/70 line-clamp-2 leading-relaxed">{product.description}</p>

            {/* Enhanced rating with category */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 transition-colors duration-200 ${
                        i < Math.floor(product.rating)
                          ? "text-luxury-gold fill-current animate-twinkle"
                          : "text-luxury-silver/50"
                      }`}
                      style={{ animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>
                <span className="text-sm text-luxury-navy/70 font-medium">{product.rating}</span>
              </div>
              <span className="text-xs text-luxury-electric-purple bg-luxury-electric-purple/10 px-2 py-1 rounded-full font-medium border border-luxury-electric-purple/20">
                {product.category}
              </span>
            </div>

            {/* Top notes preview */}
            <div className="flex flex-wrap gap-2">
              {product.notes.top.slice(0, 2).map((note, i) => (
                <span
                  key={i}
                  className={`text-xs bg-gradient-to-r ${product.color} text-white px-3 py-1 rounded-full shadow-sm font-medium`}
                >
                  {note}
                </span>
              ))}
              {product.notes.top.length > 2 && (
                <span className="text-xs text-luxury-navy/50 hover:text-luxury-electric-purple transition-colors duration-300 cursor-pointer font-medium">
                  +{product.notes.top.length - 2} more notes
                </span>
              )}
            </div>
          </div>

          {/* Enhanced action section */}
          <div className="flex items-center justify-between pt-4 border-t border-luxury-silver/30">
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={handleFavoriteClick}
                className={`p-2 rounded-full transition-all duration-300 border-0 ${
                  isFavorite
                    ? "bg-red-50 border-red-300 text-red-500 hover:bg-red-100"
                    : "bg-luxury-silver/10 border-luxury-silver/30 text-luxury-deep-purple hover:bg-luxury-electric-purple/10 hover:border-luxury-electric-purple/30 hover:text-luxury-electric-purple"
                }`}
              >
                <Heart className={`w-4 h-4 ${isFavorite ? "fill-current" : ""}`} />
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="p-2 rounded-full bg-luxury-silver/10 border-luxury-silver/30 text-luxury-deep-purple hover:bg-luxury-electric-purple/10 hover:border-luxury-electric-purple/30 hover:text-luxury-electric-purple transition-all duration-300 border-0"
              >
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
            <Button
              size="sm"
              className={`bg-gradient-to-r ${product.color} hover:shadow-lg text-white font-semibold px-6 py-2 rounded-full transform hover:scale-105 transition-all duration-300 flex items-center gap-2 border-0 btn-luxury`}
              onClick={handleAddToCart}
            >
              Select
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
})
ProductCard.displayName = "ProductCard"

// Enhanced Floating Elements Component - View Cart Button moved to bottom right
const FloatingElements = ({ cartItemCount }) => {
  return (
    <>
      <Button 
        className="fixed bottom-4 left-4 z-50 px-4 py-2 rounded-lg shadow-lg bg-gradient-to-r from-red-500 to-purple-600 hover:from-purple-600 hover:to-red-500 text-white font-medium flex items-center gap-2 transition-all duration-300 hover:scale-105 text-sm" 
        aria-label="View Cart"
      >
        <ShoppingCart className="w-6 h-6" />
        <span className="hidden lg:inline text-lg">View Cart</span>
        {cartItemCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold animate-pulse shadow-lg">
            {cartItemCount}
          </span>
        )}
      </Button>
    </>
  )
}
FloatingElements.displayName = "FloatingElements"

export default function PerfumeShop() {
  const [favorites, setFavorites] = useState({})
  const [cartItems, setCartItems] = useState([])
  const [quickViewProduct, setQuickViewProduct] = useState(null)

  const handleToggleFavorite = useCallback((productId) => {
    setFavorites((prev) => ({
      ...prev,
      [productId]: !prev[productId],
    }))
  }, [])

  const handleAddToCart = useCallback((product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id)
      if (existingItem) {
        return prev.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }, [])

  const handleQuickView = useCallback((product) => {
    setQuickViewProduct(product)
  }, [])

  const handleCloseQuickView = useCallback(() => {
    setQuickViewProduct(null)
  }, [])

  const cartItemCount = useMemo(() => {
    return cartItems.reduce((count, item) => count + item.quantity, 0)
  }, [cartItems])

  return (
    <div className="min-h-screen bg-gradient-to-br from-luxury-pearl via-white to-luxury-silver/20 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <header className="text-center mb-12 sm:mb-16">
        <div className="flex items-center justify-center gap-3 mb-6">
          <Sparkles className="w-6 h-6 text-luxury-electric-purple animate-twinkle" />
          <span className="text-luxury-electric-purple font-medium tracking-wider uppercase text-sm">
            Premium Collection
          </span>
          <Sparkles className="w-6 h-6 text-luxury-electric-purple animate-twinkle" />
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight luxury-text-gradient drop-shadow-lg mb-4">
          Discover Your Signature Scent
        </h1>
        <p className="mt-4 text-lg sm:text-xl text-luxury-navy/70 max-w-2xl mx-auto leading-relaxed">
          Explore our exquisite collection of luxury fragrances, crafted to captivate and inspire your senses.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 max-w-7xl mx-auto">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isFavorite={!!favorites[product.id]}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={handleAddToCart}
            onQuickView={handleQuickView}
          />
        ))}
      </div>

      <QuickViewModal product={quickViewProduct} isOpen={!!quickViewProduct} onClose={handleCloseQuickView} />

      <FloatingElements cartItemCount={cartItemCount} />
    </div>
  )
}
