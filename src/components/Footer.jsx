import React from 'react';
import { ChromeSparkle, ArrowUpRight } from './Icons';

export default function Footer({ onOpenTrialModal }) {
  return (
    <footer className="relative pt-20 pb-12 overflow-hidden bg-grid-overlay border-t border-white/10">
      
      {/* Bottom Pre-Footer CTA Box matching download.png */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 mb-24">
        <div className="glass-card-dark p-10 sm:p-16 rounded-3xl relative overflow-hidden text-center bg-gradient-to-b from-white/[0.08] to-white/[0.02] border-white/20">
          
          {/* Top Right Floating Sparkles */}
          <div className="absolute top-6 right-8 pointer-events-none">
            <ChromeSparkle className="w-16 h-16 opacity-80 animate-float-gentle" />
          </div>

          <h2 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight-hero mb-4 max-w-2xl mx-auto leading-tight">
            Boost your <br /> website’s SEO
          </h2>
          <p className="text-slate-400 text-base sm:text-lg mb-8 max-w-xl mx-auto font-normal">
            Best analytics app for agencies, consultants, affiliates, e-commerce, saas
          </p>

          <button 
            onClick={() => onOpenTrialModal('Footer CTA')}
            className="btn-white-pill text-sm font-semibold px-8 py-3.5 shadow-2xl"
          >
            Start a Free Trial
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 grid grid-cols-1 md:grid-cols-5 gap-10 mb-16">
        
        {/* Brand Column */}
        <div className="md:col-span-2">
          <a href="#" className="flex items-center gap-2 mb-4 text-decoration-none">
            <ChromeSparkle className="w-5 h-5 text-white" />
            <span className="font-heading font-extrabold text-xl text-white tracking-tight">SEOtalos.com</span>
          </a>
          <p className="text-xs text-slate-400 max-w-xs leading-relaxed mb-4">
            Best analytics app for agencies, consultants, affiliates, e-commerce, saas.
          </p>
          <div className="text-xs text-slate-500">
            © {new Date().getFullYear()} SEOtalos Inc.
          </div>
        </div>

        {/* Legal Column */}
        <div>
          <div className="font-semibold text-white text-xs uppercase tracking-wider mb-4">Legal</div>
          <ul className="space-y-2.5 text-xs text-slate-400 list-none p-0">
            <li><a href="#" className="hover:text-white transition-colors text-decoration-none">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors text-decoration-none">Terms of Service</a></li>
            <li><a href="#" className="hover:text-white transition-colors text-decoration-none">Security</a></li>
          </ul>
        </div>

        {/* Menu Column */}
        <div>
          <div className="font-semibold text-white text-xs uppercase tracking-wider mb-4">Menu</div>
          <ul className="space-y-2.5 text-xs text-slate-400 list-none p-0">
            <li><a href="#features" className="hover:text-white transition-colors text-decoration-none">Features</a></li>
            <li><a href="#achievements" className="hover:text-white transition-colors text-decoration-none">Achievements</a></li>
            <li><a href="#pricing" className="hover:text-white transition-colors text-decoration-none">Pricing</a></li>
            <li><a href="#faq" className="hover:text-white transition-colors text-decoration-none">FAQ</a></li>
          </ul>
        </div>

        {/* Social Media Column */}
        <div>
          <div className="font-semibold text-white text-xs uppercase tracking-wider mb-4">Social Media</div>
          <ul className="space-y-2.5 text-xs text-slate-400 list-none p-0">
            <li><a href="#" className="hover:text-white transition-colors text-decoration-none">Twitter / X</a></li>
            <li><a href="#" className="hover:text-white transition-colors text-decoration-none">LinkedIn</a></li>
            <li><a href="#" className="hover:text-white transition-colors text-decoration-none">GitHub</a></li>
          </ul>
        </div>

      </div>

      {/* Giant Bottom Outline Typography matching download.png */}
      <div className="max-w-7xl mx-auto px-6 text-center select-none overflow-hidden pt-8 border-t border-white/[0.05]">
        <div className="text-[14vw] leading-none font-extrabold tracking-tighter uppercase font-heading text-transparent [webkit-text-stroke:1.5px_rgba(255,255,255,0.3)] block opacity-70 pointer-events-none">
          SEOtalos
        </div>
      </div>

    </footer>
  );
}
