import React, { useState } from 'react';
import { StarRating, ChevronLeft, ChevronRight } from './Icons';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      quote: "SEOtalos has completely transformed our organic acquisition. Our rankings jumped to top 3 within 60 days!",
      author: "Sarah Jenkins",
      role: "Head of Growth",
      company: "Apex Tech",
      avatar: "/avatar1.jpg"
    },
    {
      quote: "The Google Search Console sync and automated keyword recommendations saved our marketing team over 20 hours per week.",
      author: "Marcus Vance",
      role: "SEO Director",
      company: "Nova Digital",
      avatar: "/avatar2.jpg"
    },
    {
      quote: "Cleanest, most intuitive SEO analytics app on the market. The ROI was evident within our first month of switching.",
      author: "Elena Rostova",
      role: "VP of E-Commerce",
      company: "Luminary",
      avatar: "/avatar1.jpg"
    }
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 relative bg-radial-spotlight">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="section-badge mb-4">
              <span>✦</span> Testimonials
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-2">
              What People Say <br />
              About Us
            </h2>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-3">
            <button 
              onClick={handlePrev}
              className="p-3 rounded-full bg-white/[0.05] border border-white/10 hover:border-white/30 text-white transition-all cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={handleNext}
              className="p-3 rounded-full bg-white/[0.05] border border-white/10 hover:border-white/30 text-white transition-all cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Testimonials Carousel Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <div 
              key={idx}
              className={`glass-card p-8 flex flex-col justify-between transition-all duration-500 ${
                idx === currentIndex ? 'border-white/30 bg-white/[0.08]' : 'opacity-80 hover:opacity-100'
              }`}
            >
              <div>
                <StarRating count={5} className="w-4 h-4 text-amber-400 mb-6" />
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed mb-8 font-normal italic">
                  "{item.quote}"
                </p>
              </div>

              <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                <img 
                  src={item.avatar} 
                  alt={item.author}
                  className="w-12 h-12 rounded-full object-cover border border-white/20" 
                />
                <div>
                  <div className="font-bold text-white text-sm">{item.author}</div>
                  <div className="text-xs text-slate-400">{item.role}, {item.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
