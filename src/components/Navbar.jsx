import React, { useState } from 'react';

export default function Navbar({ activePage, setActivePage, onOpenAuthModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Landing Page' },
    { id: 'features', label: 'Features' },
    { id: 'about', label: 'About' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav className="bg-surface/80 backdrop-blur-xl sticky top-0 w-full z-50 border-b border-white/10">
      <div className="flex justify-between items-center max-w-container-max mx-auto px-margin-mobile md:px-gutter h-16">
        
        {/* Brand Logo */}
        <button 
          onClick={() => setActivePage('home')}
          className="flex items-center gap-2 font-headline-md text-headline-md font-bold text-primary tracking-tight bg-transparent border-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            analytics
          </span>
          SEOtalos
        </button>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex items-center gap-8 list-none m-0 p-0">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setActivePage(item.id)}
                className={`font-label-sm uppercase text-xs transition-all duration-300 bg-transparent border-0 cursor-pointer ${
                  activePage === item.id 
                    ? 'text-primary font-bold border-b-2 border-primary pb-1' 
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={() => onOpenAuthModal('signin')}
            className="text-on-surface-variant hover:text-primary transition-colors font-label-sm uppercase text-xs bg-transparent border-0 cursor-pointer"
          >
            Sign in
          </button>
          
          <button 
            onClick={() => onOpenAuthModal('signup')}
            className="bg-primary text-surface-container-lowest px-5 py-2 rounded-full font-label-sm uppercase text-xs font-semibold shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)] hover:bg-white/90 transition-all border-0 cursor-pointer"
          >
            Sign up
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-primary bg-transparent border-0 cursor-pointer p-1"
        >
          <span className="material-symbols-outlined">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-surface-container-low border-b border-white/10 px-margin-mobile py-4 space-y-3">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActivePage(item.id);
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left py-2 font-label-sm uppercase text-xs ${
                activePage === item.id ? 'text-primary font-bold' : 'text-on-surface-variant'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3 border-t border-white/10 flex gap-3">
            <button 
              onClick={() => { onOpenAuthModal('signin'); setMobileMenuOpen(false); }}
              className="w-1/2 py-2 text-center text-xs font-label-sm uppercase text-on-surface-variant border border-white/10 rounded-full"
            >
              Sign in
            </button>
            <button 
              onClick={() => { onOpenAuthModal('signup'); setMobileMenuOpen(false); }}
              className="w-1/2 py-2 text-center text-xs font-label-sm uppercase bg-primary text-surface-container-lowest rounded-full font-semibold"
            >
              Sign up
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
