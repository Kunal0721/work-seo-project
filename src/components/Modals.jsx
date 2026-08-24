import React, { useState } from 'react';
import { ChromeSparkle, CheckIcon, ArrowUpRight } from './Icons';

export function TrialModal({ isOpen, onClose, defaultPlan = 'Pro' }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', website: '' });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="modal-overlay">
      <div className="glass-card max-w-md w-full p-8 relative rounded-3xl bg-[#0d0f14]/95 border-white/20 shadow-2xl">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white text-xl bg-transparent border-0 cursor-pointer"
        >
          ✕
        </button>

        {!submitted ? (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <ChromeSparkle className="w-6 h-6" />
              <span className="font-heading font-bold text-lg text-white">Start 14-Day Free Trial</span>
            </div>
            <p className="text-xs text-slate-400 mb-6">Selected Plan: <span className="text-white font-semibold">{defaultPlan}</span>. No credit card required.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="Alex Morgan" 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white text-sm focus:outline-none focus:border-white/30"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Work Email</label>
                <input 
                  type="email" 
                  required
                  placeholder="alex@company.com" 
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white text-sm focus:outline-none focus:border-white/30"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Website URL</label>
                <input 
                  type="url" 
                  required
                  placeholder="https://yourwebsite.com" 
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white text-sm focus:outline-none focus:border-white/30"
                />
              </div>

              <button type="submit" className="btn-primary w-full py-3 justify-center text-sm font-semibold mt-4">
                Launch My Free Trial
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center mb-4 border border-emerald-500/40">
              <CheckIcon className="w-6 h-6 stroke-[3]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Welcome aboard, {formData.name || 'Friend'}!</h3>
            <p className="text-sm text-slate-400">Setting up your SEOtalos dashboard for <span className="text-white">{formData.website || 'your site'}</span>...</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function DemoModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="glass-card max-w-3xl w-full p-6 relative rounded-3xl bg-[#0d0f14]/95 border-white/20 shadow-2xl">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white text-xl bg-transparent border-0 cursor-pointer z-10"
        >
          ✕
        </button>

        <div className="mb-4">
          <h3 className="text-xl font-bold text-white">SEOtalos Product Demo</h3>
          <p className="text-xs text-slate-400">See how our AI integration boosts organic traffic automatically.</p>
        </div>

        {/* Video Simulation Player */}
        <div className="relative aspect-video rounded-2xl bg-black border border-white/10 overflow-hidden flex flex-col justify-between p-6">
          <div className="flex items-center justify-between z-10">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <span className="text-xs text-slate-400 bg-white/10 px-2.5 py-1 rounded-full">Interactive Demo</span>
          </div>

          <div className="text-center z-10">
            <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mx-auto mb-3 cursor-pointer hover:scale-110 transition-transform shadow-2xl">
              <div className="w-0 h-0 border-t-8 border-t-transparent border-l-14 border-l-white border-b-8 border-b-transparent ml-1" />
            </div>
            <p className="text-sm font-semibold text-white">Interactive SEO Engine Walkthrough</p>
            <p className="text-xs text-slate-400">Click to start live simulated audit scan</p>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 border-t border-white/10 pt-3 z-10">
            <span>02:14 / 04:30</span>
            <span>HD 1080p</span>
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
        </div>
      </div>
    </div>
  );
}
