import React from 'react';
import  HeroSection  from './components/HeroSection';
import  FeaturedProducts  from './components/FeaturedProducts';
import  BenefitsSection  from './components/BenefitsSection';
import  TestimonialsSection  from './components/TestimonialSection';
import  NewsletterSection  from './components/NewsletterSection';
import  FooterSection  from './components/FooterSection';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <BenefitsSection />
      <FeaturedProducts />
      <TestimonialsSection />
      <NewsletterSection />
      <FooterSection />
    </div>
  );
}

export default App;