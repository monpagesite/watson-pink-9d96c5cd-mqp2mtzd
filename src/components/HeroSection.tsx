import React, { useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'true');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('[data-reveal-item]');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleCTAClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-28 bg-Background relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="grid md:grid-cols-[55%_45%] gap-12 items-center">
          {/* Left Column - Text Content */}
          <div>
            {/* Badge */}
            <div
              data-reveal-item
              className="opacity-0 translate-y-8 transition-all duration-700 data-[reveal=true]:opacity-100 data-[reveal=true]:translate-y-0"
            >
              <span className="bg-Secondary/20 text-Secondary px-4 py-2 rounded-full text-sm font-medium inline-block mb-6">
                {siteContent.hero.badge}
              </span>
            </div>

            {/* H1 */}
            <h1
              data-reveal-item
              className="font-['Nunito'] font-bold text-5xl md:text-7xl text-Text leading-[1.1] tracking-[-0.02em] opacity-0 translate-y-8 transition-all duration-700 delay-100 data-[reveal=true]:opacity-100 data-[reveal=true]:translate-y-0"
            >
              {siteContent.hero.title}
            </h1>

            {/* Subtitle */}
            <p
              data-reveal-item
              className="text-lg md:text-xl text-Text-muted leading-[1.7] max-w-xl mt-6 opacity-0 translate-y-8 transition-all duration-700 delay-200 data-[reveal=true]:opacity-100 data-[reveal=true]:translate-y-0"
            >
              {siteContent.hero.subtitle}
            </p>

            {/* CTA Buttons */}
            <div
              data-reveal-item
              className="flex flex-col sm:flex-row gap-4 mt-8 opacity-0 translate-y-8 transition-all duration-700 delay-300 data-[reveal=true]:opacity-100 data-[reveal=true]:translate-y-0"
            >
              <button
                onClick={() => handleCTAClick('#booking')}
                className="bg-Primary text-White rounded-full px-8 py-4 font-medium shadow-[0_4px_0_#B85A47] hover:shadow-[0_2px_0_#B85A47] hover:translate-y-[2px] transition-all duration-200"
              >
                {siteContent.hero.primaryCta}
              </button>
              <button
                onClick={() => handleCTAClick('#courses')}
                className="bg-transparent border-2 border-Primary text-Primary rounded-full px-8 py-4 font-medium hover:bg-Primary hover:text-White transition-all duration-200"
              >
                {siteContent.hero.secondaryCta}
              </button>
            </div>

            {/* Trust Indicators */}
            <div
              data-reveal-item
              className="flex flex-col sm:flex-row sm:items-center gap-4 mt-10 opacity-0 translate-y-8 transition-all duration-700 delay-400 data-[reveal=true]:opacity-100 data-[reveal=true]:translate-y-0"
            >
              {siteContent.hero.trustIndicators.map((indicator, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-Text-muted">
                  <Check size={16} className="text-Success flex-shrink-0" />
                  <span>{indicator}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Image */}
          <div
            data-reveal-item
            className="relative opacity-0 scale-95 transition-all duration-700 delay-300 data-[reveal=true]:opacity-100 data-[reveal=true]:scale-100"
          >
            {/* Decorative Blob */}
            <div className="absolute -top-5 -right-5 w-full h-full bg-Secondary opacity-20 rounded-3xl -z-10" />
            
            {/* Image Container */}
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-xl">
              <img
                src={siteContent.hero.image.url}
                alt={siteContent.hero.image.alt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
