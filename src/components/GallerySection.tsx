import React, { useEffect, useRef, useState } from 'react';
import { siteContent } from '../lib/siteContent';

export const GallerySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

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
      id="gallery"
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
              {siteContent.gallery.overline}
            </p>
            <h2 className="font-['Nunito'] font-bold text-4xl md:text-5xl text-Text">
              {siteContent.gallery.title}
            </h2>
            <p className="text-lg text-Text-muted mt-4 max-w-2xl mx-auto">
              {siteContent.gallery.subtitle}
            </p>
          </div>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteContent.gallery.images.map((image, index) => (
            <div
              key={index}
              data-reveal-item
              className="relative group overflow-hidden rounded-3xl shadow-lg cursor-pointer opacity-0 translate-y-8 transition-all duration-700 data-[reveal=true]:opacity-100 data-[reveal=true]:translate-y-0"
              style={{
                transitionDelay: `${index * 100 + 200}ms`
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Image */}
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Testimonial Overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-t from-Text/90 via-Text/50 to-transparent flex flex-col justify-end p-6 transition-opacity duration-300 ${
                  hoveredIndex === index ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <p className="text-White text-lg font-medium mb-2 italic">
                  "{image.testimonial.quote}"
                </p>
                <p className="text-White/80 text-sm">
                  — {image.testimonial.author}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Below Gallery */}
        <div
          data-reveal-item
          className="mt-12 text-center opacity-0 translate-y-8 transition-all duration-700 delay-700 data-[reveal=true]:opacity-100 data-[reveal=true]:translate-y-0"
        >
          <p className="text-lg text-Text-muted mb-4">
            Want to create work like this? Join our next course.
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
            className="bg-Primary text-White rounded-full px-8 py-4 font-medium shadow-[0_4px_0_#B85A47] hover:shadow-[0_2px_0_#B85A47] hover:translate-y-[2px] transition-all duration-200 inline-block"
          >
            Book Your Spot
          </a>
        </div>
      </div>
    </section>
  );
};
