import { useState } from 'react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import DestinationsGallery from './components/DestinationsGallery';
import Chatbot from './components/Chatbot';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import { Destination } from './types';

function App() {
  const [currentSection, setCurrentSection] = useState('home');
  const [preselectedDestination, setPreselectedDestination] = useState<Destination | null>(null);

  const handleNavigate = (section: string) => {
    setCurrentSection(section);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookDestination = (destination: Destination) => {
    setPreselectedDestination(destination);
    handleNavigate('booking');
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Navigation onNavigate={handleNavigate} currentSection={currentSection} />

      <div id="home">
        <HeroSection onExplore={() => handleNavigate('destinations')} />
        <AboutSection />
      </div>

      <div id="destinations">
        <DestinationsGallery onBookDestination={handleBookDestination} />
      </div>

      <div id="chatbot">
        <Chatbot />
      </div>

      <div id="booking">
        <BookingForm preselectedDestination={preselectedDestination} />
      </div>

      <Footer />
    </div>
  );
}

export default App;
