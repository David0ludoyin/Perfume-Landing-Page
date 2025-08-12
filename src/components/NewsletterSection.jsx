"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Send, Crown, Sparkles, CheckCircle, Star, Zap, Gift } from "lucide-react"

export const NewsletterSection = () => {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [memberCount, setMemberCount] = useState(1000)
  const [currentBenefit, setCurrentBenefit] = useState(0)

  const benefits = [
    { icon: Crown, text: "VIP Early Access", color: "text-luxury-gold" },
    { icon: Gift, text: "Exclusive Gifts", color: "text-luxury-rose-gold" },
    { icon: Zap, text: "Limited Editions", color: "text-luxury-electric-purple" },
    { icon: Star, text: "Member Rewards", color: "text-luxury-champagne" },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBenefit((prev) => (prev + 1) % benefits.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [benefits.length])

  useEffect(() => {
    const interval = setInterval(() => {
      setMemberCount((prev) => prev + Math.floor(Math.random() * 3) + 1)
    }, 8000)
    return () => clearInterval(interval)
  }, [])

  const handleSubmit = useCallback(() => {
    if (!email) return
    console.log("Newsletter signup:", email)
    setIsSubmitted(true)
    setTimeout(() => {
      setIsSubmitted(false)
      setEmail("")
    }, 3000)
  }, [email])

  const CurrentBenefitIcon = benefits[currentBenefit].icon

  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-gradient-to-br from-luxury-pearl via-white to-luxury-silver/20 relative overflow-hidden">
      {/* Enhanced background with subtle animations */}
      <div className="absolute inset-0">
        <div className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-r from-luxury-electric-purple/10 to-luxury-royal-purple/10 rounded-3xl animate-float" />
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-gradient-to-r from-luxury-gold/10 to-luxury-champagne/10 rounded-full animate-pulse-slow" />
        <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-gradient-to-r from-luxury-rose-gold/10 to-luxury-gold/10 rounded-2xl animate-bounce-gentle" />

        {/* Floating particles with staggered animation */}
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 bg-luxury-gold/30 rounded-full animate-float-particle`}
            style={{
              left: `${15 + i * 20}%`,
              top: `${25 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${4 + i * 0.5}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Enhanced left content */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="flex items-center gap-3 text-luxury-royal-purple mb-6">
                <div className="relative">
                  <Crown className="w-6 h-6 animate-pulse-glow" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-luxury-gold rounded-full animate-ping" />
                </div>
                <span className="text-sm font-medium tracking-wider uppercase bg-gradient-to-r from-luxury-royal-purple to-luxury-electric-purple bg-clip-text text-transparent animate-shimmer">
                  Exclusive Access
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-luxury-deep-purple mb-6 leading-tight">
                Join the{" "}
                <span className="luxury-text-gradient relative animate-text-glow">
                  Elite
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-luxury-gold rounded-full opacity-80 animate-bounce" />
                </span>
              </h2>

              <p className="text-lg sm:text-xl text-luxury-navy/70 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Be the first to experience our newest luxury fragrances, get exclusive offers, and receive insider
                access to limited edition collections.
              </p>

              {/* Enhanced benefits showcase */}
              <div className="mb-8">
                <div className="flex items-center gap-3 p-4 bg-white/60 rounded-2xl backdrop-blur-sm border border-luxury-silver/30 transition-all duration-500 hover:bg-white/80 hover:shadow-luxury group">
                  <div className="relative">
                    <CurrentBenefitIcon
                      className={`w-6 h-6 ${benefits[currentBenefit].color} transition-all duration-500 group-hover:scale-110`}
                    />
                    <div className="absolute inset-0 bg-current opacity-20 rounded-full animate-ping" />
                  </div>
                  <span className="text-luxury-deep-purple font-medium flex-1">{benefits[currentBenefit].text}</span>
                  <div className="flex gap-1 ml-auto">
                    {benefits.map((_, index) => (
                      <div
                        key={index}
                        className={`w-2 h-2 rounded-full transition-all duration-500 ${
                          index === currentBenefit ? "bg-luxury-gold scale-125" : "bg-luxury-silver/50"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4 max-w-md mx-auto lg:mx-0">
                <div className="relative">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-white/80 backdrop-blur-sm border-2 border-luxury-silver hover:border-luxury-gold focus:border-luxury-electric-purple text-luxury-deep-purple placeholder:text-luxury-navy/50 rounded-2xl px-6 py-4 text-lg transition-all duration-300 focus:shadow-luxury"
                    disabled={isSubmitted}
                  />
                  {email && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 animate-scale-in">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    </div>
                  )}
                </div>
                <Button
                  onClick={handleSubmit}
                  disabled={isSubmitted || !email}
                  className={`px-8 py-4 font-semibold rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-luxury ${
                    isSubmitted
                      ? "bg-green-500 hover:bg-green-600 text-white animate-success-pulse"
                      : "bg-gradient-to-r from-luxury-electric-purple to-luxury-royal-purple hover:from-luxury-royal-purple hover:to-luxury-deep-purple text-white shadow-lg hover:shadow-xl"
                  } group`}
                >
                  {isSubmitted ? (
                    <CheckCircle className="w-5 h-5 animate-bounce" />
                  ) : (
                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  )}
                </Button>
              </div>

              {isSubmitted && (
                <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-2xl animate-slide-up-bounce">
                  <div className="flex items-center gap-2 text-green-700">
                    <CheckCircle className="w-5 h-5 animate-bounce" />
                    <span className="font-medium">Welcome to the elite! Check your email for confirmation.</span>
                  </div>
                </div>
              )}

              <p className="text-luxury-navy/50 text-sm mt-4">
                Exclusive luxury updates only. No spam, unsubscribe anytime.
              </p>
            </div>

            {/* Enhanced right side */}
            <div className="lg:col-span-5 mt-8 lg:mt-0">
              <div className="relative">
                <div className="bg-gradient-to-br from-luxury-deep-purple via-luxury-royal-purple to-luxury-electric-purple rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-center backdrop-blur-sm border border-luxury-gold/20 shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 hover:rotate-1 group">
                  <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-luxury-gold mb-4 relative animate-count-up">
                    {memberCount.toLocaleString()}+
                    <div className="absolute -top-2 -right-2 flex gap-1">
                      <div className="w-2 h-2 bg-luxury-champagne rounded-full animate-pulse" />
                      <div
                        className="w-2 h-2 bg-luxury-gold rounded-full animate-pulse"
                        style={{ animationDelay: "0.2s" }}
                      />
                      <div
                        className="w-2 h-2 bg-luxury-rose-gold rounded-full animate-pulse"
                        style={{ animationDelay: "0.4s" }}
                      />
                    </div>
                  </div>
                  <p className="text-luxury-champagne text-lg mb-4 group-hover:text-white transition-colors">
                    Exclusive members worldwide
                  </p>

                  {/* Enhanced testimonial preview */}
                  <div className="bg-white/10 rounded-2xl p-4 mb-4 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 group-hover:scale-105">
                    <div className="flex justify-center mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 text-luxury-gold fill-current animate-twinkle"
                          style={{ animationDelay: `${i * 0.1}s` }}
                        />
                      ))}
                    </div>
                    <p className="text-luxury-pearl text-sm italic">"Absolutely love the exclusive access!"</p>
                  </div>

                  <div className="flex justify-center">
                    <div className="relative">
                      <Sparkles className="w-8 h-8 text-luxury-champagne animate-spin-slow" />
                      <div className="absolute inset-0 bg-luxury-champagne/20 rounded-full animate-ping" />
                    </div>
                  </div>
                </div>

                {/* Enhanced floating badges */}
                <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-luxury-gold to-luxury-champagne rounded-2xl p-4 shadow-xl animate-float hover:scale-110 transition-transform cursor-pointer">
                  <Crown className="w-8 h-8 text-luxury-deep-purple" />
                </div>

                <div className="absolute -top-4 -left-4 bg-gradient-to-r from-luxury-rose-gold to-luxury-gold rounded-full p-3 shadow-xl animate-bounce-gentle hover:scale-110 transition-transform cursor-pointer">
                  <Gift className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NewsletterSection
