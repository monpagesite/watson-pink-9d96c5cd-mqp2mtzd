import React, { useEffect, useRef } from 'react';
import { Palette, Sparkles, Droplet, Eye, ArrowRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Palette,
  Sparkles,
  Droplet,
  Eye
};

export const CoursesSection: React.FC = () => {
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
      id="courses"
      ref={sectionRef}
      className="py-20 md:py-28 bg-Surface"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div
            data-reveal-item
            className="opacity-0 translate-y-8 transition-all duration-700 data-[reveal=true]:opacity-100 data-[reveal=true]:translate-y-0"
          >
            <p className="text-sm uppercase tracking-wider text-Secondary font-medium mb-3">
              {siteContent.courses.overline}
            </p>
            <h2 className="font-['Nunito'] font-bold text-4xl md:text-5xl text-Text">
              {siteContent.courses.title}
            </h2>
            <p className="text-lg text-Text-muted mt-4 max-w-2xl mx-auto">
              {siteContent.courses.subtitle}
            </p>
          </div>
        </div>

        {/* Course Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteContent.courses.cards.map((card, index) => {
            const IconComponent = iconMap[card.icon as keyof typeof iconMap];
            return (
              <div
                key={card.id}
                data-reveal-item
                className="bg-White rounded-3xl p-6 shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer opacity-0 translate-y-8 data-[reveal=true]:opacity-100 data-[reveal=true]:translate-y-0"
                style={{
                  transitionDelay: `${index * 100 + 200}ms`
                }}
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-full bg-Primary/10 flex items-center justify-center mb-4">
                  <IconComponent className="text-Primary" size={28} />
                </div>

                {/* Title */}
                <h3 className="font-['Nunito'] font-semibold text-2xl text-Text mt-4">
                  {card.title}
                </h3>

                {/* Duration Badge */}
                <span className="bg-Secondary/20 text-Secondary px-3 py-1 rounded-full text-xs font-medium inline-block mt-2">
                  {card.duration}
                </span>

                {/* Description */}
                <p className="text-base text-Text-muted mt-3 leading-[1.6]">
                  {card.description}
                </p>

                {/* CTA Link */}
                <a
                  href="#booking"
                  onClick={(e) => {
                    e.preventDefault();
                    const element = document.querySelector('#booking');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="text-Primary font-medium text-sm mt-4 inline-flex items-center gap-1 hover:gap-2 transition-all group"
                >
                  Learn More
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            );
          })}
        </div>

        {/* Additional Note */}
        <div
          data-reveal-item
          className="mt-12 text-center opacity-0 translate-y-8 transition-all duration-700 delay-500 data-[reveal=true]:opacity-100 data-[reveal=true]:translate-y-0"
        >
          <div className="bg-Primary/5 border border-Border rounded-2xl p-6 max-w-3xl mx-auto">
            <p className="text-base text-Text-muted leading-[1.6]">
              {siteContent.courses.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
