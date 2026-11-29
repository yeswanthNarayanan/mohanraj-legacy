'use client';

import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { getWhatsAppGeneralChatUrl } from '@/utils/whatsapp';

export default function PromoSplitBanners() {
  return (
    <section className="py-8 bg-background">
      <div className="site-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* Banner 1: Premium Furniture & Home Décor */}
          <div className="relative overflow-hidden rounded-3xl bg-[#F4EFEB] border border-border-light p-8 sm:p-12 flex flex-col justify-between group hover:shadow-xl transition-all min-h-[300px]">
            <div className="space-y-3 z-10 max-w-md">
              <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-[#3f6182] bg-white/80 px-2.5 py-1 rounded-full shadow-xs">
                <Sparkles className="w-3 h-3" /> HOME DÉCOR &amp; LIVING
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-on-surface leading-tight">
                Handcrafted Luxury &amp; Bespoke Living.
              </h3>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                Heirloom European craftsmanship, sculpted woodwork, and natural architectural accents creating serene elegance.
              </p>
            </div>

            <div className="pt-6 z-10">
              <a
                href={getWhatsAppGeneralChatUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#3f6182] hover:bg-[#254969] text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-full transition-all shadow-md group-hover:shadow-lg"
              >
                <WhatsAppIcon className="w-4 h-4 fill-white" />
                <span>Inquire on WhatsApp</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Banner 2: Fashion & Accessories */}
          <div className="relative overflow-hidden rounded-3xl bg-[#F6ECE8] border border-border-light p-8 sm:p-12 flex flex-col justify-between group hover:shadow-xl transition-all min-h-[300px]">
            <div className="space-y-3 z-10 max-w-md">
              <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-primary bg-white/80 px-2.5 py-1 rounded-full shadow-xs">
                <Sparkles className="w-3 h-3" /> FASHION &amp; ACCESSORIES
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-on-surface leading-tight">
                Timeless Aesthetics &amp; Distinguished Gifts.
              </h3>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                Artisanal luxury accessories, refined accents, and personalized gift sets tailored for life&apos;s celebrated milestones.
              </p>
            </div>

            <div className="pt-6 z-10">
              <a
                href={getWhatsAppGeneralChatUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary hover:bg-[#8F271B] text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-full transition-all shadow-md group-hover:shadow-lg"
              >
                <WhatsAppIcon className="w-4 h-4 fill-white" />
                <span>Order via WhatsApp</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
