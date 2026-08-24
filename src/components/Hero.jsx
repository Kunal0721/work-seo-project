import React from 'react';

export default function Hero({ onOpenTrialModal, onOpenDemoModal }) {
  return (
    <section className="relative pt-24 md:pt-32 pb-section-gap overflow-hidden bg-grid">
      {/* Light Leak Radial Glow Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] radial-glow pointer-events-none -z-10"></div>
      
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter relative z-10 text-center">
        
        {/* Pill Tag */}
        <div className="inline-flex items-center gap-2 glass-panel rounded-full px-4 py-1.5 mb-8 border border-white/10 hover:border-white/20 transition-all cursor-pointer">
          <span className="bg-white/10 text-primary text-[10px] font-label-sm uppercase px-2.5 py-0.5 rounded-full tracking-wider">
            New
          </span>
          <span className="font-label-sm text-xs text-on-surface-variant">
            Latest AI integration just arrived!
          </span>
        </div>

        {/* Hero Headline */}
        <h1 className="font-headline-lg-mobile md:font-headline-lg text-primary max-w-4xl mx-auto mb-6 tracking-tight">
          Boost your<br />website's SEO
        </h1>

        {/* Subtitle */}
        <p className="font-body-lg text-on-surface-variant max-w-xl mx-auto mb-10 text-base md:text-lg">
          Best analytics app for agencies, consultants, affiliates, e-commerce, saas.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={onOpenTrialModal}
            className="w-full sm:w-auto bg-primary text-surface-container-lowest px-8 py-3.5 rounded-full font-label-sm text-xs uppercase font-semibold shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] hover:bg-white/90 transition-all flex items-center justify-center gap-2 group cursor-pointer border-0"
          >
            Start a Free Trial
            <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </button>

          <button 
            onClick={onOpenDemoModal}
            className="w-full sm:w-auto glass-panel text-primary px-8 py-3.5 rounded-full font-label-sm text-xs uppercase hover:bg-white/10 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            Watch Demo
            <span className="material-symbols-outlined text-sm text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
              play_circle
            </span>
          </button>
        </div>

        {/* Sparkle Graphic Asset */}
        <div className="absolute right-4 top-10 md:right-20 md:top-16 opacity-70 md:opacity-100 pointer-events-none">
          <img 
            src="/chrome_sparkles.jpg" 
            alt="3D Sparkle" 
            className="w-44 h-44 md:w-64 md:h-64 object-contain filter drop-shadow-[0_0_25px_rgba(255,255,255,0.3)] animate-pulse" 
          />
        </div>

      </div>

      {/* Social Proof Logos Ribbon */}
      <div className="mt-20 border-t border-b border-white/5 bg-surface-dim py-8">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-60 hover:opacity-100 transition-opacity">
          <span className="font-headline-md text-base md:text-xl font-bold flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined">search</span> Google
          </span>
          <span className="font-headline-md text-base md:text-xl font-bold flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined">web</span> Framer
          </span>
          <span className="font-headline-md text-base md:text-xl font-bold flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined">laptop_mac</span> Apple
          </span>
          <span className="font-headline-md text-base md:text-xl font-bold flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined">brush</span> Adobe
          </span>
          <span className="font-headline-md text-base md:text-xl font-bold flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined">work</span> LinkedIn
          </span>
          <span className="font-headline-md text-base md:text-xl font-bold flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined">window</span> Microsoft
          </span>
        </div>
      </div>
    </section>
  );
}
