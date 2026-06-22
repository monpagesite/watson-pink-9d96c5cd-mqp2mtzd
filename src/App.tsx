import React from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CoursesSection } from './components/CoursesSection';
import { WhyUsSection } from './components/WhyUsSection';
import { GallerySection } from './components/GallerySection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-Background">
      <Header />
      <main>
        <HeroSection />
        <CoursesSection />
        <WhyUsSection />
        <GallerySection />
        <BookingSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
