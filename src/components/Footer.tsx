import React from 'react';
import { Instagram, Facebook, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Instagram,
  Facebook,
  Youtube
};

export const Footer: React.FC = () => {
  const handleNavClick = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer id="contact" className="bg-Text text-White py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <h3 className="font-['Nunito'] font-bold text-2xl mb-4">
              {siteContent.brand.name}
            </h3>
            <p className="text-White/70 leading-[1.7] mb-6">
              {siteContent.footer.tagline}
            </p>
            {/* Social Icons */}
            <div className="flex gap-4">
              {siteContent.footer.social.map((social) => {
                const IconComponent = iconMap[social.icon as keyof typeof iconMap];
                return (
                  <a
                    key={social.platform}
                    href={social.href}
                    aria-label={social.platform}
                    className="w-10 h-10 rounded-full bg-White/10 flex items-center justify-center hover:bg-Primary hover:scale-110 transition-all duration-200"
                  >
                    <IconComponent size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="font-['Nunito'] font-semibold text-lg mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {siteContent.footer.quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-White/70 hover:text-Primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-['Nunito'] font-semibold text-lg mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${siteContent.footer.contact.email}`}
                  className="flex items-center gap-2 text-White/70 hover:text-Primary transition-colors"
                >
                  <Mail size={18} />
                  {siteContent.footer.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteContent.footer.contact.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-2 text-White/70 hover:text-Primary transition-colors"
                >
                  <Phone size={18} />
                  {siteContent.footer.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2 text-White/70">
                <MapPin size={18} />
                {siteContent.footer.contact.location}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-White/10 text-center">
          <p className="text-White/60 text-sm">
            {siteContent.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};
