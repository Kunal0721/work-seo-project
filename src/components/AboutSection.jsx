import React, { useState } from 'react';

export default function AboutSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setEmail('');
    }
  };

  const teamMembers = [
    {
      name: 'Sarah Jenkins',
      role: 'Lead Data Scientist',
      avatar: '/avatar1.jpg'
    },
    {
      name: 'Marcus Chen',
      role: 'Head of Product',
      avatar: '/avatar2.jpg'
    },
    {
      name: 'Elena Rostova',
      role: 'Principal UX',
      avatar: '/avatar1.jpg'
    },
    {
      name: 'David Osei',
      role: 'Infrastructure Lead',
      avatar: '/avatar2.jpg'
    }
  ];

  return (
    <section className="py-20 relative bg-surface-container-lowest">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
        
        {/* Mission Header */}
        <div className="text-center mb-16 relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 border border-white/10 rounded-full bg-surface-container-low/50 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <span className="font-label-sm text-xs text-on-surface uppercase tracking-widest">About SEOtalos</span>
          </div>
          <h1 className="font-display-lg text-4xl sm:text-6xl md:text-7xl font-bold text-gradient mb-6 max-w-4xl mx-auto leading-tight">
            Our Mission to Demystify SEO
          </h1>
          <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto text-base sm:text-lg">
            We build high-performance analytics tools for agencies and consultants who demand precision, speed, and actionable insights.
          </p>
        </div>

        {/* Story & Mission Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-24">
          <div className="order-2 md:order-1">
            <h2 className="font-headline-lg text-3xl md:text-4xl font-semibold mb-6 text-primary">
              Precision at Scale
            </h2>
            <p className="font-body-md text-on-surface-variant mb-8 text-sm md:text-base leading-relaxed">
              Born from the frustration of bloated, slow analytics tools, SEOtalos was engineered from the ground up for speed. We believe that accessing your data shouldn't be a bottleneck to growing your business.
            </p>
            
            <ul className="space-y-6 list-none p-0">
              <li className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary text-2xl mt-0.5">speed</span>
                <div>
                  <h3 className="font-label-sm text-xs text-primary uppercase font-bold tracking-wider">Blazing Fast</h3>
                  <p className="text-on-surface-variant text-xs sm:text-sm mt-1">Real-time data processing without the spin.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary text-2xl mt-0.5">data_exploration</span>
                <div>
                  <h3 className="font-label-sm text-xs text-primary uppercase font-bold tracking-wider">Deep Insights</h3>
                  <p className="text-on-surface-variant text-xs sm:text-sm mt-1">Go beyond surface metrics to understand intent.</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="order-1 md:order-2 bg-surface-container/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 glow-effect">
            <div className="w-full h-64 sm:h-80 relative rounded-xl overflow-hidden bg-surface-container-low border border-white/10 flex items-center justify-center p-6 text-center">
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container to-transparent opacity-80" />
              <div className="relative z-10">
                <span className="material-symbols-outlined text-primary text-5xl mb-3">auto_awesome</span>
                <h4 className="font-headline-md text-xl font-bold text-primary mb-2">Architected for Speed</h4>
                <p className="font-label-sm text-xs text-on-surface-variant max-w-sm">Sub-second query response times powered by high-throughput distributed graph indexing.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="font-headline-lg text-3xl md:text-4xl font-bold mb-3 text-primary">The Architects</h2>
            <p className="font-body-md text-on-surface-variant text-sm md:text-base max-w-2xl mx-auto">
              A specialized team of data scientists, engineers, and SEO veterans.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="bg-surface-container-low border border-white/5 rounded-xl p-5 group hover:border-white/20 transition-all duration-300">
                <div className="aspect-square bg-surface-container rounded-lg mb-4 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500 border border-white/10">
                  <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-label-sm text-xs text-primary uppercase font-bold tracking-wider">{member.name}</h3>
                <p className="text-on-surface-variant text-xs mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter CTA Box */}
        <div className="bg-surface-container-high border border-white/10 rounded-3xl p-8 sm:p-14 text-center relative overflow-hidden glow-effect">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary opacity-5 rounded-full blur-[80px] pointer-events-none" />
          <h2 className="font-headline-md text-2xl sm:text-4xl font-bold text-primary mb-4 relative z-10">
            Stay Ahead of the Algorithm
          </h2>
          <p className="font-body-md text-on-surface-variant text-sm sm:text-base mb-8 max-w-xl mx-auto relative z-10">
            Join 10,000+ professionals receiving our weekly deep-dives into search engine volatility and advanced analytics tactics.
          </p>

          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 justify-center max-w-lg mx-auto relative z-10">
            <input 
              type="email" 
              required
              placeholder="Enter your work email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-surface text-on-surface border border-white/10 rounded-full px-5 py-3 font-label-sm text-xs focus:outline-none focus:border-white/30 placeholder-on-surface-variant w-full sm:w-auto flex-grow"
            />
            <button 
              type="submit"
              className="bg-primary text-surface-container-lowest font-label-sm text-xs uppercase font-bold px-6 py-3 rounded-full hover:bg-white/90 transition-colors whitespace-nowrap border-0 cursor-pointer"
            >
              {subscribed ? '✓ Subscribed' : 'Subscribe Now'}
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
