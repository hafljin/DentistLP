
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import DoctorProfile from './components/DoctorProfile';
import Testimonials from './components/Testimonials';
import AccessMap from './components/AccessMap';
import CTA from './components/CTA';
import Footer from './components/Footer';
import FixedCTA from './components/FixedCTA';

const App: React.FC = () => {
  return (
    <div className="bg-gray-50 text-gray-800">
      <Header />
      <main>
        <Hero />
        <Services />
        <DoctorProfile />
        <Testimonials />
        <AccessMap />
        <CTA />
      </main>
      <Footer />
      <FixedCTA />
    </div>
  );
};

export default App;
