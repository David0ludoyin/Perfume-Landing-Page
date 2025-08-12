"use client"

import { useState, useCallback, useEffect } from "react"
import {
  Instagram,
  Twitter,
  Facebook,
  Mail,
  Phone,
  MapPin,
  Crown,
  Send,
  Heart,
  Sparkles,
  Gift,
  Star,
  ChevronUp,
} from "lucide-react"

export const FooterSection = () => {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [showScrollToTop, setShowScrollToTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollToTop(true)
      } else {
        setShowScrollToTop(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const handleSubscribe = useCallback(
    (e) => {
      e.preventDefault()
      if (email) {
        setIsSubscribed(true)
        setTimeout(() => {
          setIsSubscribed(false)
          setEmail("")
        }, 3000)
      }
    },
    [email],
  )

  return (
    <footer className="bg-luxury-midnight relative overflow-hidden">
      {/* Enhanced background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-20 w-32 h-32 bg-luxury-electric-purple rounded-2xl animate-float">
          <div className="absolute inset-2 bg-luxury-gold/20 rounded-2xl animate-pulse-slow"></div>
        </div>
        <div className="absolute bottom-20 left-10 w-24 h-24 bg-luxury-gold rounded-full animate-pulse-glow">
          <div className="absolute inset-2 bg-luxury-electric-purple/30 rounded-full animate-spin-slow"></div>
        </div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-luxury-rose-gold rounded-xl animate-bounce-gentle">
          <Sparkles className="w-8 h-8 text-white/50 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-twinkle" />
        </div>
        <div className="absolute top-20 left-1/2 w-20 h-20 bg-gradient-to-br from-luxury-gold to-luxury-electric-purple rounded-full opacity-20 animate-float">
          <Star className="w-10 h-10 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-twinkle" />
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Enhanced newsletter section */}
        <div className="py-8 sm:py-12 text-center border-b border-luxury-deep-purple/30">
          <div className="max-w-2xl mx-auto px-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 animate-text-glow">
              Join the <span className="luxury-text-gradient animate-shimmer">Elite Circle</span>
            </h2>
            <p className="text-luxury-silver/80 mb-8 text-lg">
              Be the first to discover our exclusive collections and receive VIP access to limited editions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <div className="relative flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email for luxury updates"
                  className="w-full px-6 py-4 pr-12 bg-luxury-deep-purple/50 glass-luxury rounded-2xl text-white placeholder-luxury-silver/50 border border-luxury-electric-purple/30 focus:border-luxury-gold focus:ring-2 focus:ring-luxury-gold/20 transition-all duration-300 focus:shadow-luxury"
                  disabled={isSubscribed}
                />
                <Mail className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-luxury-gold/50 pointer-events-none animate-pulse" />
              </div>
              <button
                onClick={handleSubscribe}
                disabled={isSubscribed}
                className={`px-8 py-4 font-bold rounded-2xl transition-all duration-300 flex items-center gap-2 justify-center min-w-[140px] transform hover:scale-105 ${
                  isSubscribed
                    ? "bg-green-600 text-white animate-success-pulse"
                    : "bg-gradient-to-r from-luxury-gold to-luxury-electric-purple text-white hover:shadow-luxury hover:shadow-luxury-gold/30"
                }`}
              >
                {isSubscribed ? (
                  <>
                    <Heart className="w-5 h-5 animate-bounce" />
                    Subscribed!
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    Subscribe
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Enhanced main footer content */}
        <div className="py-12 sm:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Enhanced brand section */}
          <div className="sm:col-span-2 lg:col-span-2 text-center sm:text-left">
            <div className="flex items-center gap-3 mb-4 group justify-center sm:justify-start">
              <Crown className="w-8 h-8 text-luxury-gold animate-pulse-glow group-hover:animate-bounce" />
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Luxury<span className="luxury-text-gradient animate-shimmer">Essence</span>
              </h3>
            </div>
            <p className="text-luxury-silver/80 mb-6 leading-relaxed max-w-md">
              Where opulence meets artistry. Experience fragrances that define luxury and create unforgettable
              impressions. Each bottle tells a story of elegance and sophistication.
            </p>

            {/* Enhanced social links */}
            <div className="flex gap-4 mb-6 justify-center sm:justify-start">
              {[
                { icon: Instagram, label: "Instagram", color: "hover:bg-pink-500" },
                { icon: Twitter, label: "Twitter", color: "hover:bg-blue-500" },
                { icon: Facebook, label: "Facebook", color: "hover:bg-blue-600" },
              ].map(({ icon: Icon, label, color }) => (
                <div key={label} className="relative group">
                  <a
                    href="#"
                    className={`w-12 h-12 bg-luxury-electric-purple/20 glass-luxury rounded-2xl flex items-center justify-center text-luxury-gold ${color} hover:text-white transition-all duration-300 hover:scale-110 transform`}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                  <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-luxury-midnight/90 text-white px-3 py-1 rounded-lg text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none animate-slide-up">
                    {label}
                  </div>
                </div>
              ))}
            </div>

            {/* Enhanced awards/certifications */}
            <div className="flex items-center gap-4 text-luxury-silver/60 text-sm justify-center sm:justify-start">
              <div className="flex items-center gap-2 group">
                <Star className="w-4 h-4 text-luxury-gold animate-twinkle group-hover:animate-bounce" />
                <span className="group-hover:text-luxury-gold transition-colors">Award Winning</span>
              </div>
              <div className="w-1 h-1 bg-luxury-gold rounded-full animate-pulse"></div>
              <div className="flex items-center gap-2 group">
                <Gift className="w-4 h-4 text-luxury-gold animate-pulse group-hover:animate-bounce" />
                <span className="group-hover:text-luxury-gold transition-colors">Luxury Certified</span>
              </div>
            </div>
          </div>

          {/* Enhanced collections */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <Crown className="w-5 h-5 text-luxury-gold animate-pulse-glow" />
              Collections
            </h4>
            <ul className="space-y-3">
              {[
                { name: "Royal Series", badge: "NEW", color: "bg-green-500" },
                { name: "Signature Range", badge: "POPULAR", color: "bg-blue-500" },
                { name: "Limited Editions", badge: "EXCLUSIVE", color: "bg-purple-500" },
                { name: "Exclusive VIP", badge: "MEMBERS ONLY", color: "bg-gold-500" },
              ].map(({ name, badge, color }) => (
                <li key={name}>
                  <a
                    href="#"
                    className="text-luxury-silver/70 hover:text-luxury-gold transition-all duration-300 group flex items-center justify-between hover:translate-x-2"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-luxury-gold rounded-full group-hover:w-3 transition-all duration-300 animate-pulse"></span>
                      {name}
                    </div>
                    <span
                      className={`text-xs ${color} text-white px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 animate-scale-in`}
                    >
                      {badge}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Enhanced contact info */}
          <div className="text-center sm:text-left">
            <h4 className="text-white font-bold text-lg mb-6">Connect</h4>
            <div className="space-y-4">
              <a
                href="mailto:luxury@essence.com"
                className="flex items-center gap-3 text-luxury-silver/70 hover:text-luxury-gold transition-all duration-300 group hover:translate-x-2"
              >
                <div className="w-10 h-10 bg-luxury-electric-purple/20 rounded-full flex items-center justify-center group-hover:bg-luxury-electric-purple/40 transition-all duration-300 animate-pulse-gentle">
                  <Mail className="w-4 h-4 text-luxury-gold group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <div className="text-sm">Email us</div>
                  <div className="text-luxury-gold">luxury@essence.com</div>
                </div>
              </a>
              <a
                href="tel:+15551234567"
                className="flex items-center gap-3 text-luxury-silver/70 hover:text-luxury-gold transition-all duration-300 group hover:translate-x-2"
              >
                <div className="w-10 h-10 bg-luxury-electric-purple/20 rounded-full flex items-center justify-center group-hover:bg-luxury-electric-purple/40 transition-all duration-300 animate-pulse-gentle">
                  <Phone className="w-4 h-4 text-luxury-gold group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <div className="text-sm">Call us</div>
                  <div className="text-luxury-gold">+1 (555) 123-LUXURY</div>
                </div>
              </a>
              <div className="flex items-center gap-3 text-luxury-silver/70 hover:text-luxury-gold transition-all duration-300 group cursor-default hover:translate-x-2">
                <div className="w-10 h-10 bg-luxury-electric-purple/20 rounded-full flex items-center justify-center group-hover:bg-luxury-electric-purple/40 transition-all duration-300 animate-pulse-gentle">
                  <MapPin className="w-4 h-4 text-luxury-gold group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <div className="text-sm">Visit us</div>
                  <div className="text-luxury-gold">Fifth Avenue, NYC</div>
                </div>
              </div>
            </div>

            {/* Enhanced business hours with scroll to top button */}
            <div className="mt-6 space-y-4">
              <div className="p-3 sm:p-4 bg-luxury-deep-purple/20 rounded-2xl border border-luxury-electric-purple/20 hover:bg-luxury-deep-purple/30 transition-all duration-300 group">
                <h5 className="text-luxury-gold font-semibold mb-2 text-sm flex items-center gap-2">
                  <Star className="w-3 h-3 animate-twinkle" />
                  Boutique Hours
                </h5>
                <div className="text-luxury-silver/60 text-sm space-y-1 group-hover:text-luxury-silver/80 transition-colors">
                  <div>Mon - Sat: 10AM - 8PM</div>
                  <div>Sunday: 12PM - 6PM</div>
                </div>
              </div>

              {/* Scroll to Top Button - Close to opening hours */}
              {showScrollToTop && (
                <div className="flex justify-center">
                  <button
                    onClick={scrollToTop}
                    className="w-10 h-10 sm:w-12 sm:h-12 bg-luxury-electric-purple/20 glass-luxury rounded-2xl flex items-center justify-center text-luxury-gold hover:bg-luxury-electric-purple/40 hover:text-white transition-all duration-300 hover:scale-110 transform"
                    aria-label="Scroll to top"
                  >
                    <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Enhanced bottom bar */}
        <div className="border-t border-luxury-deep-purple/50 py-6 sm:py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <p className="text-luxury-silver/60 text-sm">© 2024 LuxuryEssence. All rights reserved.</p>
              <div className="hidden md:block w-1 h-1 bg-luxury-gold rounded-full animate-pulse"></div>
              <p className="text-luxury-silver/60 text-sm">
                Crafted with <span className="text-luxury-gold animate-pulse">♦</span> in NYC
              </p>
              <div className="hidden md:block w-1 h-1 bg-luxury-gold rounded-full animate-pulse"></div>
              <p className="text-luxury-silver/60 text-sm flex items-center gap-1">
                <Heart className="w-3 h-3 text-red-400 animate-pulse" />
                Made with passion
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-sm">
              {["Privacy Policy", "Terms of Service", "Luxury Care", "Shipping Info"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-luxury-silver/60 hover:text-luxury-gold transition-all duration-300 relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-luxury-gold group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced floating elements */}
      <div className="absolute top-1/4 right-10 w-2 h-2 bg-luxury-gold rounded-full animate-float opacity-50"></div>
      <div className="absolute bottom-1/4 left-20 w-1 h-1 bg-luxury-electric-purple rounded-full opacity-60 animate-pulse"></div>
    </footer>
  )
}

export default FooterSection
