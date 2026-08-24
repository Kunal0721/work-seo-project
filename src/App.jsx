import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Achievements from './components/Achievements';
import AboutSection from './components/AboutSection';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import { TrialModal, DemoModal } from './components/Modals';
import './App.css';

export default function App() {
  const [activePage, setActivePage] = useState('home'); // 'home' | 'features' | 'about' | 'pricing' | 'contact'
  const [isTrialOpen, setIsTrialOpen] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('Pro');

  const handleOpenTrial = (planName = 'Pro') => {
    setSelectedPlan(planName);
    setIsTrialOpen(true);
  };

  const handleOpenDemo = () => {
    setIsDemoOpen(true);
  };

  const handleOpenAuth = (type) => {
    setSelectedPlan(type === 'signup' ? 'Pro' : 'Account Login');
    setIsTrialOpen(true);
  };

  return (
    <div className="min-h-screen bg-surface-container-lowest text-on-surface selection:bg-primary selection:text-surface-container-lowest font-body-md">
      {/* Sticky Navbar */}
      <Navbar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        onOpenAuthModal={handleOpenAuth} 
      />

      {/* Dynamic View Rendering based on stitch_web_design_project navigation */}
      <main>
        {activePage === 'home' && (
          <>
            <Hero 
              onOpenTrialModal={() => handleOpenTrial('Hero Free Trial')} 
              onOpenDemoModal={handleOpenDemo} 
            />
            <Features />
            <Achievements />
            <Pricing onOpenTrialModal={handleOpenTrial} />
            <Testimonials />
            <FAQ />
          </>
        )}

        {activePage === 'features' && (
          <div className="pt-8">
            <Features />
            <Achievements />
            <Testimonials />
            <FAQ />
          </div>
        )}

        {activePage === 'about' && (
          <AboutSection />
        )}

        {activePage === 'pricing' && (
          <div className="pt-8">
            <Pricing onOpenTrialModal={handleOpenTrial} />
            <FAQ />
          </div>
        )}

        {activePage === 'contact' && (
          <div className="pt-8">
            <FAQ />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer onOpenTrialModal={() => handleOpenTrial('Footer Free Trial')} />

      {/* Interactive Modals */}
      <TrialModal 
        isOpen={isTrialOpen} 
        onClose={() => setIsTrialOpen(false)} 
        defaultPlan={selectedPlan} 
      />

      <DemoModal 
        isOpen={isDemoOpen} 
        onClose={() => setIsDemoOpen(false)} 
      />
    </div>
  );
}
