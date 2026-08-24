import React, { useState } from 'react';
import { GoogleLogo, CheckIcon } from './Icons';

export default function Features() {
  const [googleConnected, setGoogleConnected] = useState(false);

  return (
    <section id="features" className="py-24 relative bg-radial-section bg-grid-overlay">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="pill-badge mb-4">
            <span className="text-xs">✦</span> Features
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            SEO Tool That <br />
            Delivers Real Results
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Our proven methods help you climb search rankings faster than ever, <br className="hidden sm:inline" />
            with no technical skills required.
          </p>
        </div>

        {/* Bento Grid layout matching download.png */}
        <div className="space-y-6">
          
          {/* TOP ROW: 6-Pills Metric Card (Left) & Curve Line Chart Card (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Card: 6 Pill Widgets Grid */}
            <div className="lg:col-span-6 glass-card-dark p-6 sm:p-8 flex flex-col justify-between">
              <div className="grid grid-cols-3 gap-3">
                
                {/* Pill 1 */}
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/20 transition-all">
                  <div className="text-[11px] text-slate-400 mb-1">Keywords</div>
                  <div className="text-xs font-bold text-white flex items-center gap-1">
                    ★ 95 <span className="text-[10px] text-emerald-400">↗</span>
                  </div>
                </div>

                {/* Pill 2 */}
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/20 transition-all">
                  <div className="text-[11px] text-slate-400 mb-1">Customer visits</div>
                  <div className="text-xs font-bold text-slate-200">
                    ★★★★★★ 95
                  </div>
                </div>

                {/* Pill 3 */}
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/20 transition-all">
                  <div className="text-[11px] text-slate-400 mb-1">Page Rank</div>
                  <div className="text-xs font-bold text-slate-200">
                    ★★★★★★
                  </div>
                </div>

                {/* Pill 4 */}
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/20 transition-all">
                  <div className="text-[11px] text-slate-400 mb-1">Page impressions</div>
                  <div className="text-xs font-bold text-slate-200">
                    ★★★★★★ 95
                  </div>
                </div>

                {/* Pill 5 */}
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/20 transition-all">
                  <div className="text-[11px] text-slate-400 mb-1">Page impressions</div>
                  <div className="text-xs font-bold text-slate-200">
                    ★★★★★★
                  </div>
                </div>

                {/* Pill 6 */}
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/20 transition-all flex items-center justify-center">
                  <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white text-xs font-bold">
                    ★
                  </div>
                </div>

              </div>
            </div>

            {/* Right Card: Dark Curve Line Chart Card matching download.png */}
            <div className="lg:col-span-6 glass-card-dark p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between min-h-[220px]">
              
              {/* Floating Top Badges matching mock */}
              <div className="flex items-center justify-between z-10">
                <span className="px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-[11px] text-slate-300 font-semibold">
                  -8%
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-[11px] text-emerald-400 font-semibold">
                  +12%
                </span>
              </div>

              {/* Center Tooltip Card overlay on graph */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 bg-black/80 backdrop-blur-xl border border-white/20 px-5 py-3 rounded-2xl shadow-2xl text-center">
                <div className="text-lg font-extrabold text-white">12.5k views</div>
                <div className="text-xs font-medium text-slate-400">3.2k clicks</div>
              </div>

              {/* Smooth Graph Curve SVG */}
              <div className="relative h-28 w-full mt-4">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 400 100">
                  <defs>
                    <linearGradient id="glowLineGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#94a3b8" />
                      <stop offset="50%" stopColor="#ffffff" />
                      <stop offset="100%" stopColor="#cbd5e1" />
                    </linearGradient>
                  </defs>
                  <path 
                    d="M 10 70 Q 100 20, 200 60 T 390 30" 
                    fill="none" 
                    stroke="url(#glowLineGrad)" 
                    strokeWidth="3" 
                    strokeLinecap="round" 
                  />
                  <circle cx="200" cy="60" r="4" fill="#ffffff" />
                </svg>
              </div>

            </div>

          </div>

          {/* BOTTOM ROW: Google Search Console (Left) & Tilted Cards Stack (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Card: Google Search Console matching download.png */}
            <div className="lg:col-span-5 glass-card-dark p-8 text-center flex flex-col items-center justify-center relative overflow-hidden group min-h-[260px]">
              
              {/* Subtle background vertical stripes */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

              {/* Connect with pill */}
              <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-medium text-slate-200 mb-4">
                Connect with
              </div>

              <div className="flex items-center justify-center gap-3 mb-2">
                <GoogleLogo className="w-8 h-8" />
                <span className="text-3xl font-extrabold text-white tracking-tight">Google</span>
              </div>

              <p className="text-xs text-slate-400 font-medium tracking-wide">Search Console</p>

              {/* Cursor Pointer Graphic */}
              <div className="absolute bottom-8 right-12 pointer-events-none group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                <svg className="w-7 h-7 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.9)]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 3l7 18 3-7 7-3L3 3z" />
                </svg>
              </div>

            </div>

            {/* Right Card: Tilted Floating Stack Cards matching download.png */}
            <div className="lg:col-span-7 glass-card-dark p-8 relative overflow-hidden flex flex-col justify-center min-h-[260px]">
              
              {/* Diagonal Light Streak */}
              <div className="absolute -top-20 -left-20 w-64 h-64 bg-white/[0.03] rounded-full blur-3xl pointer-events-none" />

              <div className="space-y-3 relative z-10 max-w-lg mx-auto w-full">
                
                {/* Tilted Card 1 */}
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.08] border border-white/20 shadow-xl transform -rotate-1 hover:rotate-0 transition-transform">
                  <span className="text-xs font-bold text-white px-2">Focus Key</span>
                  <span className="text-xs font-semibold text-slate-300 bg-white/10 px-3 py-1 rounded-lg">12.2k views</span>
                </div>

                {/* Tilted Card 2 */}
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.08] border border-white/20 shadow-xl transform translate-x-3 hover:translate-x-0 transition-transform">
                  <span className="text-xs font-bold text-white px-2">Best Page</span>
                  <span className="text-xs font-semibold text-slate-300 bg-white/10 px-3 py-1 rounded-lg">6.3k views</span>
                </div>

                {/* Tilted Card 3 */}
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.08] border border-white/20 shadow-xl transform rotate-1 translate-x-6 hover:translate-x-0 transition-transform">
                  <span className="text-xs font-bold text-white px-2">Fitness Culture</span>
                  <span className="text-xs font-semibold text-slate-300 bg-white/10 px-3 py-1 rounded-lg">8.5k views</span>
                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
