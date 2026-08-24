import React from 'react';
import { CheckIcon, ArrowUpRight } from './Icons';

export default function Pricing({ onOpenTrialModal }) {
  return (
    <section id="pricing" className="py-24 relative bg-radial-section bg-grid-overlay">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="pill-badge mb-4">
            <span className="text-xs">✦</span> Pricing
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Flexible Pricing for <br />
            Every Business
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Whether you're just starting or looking to scale, we have a plan tailored to your needs.
          </p>
        </div>

        {/* 3 Pricing Cards Grid matching download.png */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          
          {/* Card 1: Basic ($0) - Dark Glass Card */}
          <div className="glass-card-dark p-8 rounded-3xl flex flex-col justify-between relative">
            <div>
              <div className="text-xs font-medium text-slate-400 mb-1">● Basic</div>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-5xl font-extrabold text-white font-heading">$0</span>
                <span className="text-xs text-slate-400">/ mo</span>
              </div>

              <div className="space-y-3 border-t border-white/10 pt-6 mb-8">
                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <CheckIcon className="w-3.5 h-3.5 text-white" />
                  <span>5 Keyword Tracking</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <CheckIcon className="w-3.5 h-3.5 text-white" />
                  <span>Weekly Technical Audits</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <CheckIcon className="w-3.5 h-3.5 text-white" />
                  <span>Standard Support</span>
                </div>
              </div>
            </div>

            <button 
              onClick={() => onOpenTrialModal('Basic')}
              className="btn-dark-pill w-full py-3 justify-center text-xs font-semibold"
            >
              Start a free Trial
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Card 2: Pro ($19) - PURE WHITE FEATURED CARD matching download.png */}
          <div className="card-white p-8 rounded-3xl flex flex-col justify-between relative shadow-2xl">
            <div>
              <div className="text-xs font-medium text-slate-600 mb-1">● Pro</div>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-5xl font-extrabold text-black font-heading">$19</span>
                <span className="text-xs text-slate-500">/ mo</span>
              </div>

              <div className="space-y-3 border-t border-slate-200 pt-6 mb-8">
                <div className="flex items-center gap-2.5 text-xs text-slate-800 font-medium">
                  <div className="w-4 h-4 rounded-full bg-black text-white flex items-center justify-center text-[10px]">✓</div>
                  <span>Unlimited Key Phrases</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-800 font-medium">
                  <div className="w-4 h-4 rounded-full bg-black text-white flex items-center justify-center text-[10px]">✓</div>
                  <span>Google Console Sync</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-800 font-medium">
                  <div className="w-4 h-4 rounded-full bg-black text-white flex items-center justify-center text-[10px]">✓</div>
                  <span>AI Copilot Engine</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-800 font-medium">
                  <div className="w-4 h-4 rounded-full bg-black text-white flex items-center justify-center text-[10px]">✓</div>
                  <span>Daily Auto Audits</span>
                </div>
              </div>
            </div>

            <button 
              onClick={() => onOpenTrialModal('Pro')}
              className="w-full py-3 px-6 rounded-full bg-black text-white font-semibold text-xs transition-all hover:bg-slate-900 flex items-center justify-center gap-2 cursor-pointer shadow-xl border-0"
            >
              Start a free Trial
              <ArrowUpRight className="w-3.5 h-3.5 text-white" />
            </button>
          </div>

          {/* Card 3: Premium ($39) - Dark Glass Card */}
          <div className="glass-card-dark p-8 rounded-3xl flex flex-col justify-between relative">
            <div>
              <div className="text-xs font-medium text-slate-400 mb-1">● Premium</div>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-5xl font-extrabold text-white font-heading">$39</span>
                <span className="text-xs text-slate-400">/ mo</span>
              </div>

              <div className="space-y-3 border-t border-white/10 pt-6 mb-8">
                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <CheckIcon className="w-3.5 h-3.5 text-white" />
                  <span>Everything in Pro</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <CheckIcon className="w-3.5 h-3.5 text-white" />
                  <span>Dedicated SEO Specialist</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <CheckIcon className="w-3.5 h-3.5 text-white" />
                  <span>24/7 Priority SLA</span>
                </div>
              </div>
            </div>

            <button 
              onClick={() => onOpenTrialModal('Premium')}
              className="btn-dark-pill w-full py-3 justify-center text-xs font-semibold"
            >
              Start a free Trial
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
