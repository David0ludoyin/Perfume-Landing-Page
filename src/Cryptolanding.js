"use client"

import { useState, useEffect } from "react"
import { Button } from "./Components/Ui/Button"
import { Input } from "./Components/Ui/Input"
import { Card, CardContent } from "./Components/Ui/Card"
import LazyImage from "./Components/LazyImage"
import "./Cryptolanding.css"
// Clean Icon Components
const Bitcoin = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 6.41L11 10.83 9.59 9.41 8.17 10.83l1.41 1.41L8.17 13.66l1.42 1.41L11 13.66l1.41 1.41 1.42-1.41L12.41 12l1.42-1.42-1.42-1.41z" />
  </svg>
)

const TrendingUp = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
    <polyline points="17 6 23 6 23 12"></polyline>
  </svg>
)

const Shield = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  </svg>
)

const Zap = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
  </svg>
)

const Globe = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="2" y1="12" x2="22" y2="12"></line>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
  </svg>
)

const Users = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
  </svg>
)

const ArrowRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
)

const Menu = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full">
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
)

const X = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
)

const Star = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
)

const Calculator = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full">
    <rect x="4" y="2" width="16" height="20" rx="2"></rect>
    <line x1="8" y1="6" x2="16" y2="6"></line>
    <line x1="16" y1="14" x2="16" y2="18"></line>
    <path d="M16 10h.01"></path>
    <path d="M12 10h.01"></path>
    <path d="M8 10h.01"></path>
    <path d="M12 14h.01"></path>
    <path d="M8 14h.01"></path>
    <path d="M8 18h.01"></path>
  </svg>
)

const Bell = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
  </svg>
)

const Play = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
    <path d="M8 5v14l11-7z" />
  </svg>
)

const Minimize = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full">
    <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
  </svg>
)

const Maximize = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full">
    <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
  </svg>
)

// Animated Counter Component
const AnimatedCounter = ({ end, duration = 2000, prefix = "", suffix = "" }) => {
  const [count, setCount] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)

  useEffect(() => {
    if (!hasStarted) {
      setHasStarted(true)
      let startTime
      const animate = (currentTime) => {
        if (!startTime) startTime = currentTime
        const progress = Math.min((currentTime - startTime) / duration, 1)
        setCount(Math.floor(progress * end))
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      setTimeout(() => requestAnimationFrame(animate), 500)
    }
  }, [hasStarted, end, duration])

  return (
    <span>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

// Typing Animation Component
const TypingAnimation = ({ texts, speed = 100, deleteSpeed = 50, pauseTime = 2000 }) => {
  const [displayText, setDisplayText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentText = texts[currentIndex]
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < currentText.length) {
            setDisplayText(currentText.slice(0, displayText.length + 1))
          } else {
            setTimeout(() => setIsDeleting(true), pauseTime)
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1))
          } else {
            setIsDeleting(false)
            setCurrentIndex((prev) => (prev + 1) % texts.length)
          }
        }
      },
      isDeleting ? deleteSpeed : speed,
    )
    return () => clearTimeout(timeout)
  }, [displayText, currentIndex, isDeleting, texts, speed, deleteSpeed, pauseTime])

  return (
    <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-yellow-400 bg-clip-text text-transparent">
      {displayText}
      <span className="text-purple-400 animate-pulse">|</span>
    </span>
  )
}

