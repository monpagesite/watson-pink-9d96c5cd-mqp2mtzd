export const siteContent = {
  brand: {
    name: "Watson Pink",
    tagline: "Start Your Beauty Career with Confidence",
    description: "Learn professional makeup, skincare, and beauty therapy in small, supportive classes with a qualified instructor."
  },
  
  header: {
    nav: [
      { label: "Courses", href: "#courses" },
      { label: "Why Us", href: "#why-us" },
      { label: "Gallery", href: "#gallery" },
      { label: "Contact", href: "#contact" }
    ],
    cta: "Book Your Spot"
  },
  
  hero: {
    badge: "✨ Hands-On Learning",
    title: "Start Your Beauty Career with Watson Pink",
    subtitle: "Learn professional makeup, skincare, and beauty therapy in small, supportive classes with a qualified instructor. Real hands-on practice, not just theory — you'll leave ready to work.",
    primaryCta: "Book Your Spot",
    secondaryCta: "View Courses ↓",
    trustIndicators: [
      "Small class sizes",
      "Industry-qualified instructor",
      "Flexible start dates"
    ],
    image: {
      url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1600&q=80",
      alt: "Instructor teaching makeup application to students in a bright, welcoming studio"
    }
  },
  
  courses: {
    overline: "What You'll Learn",
    title: "Our Courses",
    subtitle: "Choose the course that fits your goals — all taught in small groups with hands-on practice.",
    cards: [
      {
        id: "foundation-makeup",
        icon: "Palette",
        title: "Foundation Makeup Course",
        duration: "4 weeks",
        description: "Master everyday glam, contouring, and colour matching. Perfect for beginners wanting to build a solid makeup foundation."
      },
      {
        id: "bridal-special",
        icon: "Sparkles",
        title: "Bridal & Special Occasion",
        duration: "3 weeks",
        description: "Learn long-lasting techniques for weddings and events. Create flawless looks that photograph beautifully and last all day."
      },
      {
        id: "skincare-facial",
        icon: "Droplet",
        title: "Skincare & Facial Treatments",
        duration: "6 weeks",
        description: "Deep dive into cleansing, extractions, masks, and client consultations. Build confidence in skincare services."
      },
      {
        id: "lash-brow",
        icon: "Eye",
        title: "Lash & Brow Styling",
        duration: "2 weeks",
        description: "Perfect brow shaping, tinting, and lash lamination. High-demand skills for any beauty business."
      }
    ],
    note: "Looking for something more tailored? We offer one-on-one mentoring sessions customized to your specific goals."
  },
  
  whyUs: {
    overline: "Why Choose Watson Pink",
    title: "Learn From an Expert Who Cares",
    bio: {
      name: "Sarah Watson",
      credentials: [
        "15+ years in the beauty industry",
        "Certified beauty therapy trainer",
        "Worked with leading salons and brands",
        "Passionate about mentoring new talent"
      ],
      description: "I started Watson Pink because I saw too many beauty courses that were all theory and no practice. My students get real hands-on experience from day one, learning the techniques that actually work in salons and with real clients.",
      image: {
        url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
        alt: "Sarah Watson, founder and lead instructor at Watson Pink"
      }
    },
    trustSignals: [
      {
        icon: "Award",
        label: "15+ Years Experience",
        description: "Industry expertise you can trust"
      },
      {
        icon: "Users",
        label: "Small Class Sizes",
        description: "Maximum 6 students per course"
      },
      {
        icon: "TrendingUp",
        label: "95% Success Rate",
        description: "Our graduates land their dream roles"
      }
    ]
  },
  
  gallery: {
    overline: "Student Success",
    title: "Real Results, Real Transformations",
    subtitle: "See the work our students create during their training.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80",
        alt: "Bridal makeup application by student",
        testimonial: {
          quote: "I gained the confidence to start my own bridal makeup business!",
          author: "Emma L."
        }
      },
      {
        url: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=80",
        alt: "Contouring and highlighting work",
        testimonial: {
          quote: "The hands-on practice made all the difference.",
          author: "Jessica M."
        }
      },
      {
        url: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80",
        alt: "Professional makeup station setup",
        testimonial: {
          quote: "Best investment in my career. Sarah is an amazing teacher.",
          author: "Mia K."
        }
      },
      {
        url: "https://images.unsplash.com/photo-1583001308143-4135ee09e072?auto=format&fit=crop&w=800&q=80",
        alt: "Eye makeup artistry",
        testimonial: {
          quote: "Learned techniques I use with every client now.",
          author: "Sophie R."
        }
      },
      {
        url: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80",
        alt: "Skincare facial treatment in progress",
        testimonial: {
          quote: "The skincare course exceeded all my expectations.",
          author: "Amy T."
        }
      },
      {
        url: "https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=800&q=80",
        alt: "Perfect brow shaping results",
        testimonial: {
          quote: "My brow clients always come back — thank you Watson Pink!",
          author: "Chloe D."
        }
      }
    ]
  },
  
  booking: {
    overline: "Ready to Start?",
    title: "Book Your Course Today",
    subtitle: "Spaces are limited to ensure quality one-on-one attention. Secure your spot now.",
    form: {
      fields: [
        {
          id: "name",
          label: "Your Name",
          type: "text",
          placeholder: "Enter your full name",
          required: true
        },
        {
          id: "email",
          label: "Email Address",
          type: "email",
          placeholder: "your.email@example.com",
          required: true
        },
        {
          id: "phone",
          label: "Phone Number",
          type: "tel",
          placeholder: "Your contact number",
          required: true
        },
        {
          id: "course",
          label: "Course Interest",
          type: "select",
          options: [
            "Select a course",
            "Foundation Makeup Course",
            "Bridal & Special Occasion",
            "Skincare & Facial Treatments",
            "Lash & Brow Styling",
            "One-on-One Mentoring"
          ],
          required: true
        },
        {
          id: "message",
          label: "Additional Questions",
          type: "textarea",
          placeholder: "Tell us about your goals or any questions you have...",
          required: false
        }
      ],
      submitButton: "Send My Enquiry",
      disclaimer: "We'll get back to you within 24 hours to discuss your course options and answer any questions."
    }
  },
  
  footer: {
    tagline: "Your journey to a confident beauty career starts here.",
    quickLinks: [
      { label: "Courses", href: "#courses" },
      { label: "Why Watson Pink", href: "#why-us" },
      { label: "Gallery", href: "#gallery" },
      { label: "Contact", href: "#contact" },
      { label: "Book Now", href: "#booking" }
    ],
    contact: {
      email: "hello@watsonpink.com",
      phone: "+61 400 000 000",
      location: "Melbourne, Victoria"
    },
    social: [
      { platform: "Instagram", icon: "Instagram", href: "#" },
      { platform: "Facebook", icon: "Facebook", href: "#" },
      { platform: "Youtube", icon: "Youtube", href: "#" }
    ],
    copyright: "© 2024 Watson Pink. All rights reserved."
  }
} as const;

export type SiteContent = typeof siteContent;
