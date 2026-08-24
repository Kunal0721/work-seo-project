import React, { useState } from 'react';
import { ChevronDown } from './Icons';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0); // Index 0 expanded by default matching download.png

  const faqs = [
    {
      question: "What 11+ read additional services?",
      answer: "We provide technical audits, automated rank tracking, Google Search Console deep sync, backlink monitoring, AI content optimization, competitor rank tracking, and custom PDF export reports."
    },
    {
      question: "Can I cancel anytime?",
      answer: "Yes, you can cancel or switch your subscription at any time directly from your billing dashboard with zero penalty fees."
    },
    {
      question: "Do you give any guarantees?",
      answer: "We offer a 14-day money-back guarantee for all paid plans. If you are not satisfied with your SEO performance gains, request a full refund."
    },
    {
      question: "How do I contact you?",
      answer: "You can reach out to our dedicated support team 24/7 via in-app live chat or email support@seotalos.com."
    }
  ];

  const toggleAccordion = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 relative bg-grid-overlay">
      <div className="max-w-4xl mx-auto px-6 sm:px-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="pill-badge mb-4">
            <span className="text-xs">✦</span> FAQs
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Your Questions <br />
            Answered
          </h2>
        </div>

        {/* Accordion List matching download.png */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div 
                key={idx}
                className={`rounded-2xl transition-all duration-300 ${
                  isOpen 
                    ? 'card-white p-6 shadow-2xl' 
                    : 'glass-card-dark p-6 hover:border-white/20'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full text-left flex items-center justify-between gap-4 cursor-pointer bg-transparent border-0"
                >
                  <span className={`font-bold text-base sm:text-lg ${isOpen ? 'text-black' : 'text-white'}`}>
                    {faq.question}
                  </span>
                  
                  <div className={`p-1.5 rounded-full flex items-center justify-center transition-transform ${
                    isOpen ? 'bg-black text-white rotate-180' : 'bg-white/10 text-white'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="mt-4 pt-4 border-t border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
