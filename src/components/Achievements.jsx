import React from 'react';

export default function Achievements() {
  return (
    <section id="achievements" className="py-28 relative overflow-hidden bg-grid-overlay">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-white/[0.04] blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading & Subtitle matching download.png */}
          <div className="lg:col-span-6 text-left">
            <div className="pill-badge mb-4">
              <span className="text-xs">✦</span> Our Achievements
            </div>
            <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
              Proven SEO Results <br />
              You Can Trust
            </h2>
            <p className="text-slate-400 text-base sm:text-lg max-w-lg leading-relaxed">
              From startups to industry leaders, we've helped businesses achieve remarkable results in record time.
            </p>
          </div>

          {/* Right Column: Diagonally Slanted Floating Cards Stack matching download.png */}
          <div className="lg:col-span-6 relative flex flex-col items-end space-y-4 pt-6 lg:pt-0">
            
            {/* Card 1: 200% Organic Traffic (Top Right) */}
            <div className="glass-card-dark p-6 sm:p-8 rounded-3xl w-72 sm:w-80 shadow-2xl border-white/20 transform rotate-[-10deg] translate-x-4 hover:rotate-0 hover:translate-x-0 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Organic Traffic</span>
                <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs text-white">↗</span>
              </div>
              <div className="text-4xl sm:text-5xl font-extrabold text-white font-heading tracking-tight mb-1">
                200%
              </div>
              <div className="text-xs text-slate-400 font-medium">Organic Traffic</div>
            </div>

            {/* Card 2: 50K+ Keywords Ranked (Middle) */}
            <div className="glass-card-dark p-6 sm:p-8 rounded-3xl w-72 sm:w-80 shadow-2xl border-white/20 transform rotate-[-10deg] -translate-x-6 sm:-translate-x-12 hover:rotate-0 hover:translate-x-0 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Search Reach</span>
                <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs text-white">★</span>
              </div>
              <div className="text-4xl sm:text-5xl font-extrabold text-white font-heading tracking-tight mb-1">
                50K+
              </div>
              <div className="text-xs text-slate-400 font-medium">Keywords Ranked</div>
            </div>

            {/* Card 3: ~20 Growth (Bottom Left) */}
            <div className="glass-card-dark p-6 sm:p-8 rounded-3xl w-72 sm:w-80 shadow-2xl border-white/20 transform rotate-[-10deg] -translate-x-16 sm:-translate-x-24 hover:rotate-0 hover:translate-x-0 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">ROI Boost</span>
                <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs text-white">⚡</span>
              </div>
              <div className="text-4xl sm:text-5xl font-extrabold text-white font-heading tracking-tight mb-1">
                ~20x
              </div>
              <div className="text-xs text-slate-400 font-medium">ROI Expansion</div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