// Live Price Ticker Component
const PriceTicker = () => {
  const [prices, setPrices] = useState([
    { symbol: "BTC", price: 45234.56, change: 2.34 },
    { symbol: "ETH", price: 3456.78, change: -1.23 },
    { symbol: "ADA", price: 1.23, change: 5.67 },
    { symbol: "DOT", price: 23.45, change: 3.21 },
    { symbol: "SOL", price: 98.76, change: -0.87 },
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setPrices((prev) =>
        prev.map((coin) => ({
          ...coin,
          price: coin.price + (Math.random() - 0.5) * coin.price * 0.02,
          change: (Math.random() - 0.5) * 10,
        })),
      )
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="price-ticker">
      <div className="ticker-scroll">
        {[...prices, ...prices, ...prices].map((coin, index) => (
          <div key={index} className="ticker-item">
            <span className="font-bold text-purple-400">{coin.symbol}</span>
            <span className="text-white">${coin.price.toFixed(2)}</span>
            <span className={coin.change >= 0 ? "text-green-400" : "text-red-400"}>
              {coin.change >= 0 ? "+" : ""}
              {coin.change.toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

// Social Proof Notifications
const SocialProofNotification = () => {
  const [currentNotification, setCurrentNotification] = useState(null)

  const proofMessages = [
    "🎉 Sarah from New York just earned $2,340",
    "💰 Michael from London made $1,890",
    "🚀 Emma from Tokyo gained $3,210",
    "⭐ David from Berlin earned $1,560",
    "🔥 Lisa from Sydney made $2,780",
  ]

  useEffect(() => {
    const showNotification = () => {
      const message = proofMessages[Math.floor(Math.random() * proofMessages.length)]
      setCurrentNotification({ id: Date.now(), message })
      setTimeout(() => setCurrentNotification(null), 4000)
    }

    const interval = setInterval(showNotification, 8000)
    showNotification()
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      {currentNotification && (
        <div className="social-notification">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 flex-shrink-0">
              <Bell />
            </div>
            <span>{currentNotification.message}</span>
          </div>
        </div>
      )}
    </>
  )
}

// Professional Video Player Component
const VideoPlayer = ({ isOpen, onClose, isMinimized, onToggleMinimize }) => {
  const [isPlaying, setIsPlaying] = useState(false)

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop for full-screen mode */}
      {!isMinimized && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <div className="video-player-modal" onClick={(e) => e.stopPropagation()}>
            <div className="video-player-header">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-white font-medium ml-2">CryptoVault Platform Demo</span>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={onToggleMinimize} className="video-control-btn" title="Minimize">
                  <Minimize />
                </button>
                <button onClick={onClose} className="video-control-btn" title="Close">
                  <X />
                </button>
              </div>
            </div>

            <div className="video-content">
              <div className="video-placeholder">
                <div className="video-overlay">
                  <button className="play-button" onClick={() => setIsPlaying(!isPlaying)}>
                    <Play />
                  </button>
                  <div className="video-info">
                    <h3 className="text-2xl font-bold text-white mb-2">Live Trading Platform</h3>
                    <p className="text-gray-300">See how professionals trade on CryptoVault</p>
                  </div>
                </div>

                {/* Simulated trading interface */}
                <div className="trading-simulation">
                  <div className="trading-header">
                    <div className="trading-pair">BTC/USDT</div>
                    <div className="trading-price">$45,234.56</div>
                    <div className="trading-change positive">+2.34%</div>
                  </div>

                  <div className="trading-chart">
                    <div className="chart-line"></div>
                    <div className="chart-indicators">
                      <div className="indicator green"></div>
                      <div className="indicator red"></div>
                      <div className="indicator blue"></div>
                    </div>
                  </div>

                  <div className="trading-controls">
                    <div className="order-book">
                      <div className="order-item">
                        <span className="price green">45,250</span>
                        <span className="amount">0.5432</span>
                      </div>
                      <div className="order-item">
                        <span className="price green">45,240</span>
                        <span className="amount">1.2345</span>
                      </div>
                      <div className="order-item">
                        <span className="price red">45,220</span>
                        <span className="amount">0.8765</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="video-stats">
                <div className="stat">
                  <div className="stat-value">2.1M+</div>
                  <div className="stat-label">Active Traders</div>
                </div>
                <div className="stat">
                  <div className="stat-value">$50B+</div>
                  <div className="stat-label">Daily Volume</div>
                </div>
                <div className="stat">
                  <div className="stat-value">0.1%</div>
                  <div className="stat-label">Trading Fees</div>
                </div>
                <div className="stat">
                  <div className="stat-value">24/7</div>
                  <div className="stat-label">Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Minimized floating player */}
      {isMinimized && (
        <div className="floating-video-player">
          <div className="floating-video-header">
            <span className="text-white text-sm font-medium">Platform Demo</span>
            <div className="flex items-center gap-1">
              <button onClick={onToggleMinimize} className="floating-control-btn" title="Expand">
                <Maximize />
              </button>
              <button onClick={onClose} className="floating-control-btn" title="Close">
                <X />
              </button>
            </div>
          </div>
          <div className="floating-video-content">
            <div className="mini-trading-view">
              <div className="mini-chart">
                <div className="mini-line"></div>
              </div>
              <div className="mini-stats">
                <div className="mini-price">$45,234</div>
                <div className="mini-change positive">+2.34%</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

// Crypto Calculator Widget
const CryptoCalculator = () => {
  const [amount, setAmount] = useState(1)
  const [fromCrypto, setFromCrypto] = useState("BTC")
  const [toCrypto, setToCrypto] = useState("USD")
  const [result, setResult] = useState(45234.56)

  const cryptoPrices = {
    BTC: 45234.56,
    ETH: 3456.78,
    ADA: 1.23,
    SOL: 98.76,
    USD: 1,
  }

  useEffect(() => {
    const fromPrice = cryptoPrices[fromCrypto]
    const toPrice = cryptoPrices[toCrypto]
    setResult((amount * fromPrice) / toPrice)
  }, [amount, fromCrypto, toCrypto])

  return (
    <div className="crypto-calculator">
      <div className="flex items-center gap-2 mb-6 text-white">
        <div className="w-5 h-5 text-purple-400">
          <Calculator />
        </div>
        <h3 className="text-lg font-semibold">Crypto Calculator</h3>
      </div>
      <div className="calculator-inputs">
        <div className="input-group">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number.parseFloat(e.target.value) || 0)}
            className="calc-input"
          />
          <select value={fromCrypto} onChange={(e) => setFromCrypto(e.target.value)} className="calc-select">
            <option value="BTC">BTC</option>
            <option value="ETH">ETH</option>
            <option value="ADA">ADA</option>
            <option value="SOL">SOL</option>
            <option value="USD">USD</option>
          </select>
        </div>
        <div className="calc-arrow">→</div>
        <div className="input-group">
          <input type="text" value={result.toFixed(2)} readOnly className="calc-input calc-result" />
          <select value={toCrypto} onChange={(e) => setToCrypto(e.target.value)} className="calc-select">
            <option value="USD">USD</option>
            <option value="BTC">BTC</option>
            <option value="ETH">ETH</option>
            <option value="ADA">ADA</option>
            <option value="SOL">SOL</option>
          </select>
        </div>
      </div>
    </div>
  )
}

// Floating Action Buttons
const FloatingActionButtons = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="floating-actions">
      <div className={`fab-menu ${isOpen ? "open" : ""}`}>
        <button className="fab-item" title="Live Chat">
          💬
        </button>
        <button className="fab-item" title="Help">
          ❓
        </button>
        <button className="fab-item" title="Calculator">
          🧮
        </button>
      </div>
      <button className="fab-main" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "✕" : "💬"}
      </button>
    </div>
  )
}

const CryptoLanding = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const [videoOpen, setVideoOpen] = useState(false)
  const [videoMinimized, setVideoMinimized] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleVideoOpen = () => {
    setVideoOpen(true)
    setVideoMinimized(false)
  }

  const handleVideoClose = () => {
    setVideoOpen(false)
    setVideoMinimized(false)
  }

  const handleVideoToggleMinimize = () => {
    setVideoMinimized(!videoMinimized)
  }

  const stats = [
    { label: "Active Users", value: 2500000, icon: Users, prefix: "", suffix: "+" },
    { label: "Trading Volume", value: 50, icon: TrendingUp, prefix: "$", suffix: "B+" },
    { label: "Countries", value: 180, icon: Globe, prefix: "", suffix: "+" },
    { label: "Cryptocurrencies", value: 500, icon: Bitcoin, prefix: "", suffix: "+" },
  ]

  const features = [
    {
      icon: Shield,
      title: "Bank-Level Security",
      description: "Your assets are protected with military-grade encryption and cold storage technology.",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Execute trades in milliseconds with our advanced matching engine and global infrastructure.",
    },
    {
      icon: TrendingUp,
      title: "Advanced Analytics",
      description: "Make informed decisions with real-time charts, technical indicators, and market insights.",
    },
    {
      icon: Globe,
      title: "Global Access",
      description: "Trade 24/7 from anywhere in the world with our mobile and web platforms.",
    },
  ]

  return (
    <div className="crypto-landing">
      {/* Price Ticker */}
      <PriceTicker />

      {/* Social Proof Notifications */}
      <SocialProofNotification />

      {/* Floating Action Buttons */}
      <FloatingActionButtons />

      {/* Video Player */}
      <VideoPlayer
        isOpen={videoOpen}
        onClose={handleVideoClose}
        isMinimized={videoMinimized}
        onToggleMinimize={handleVideoToggleMinimize}
      />

      {/* Animated Background Elements */}
      <div className="background-elements">
        <div className="bg-blob bg-blob-1"></div>
        <div className="bg-blob bg-blob-2"></div>
        <div className="bg-blob bg-blob-3"></div>
      </div>

      {/* Header */}
      <header className={`header ${scrollY > 50 ? "header-scrolled" : ""}`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                <Bitcoin className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                CryptoVault
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#features" className="hover:text-purple-400 transition-colors">
                Features
              </a>
              <a href="#about" className="hover:text-purple-400 transition-colors">
                About
              </a>
              <a href="#pricing" className="hover:text-purple-400 transition-colors">
                Pricing
              </a>
              <a href="#contact" className="hover:text-purple-400 transition-colors">
                Contact
              </a>
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              <Button variant="ghost" className="text-white hover:text-purple-400 hover:bg-purple-500/10">
                Sign In
              </Button>
              <Button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white border-0 glow-btn">
                Get Started
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden w-6 h-6" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-purple-500/20">
              <nav className="flex flex-col space-y-4 mt-4">
                <a href="#features" className="hover:text-purple-400 transition-colors">
                  Features
                </a>
                <a href="#about" className="hover:text-purple-400 transition-colors">
                  About
                </a>
                <a href="#pricing" className="hover:text-purple-400 transition-colors">
                  Pricing
                </a>
                <a href="#contact" className="hover:text-purple-400 transition-colors">
                  Contact
                </a>
                <div className="flex flex-col space-y-2 pt-4 border-t border-purple-500/20">
                  <Button
                    variant="ghost"
                    className="text-white hover:text-purple-400 hover:bg-purple-500/10 justify-start"
                  >
                    Sign In
                  </Button>
                  <Button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white border-0 justify-start">
                    Get Started
                  </Button>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="container mx-auto text-center">
          <div className="fade-in-up">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              The Future of{" "}
              <TypingAnimation texts={["Cryptocurrency", "Digital Assets", "DeFi Trading", "Blockchain"]} /> Trading
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Join millions of traders worldwide. Buy, sell, and trade cryptocurrencies with the most trusted platform
              in the industry.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button size="lg" className="modern-btn flex items-center gap-2 whitespace-nowrap">
                <span>Start Trading Now</span>
                <ArrowRight />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="modern-outline-btn whitespace-nowrap"
                onClick={handleVideoOpen}
              >
                Watch Platform Demo
              </Button>
            </div>
          </div>

          {/* Hero Image - Interactive Dashboard Preview */}
          <div className="relative fade-in-up delay-500">
            <div className="relative mx-auto max-w-xl group cursor-pointer" onClick={handleVideoOpen}>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-2xl blur-3xl group-hover:blur-2xl transition-all duration-500"></div>

              {/* Floating UI Elements */}
              <div className="absolute -top-4 -left-4 bg-green-500/90 backdrop-blur-sm rounded-lg px-3 py-1 text-xs font-semibold animate-bounce">
                +24.5% Today
              </div>
              <div className="absolute -top-2 -right-6 bg-purple-500/90 backdrop-blur-sm rounded-full w-12 h-12 flex items-center justify-center animate-pulse">
                <span className="text-xs font-bold">LIVE</span>
              </div>

              {/* Main Image with Overlay */}
              <div className="relative overflow-hidden rounded-2xl">
                <LazyImage
                  src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=480&h=270&fit=crop&crop=center"
                  alt="Modern Crypto Dashboard"
                  width="480"
                  height="270"
                  className="relative shadow-2xl mx-auto floating group-hover:scale-105 transition-transform duration-500"
                />

                {/* Interactive Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 transform scale-0 group-hover:scale-100 transition-transform duration-300">
                    <Play className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* Floating Stats */}
                <div className="absolute top-4 left-4 space-y-2">
                  <div className="bg-black/30 backdrop-blur-sm rounded-lg px-2 py-1 text-xs">
                    <span className="text-green-400">BTC</span> $45,234
                  </div>
                  <div className="bg-black/30 backdrop-blur-sm rounded-lg px-2 py-1 text-xs">
                    <span className="text-blue-400">ETH</span> $3,456
                  </div>
                </div>
              </div>

              {/* Click to Demo Text */}
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-sm text-purple-400 font-medium">Click to watch platform demo</p>
              </div>
            </div>
          </div>

          {/* Modern Scroll Indicator */}
          <div className="scroll-indicator-container">
            <div className="scroll-indicator">
              <span>Scroll</span>
              <div className="scroll-indicator-line">
                <div className="scroll-indicator-dot"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-slate-800/50 backdrop-blur-sm">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center fade-in-up hover-lift"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg mb-4">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-white mb-2">
                  <AnimatedCounter end={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Why Choose{" "}
              <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                CryptoVault
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Experience the most advanced cryptocurrency trading platform with cutting-edge features designed for both
              beginners and professionals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="modern-card fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl mb-4">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Crypto Calculator Section */}
      <section className="py-12 px-4 bg-slate-800/30">
        <div className="container mx-auto">
          <CryptoCalculator />
        </div>
      </section>

      {/* Trading Section */}
      <section className="py-20 px-4 bg-slate-800/30">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="fade-in-up">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Trade with{" "}
                <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                  Confidence
                </span>
              </h2>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Our advanced trading engine processes millions of transactions per second, ensuring you never miss an
                opportunity in the fast-moving crypto markets.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  "Real-time market data and charts",
                  "Advanced order types and trading tools",
                  "Portfolio management and analytics",
                  "Mobile trading on iOS and Android",
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full"></div>
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
              <Button className="modern-yellow-btn">Explore Trading Tools</Button>
            </div>
            <div className="fade-in-up delay-300">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-2xl blur-2xl"></div>
                <LazyImage
                  src="https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=400&h=300&fit=crop&crop=center"
                  alt="Trading Interface"
                  width="400"
                  height="300"
                  className="relative rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Trusted by{" "}
              <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                Millions
              </span>
            </h2>
            <p className="text-xl text-gray-300">See what our users have to say about their experience</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "Professional Trader",
                content:
                  "CryptoVault has revolutionized my trading experience. The platform is incredibly fast and reliable.",
                rating: 5,
                avatar: "👩‍💼",
              },
              {
                name: "Michael Chen",
                role: "Crypto Investor",
                content:
                  "The security features give me peace of mind. I've been using CryptoVault for over 2 years now.",
                rating: 5,
                avatar: "👨‍💻",
              },
              {
                name: "Emma Davis",
                role: "DeFi Enthusiast",
                content:
                  "Best crypto platform I've ever used. The user interface is intuitive and the fees are competitive.",
                rating: 5,
                avatar: "👩‍🚀",
              },
            ].map((testimonial, index) => (
              <Card key={index} className="modern-card fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                <CardContent className="p-6">
                  <div className="text-3xl mb-4 text-center">{testimonial.avatar}</div>
                  <div className="flex mb-4 justify-center">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <div key={i} className="w-4 h-4 text-yellow-400">
                        <Star />
                      </div>
                    ))}
                  </div>
                  <p className="text-gray-300 mb-4 italic text-center text-sm">{testimonial.content}</p>
                  <div className="text-center">
                    <div className="font-semibold text-white">{testimonial.name}</div>
                    <div className="text-xs text-gray-400">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-900/50 to-blue-900/50">
        <div className="container mx-auto text-center">
          <div className="fade-in-up">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ready to Start Your{" "}
              <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Crypto Journey?
              </span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join millions of users who trust CryptoVault for their cryptocurrency trading needs. Sign up today and get
              started in minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Input type="email" placeholder="Enter your email address" className="modern-input" />
              <Button className="modern-btn whitespace-nowrap">Get Started Free</Button>
            </div>
            <p className="text-sm text-gray-400">No credit card required • Start trading in under 5 minutes</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-slate-900 border-t border-purple-500/20">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <Bitcoin className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  CryptoVault
                </span>
              </div>
              <p className="text-gray-400 mb-4">The world's most trusted cryptocurrency trading platform.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Products</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-purple-400 transition-colors">
                    Spot Trading
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition-colors">
                    Futures
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition-colors">
                    Options
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition-colors">
                    Staking
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-purple-400 transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition-colors">
                    Press
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition-colors">
                    Legal
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-purple-400 transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition-colors">
                    API Docs
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition-colors">
                    Status
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-purple-500/20 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Developed by David. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default CryptoLanding
