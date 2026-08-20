import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsCounter from './components/StatsCounter';
import AboutSection from './components/AboutSection';
import Services from './components/Services';
import DoctorTeam from './components/DoctorTeam';
import Testimonials from './components/Testimonials';
import AppointmentSection from './components/AppointmentSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="yashasvi-app">
      <Navbar />
      <main>
        <Hero />
        <StatsCounter />
        <AboutSection />
        <Services />
        <DoctorTeam />
        <Testimonials />
        <AppointmentSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
