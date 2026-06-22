import React, { useEffect, useRef } from 'react';
import { Award, Users, TrendingUp, Check } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Award,
  Users,
  TrendingUp
};

export const WhyUsSection: React.FC = () => {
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

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="py-20 md:py-28 bg-Background"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div
            data-reveal-item
            className="opacity-0 translate-y-8 transition-all duration-700 data-[reveal=true]:opacity-100 data-[reveal=true]:translate-y-0"
          >
            <p className="text-sm uppercase tracking-wider text-Secondary font-medium mb-3">
              {siteContent.whyUs.overline}
            </p>
            <h2 className="font-['Nunito'] font-bold text-4xl md:text-5xl text-Text">
              {siteContent.whyUs.title}
            </h2>
          </div>
        </div>

        {/* Two-Column Layout */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left Column - Bio */}
          <div
            data-reveal-item
            className="opacity-0 translate-y-8 transition-all duration-700 delay-100 data-[reveal=true]:opacity-100 data-[reveal=true]:translate-y-0"
          >
            {/* Instructor Image */}
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-xl mb-6">
              <img
                src={siteContent.whyUs.bio.image.url}
                alt={siteContent.whyUs.bio.image.alt}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Name */}
            <h3 className="font-['Nunito'] font-semibold text-2xl md:text-3xl text-Text mb-4">
              {siteContent.whyUs.bio.name}
            </h3>

            {/* Credentials */}
            <div className="space-y-2 mb-6">
              {siteContent.whyUs.bio.credentials.map((credential, index) => (
                <div key={index} className="flex items-start gap-2">
                  <Check size={20} className="text-Success flex-shrink-0 mt-0.5" />
                  <span className="text-base text-Text-muted">{credential}</span>
                </div>
              ))}
            </div>

            {/* Description */}
            <p className="text-base text-Text-muted leading-[1.7]">
              {siteContent.whyUs.bio.description}
            </p>
          </div>

          {/* Right Column - Trust Signals */}
          <div className="space-y-8">
            {siteContent.whyUs.trustSignals.map((signal, index) => {
              const IconComponent = iconMap[signal.icon as keyof typeof iconMap];
              return (
                <div
                  key={index}
                  data-reveal-item
                  className="bg-White rounded-3xl p-6 md:p-8 shadow-lg opacity-0 translate-y-8 transition-all duration-700 data-[reveal=true]:opacity-100 data-[reveal=true]:translate-y-0"
                  style={{
                    transitionDelay: `${index * 100 + 200}ms`
                  }}
                >
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-full bg-Primary/10 flex items-center justify-center mb-4">
                    <IconComponent className="text-Primary" size={28} />
                  </div>

                  {/* Label */}
                  <h4 className="font-['Nunito'] font-semibold text-xl text-Text mb-2">
                    {signal.label}
                  </h4>

                  {/* Description */}
                  <p className="text-base text-Text-muted">
                    {signal.description}
                  </p>
                </div>
              );
            })}

            {/* CTA Card */}
            <div
              data-reveal-item
              className="bg-Primary/5 border-2 border-Primary/20 rounded-3xl p-6 md:p-8 opacity-0 translate-y-8 transition-all duration-700 delay-500 data-[reveal=true]:opacity-100 data-[reveal=true]:translate-y-0"
            >
              <p className="text-lg text-Text font-medium mb-4">
                Ready to begin your beauty career journey?
              </p>
              <a
                href="#booking"
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.querySelector('#booking');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="bg-Primary text-White rounded-full px-6 py-3 font-medium shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 inline-block"
              >
                Book Your Spot
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
