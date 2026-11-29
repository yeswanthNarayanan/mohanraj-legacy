'use client';

import React from 'react';
import { Shield, Truck, Award, Sparkles } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

export default function MindfulHomeFeatures() {
  const features = [
    {
      icon: <Award className="w-6 h-6 text-primary" />,
      title: 'Bespoke Luxury Craftsmanship',
      description: 'Heirloom materials and master artisan craftsmanship built for discerning aesthetics and generational longevity.',
      bg: 'bg-primary/10',
    },
    {
      icon: <WhatsAppIcon className="w-6 h-6 fill-emerald-600" />,
      title: 'Direct WhatsApp Concierge',
      description: 'Order effortlessly or request tailored product dimensions and finishes directly through our dedicated WhatsApp support.',
      bg: 'bg-emerald-500/10',
    },
    {
      icon: <Truck className="w-6 h-6 text-[#3f6182]" />,
      title: 'Secure White-Glove Delivery',
      description: 'Carefully packaged with museum-grade protective transit materials and delivered safely to your doorstep.',
      bg: 'bg-[#3f6182]/10',
    },
    {
      icon: <Shield className="w-6 h-6 text-[#7c5400]" />,
      title: 'Authenticity & Quality Guarantee',
      description: 'Every curated item undergoes meticulous hand-inspection ensuring flawless quality and luxury standards.',
      bg: 'bg-[#7c5400]/10',
    },
  ];

  return (
    <section id="mindful-living" className="py-14 bg-surface-container-low/60 border-y border-border-light">
      <div className="site-container">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-black uppercase tracking-widest text-primary">
            OUR PHILOSOPHY
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight mt-1">
            MOHANRAJ LEGACY
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant mt-2">
            A Lifestyle &amp; Luxury Collection curated for modern homes, bespoke interiors, and elevated living.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="bg-surface-container-lowest p-6 rounded-2xl border border-border-light shadow-xs hover:shadow-md transition-shadow flex flex-col items-center text-center space-y-3"
            >
              <div className={`w-14 h-14 rounded-full ${item.bg} flex items-center justify-center`}>
                {item.icon}
              </div>
              <h3 className="text-sm font-bold text-on-surface">{item.title}</h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
