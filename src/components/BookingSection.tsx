import React, { useEffect, useRef, useState } from 'react';
import { Send } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const BookingSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    message: ''
  });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission would be handled here
    console.log('Form submitted:', formData);
    alert('Thank you for your enquiry! We\'ll get back to you within 24 hours.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      course: '',
      message: ''
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  return (
    <section
      id="booking"
      ref={sectionRef}
      className="py-20 md:py-28 bg-Background"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div
            data-reveal-item
            className="opacity-0 translate-y-8 transition-all duration-700 data-[reveal=true]:opacity-100 data-[reveal=true]:translate-y-0"
          >
            <p className="text-sm uppercase tracking-wider text-Secondary font-medium mb-3">
              {siteContent.booking.overline}
            </p>
            <h2 className="font-['Nunito'] font-bold text-4xl md:text-5xl text-Text">
              {siteContent.booking.title}
            </h2>
            <p className="text-lg text-Text-muted mt-4 max-w-2xl mx-auto">
              {siteContent.booking.subtitle}
            </p>
          </div>
        </div>

        {/* Booking Form */}
        <div
          data-reveal-item
          className="bg-Surface rounded-3xl p-8 md:p-10 shadow-xl opacity-0 translate-y-8 transition-all duration-700 delay-200 data-[reveal=true]:opacity-100 data-[reveal=true]:translate-y-0"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {siteContent.booking.form.fields.map((field) => {
              if (field.type === 'select') {
                return (
                  <div key={field.id}>
                    <label
                      htmlFor={field.id}
                      className="block text-sm font-medium text-Text mb-2"
                    >
                      {field.label}
                      {field.required && <span className="text-Primary ml-1">*</span>}
                    </label>
                    <select
                      id={field.id}
                      value={formData[field.id as keyof typeof formData]}
                      onChange={handleChange}
                      required={field.required}
                      className="w-full px-4 py-3 rounded-xl border-2 border-Border bg-White text-Text focus:border-Primary focus:outline-none transition-colors"
                    >
                      {field.options?.map((option) => (
                        <option key={option} value={option === 'Select a course' ? '' : option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              }

              if (field.type === 'textarea') {
                return (
                  <div key={field.id}>
                    <label
                      htmlFor={field.id}
                      className="block text-sm font-medium text-Text mb-2"
                    >
                      {field.label}
                      {field.required && <span className="text-Primary ml-1">*</span>}
                    </label>
                    <textarea
                      id={field.id}
                      value={formData[field.id as keyof typeof formData]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      required={field.required}
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border-2 border-Border bg-White text-Text focus:border-Primary focus:outline-none transition-colors resize-none"
                    />
                  </div>
                );
              }

              return (
                <div key={field.id}>
                  <label
                    htmlFor={field.id}
                    className="block text-sm font-medium text-Text mb-2"
                  >
                    {field.label}
                    {field.required && <span className="text-Primary ml-1">*</span>}
                  </label>
                  <input
                    type={field.type}
                    id={field.id}
                    value={formData[field.id as keyof typeof formData]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    required={field.required}
                    className="w-full px-4 py-3 rounded-xl border-2 border-Border bg-White text-Text focus:border-Primary focus:outline-none transition-colors"
                  />
                </div>
              );
            })}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-Primary text-White rounded-full px-8 py-4 font-medium shadow-[0_4px_0_#B85A47] hover:shadow-[0_2px_0_#B85A47] hover:translate-y-[2px] transition-all duration-200 flex items-center justify-center gap-2"
            >
              {siteContent.booking.form.submitButton}
              <Send size={20} />
            </button>

            {/* Disclaimer */}
            <p className="text-sm text-Text-muted text-center mt-4">
              {siteContent.booking.form.disclaimer}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};
