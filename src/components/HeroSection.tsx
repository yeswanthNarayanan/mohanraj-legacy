'use client';

import React from 'react';
import { useProducts } from '@/context/ProductsContext';
import { useCart } from '@/context/CartContext';
import { ArrowRight, Sparkles, CheckCircle2, Shield, Star, Plus } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { getWhatsAppGeneralChatUrl } from '@/utils/whatsapp';

export default function HeroSection() {
  const { products } = useProducts();
  const { addToCart } = useCart();

  // If there are products added by user, highlight up to 3 of them
  const heroItems = products.slice(0, 3);

  return (
    <section className="pt-44 sm:pt-48 md:pt-40 lg:pt-44 pb-10 md:pb-16 bg-gradient-to-b from-[#FAF5EE] via-[#FCF9F8] to-background">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left Column: Headline, subtext, badges, CTA */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            {/* Tag / Badge */}
            <div className="inline-flex items-center gap-2 bg-[#F6EBE7] text-primary px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-sale-red animate-pulse" />
              <span>MOHANRAJ LEGACY</span>
              <span className="text-on-surface-variant font-normal hidden sm:inline">| Curated Luxury</span>
            </div>

            {/* Hero Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-on-surface tracking-tight leading-[1.12]">
              MOHANRAJ LEGACY
              <span className="block text-primary italic font-serif font-normal text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-2 sm:mt-2.5">
                A Lifestyle &amp; Luxury Collection
              </span>
            </h1>

            {/* Description with SEO Rich Context */}
            <p className="text-xs sm:text-sm md:text-base text-on-surface-variant max-w-2xl leading-relaxed">
              Exquisite artisanal jewelry &amp; accessories, bespoke home décor, handcrafted bamboo furniture, and luxury gifts curated for discerning living in Salem (Opp. Nirmal Skywin Mall) and across India. Order directly via WhatsApp at <strong>+91 63818 69083</strong> with <strong>10% OFF code LEGACY10</strong>.
            </p>

            {/* Customer Facing CTA Buttons ONLY */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                href={getWhatsAppGeneralChatUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#20ba59] text-white px-7 py-3.5 rounded-full font-bold text-xs sm:text-sm tracking-wide shadow-lg shadow-emerald-500/20 hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2.5 group w-full sm:w-auto"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current" />
                <span>ORDER VIA WHATSAPP</span>
              </a>

              <a
                href="#our-collections"
                className="border border-border-light bg-surface-container-lowest hover:bg-surface-container text-on-surface px-6 py-3.5 rounded-full font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                <span>EXPLORE COLLECTIONS</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Trust Points */}
            <div className="pt-3 sm:pt-4 flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2 text-[11px] sm:text-xs font-semibold text-on-surface-variant">
              <span className="flex items-center gap-1.5 text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                <WhatsAppIcon className="w-3.5 h-3.5 fill-emerald-600" /> Direct WhatsApp Orders
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" /> Handcrafted Quality
              </span>
              <span className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" /> Bespoke Customer Service
              </span>
            </div>
          </div>

          {/* Right Column: Hero Showcase Cards Stack or Luxury Welcome Banner */}
          <div className="lg:col-span-5 space-y-3.5">
            {heroItems.length > 0 ? (
              <>
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-bold text-on-surface-variant tracking-wider uppercase flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-star-gold" />
                    Featured In This Drop
                  </span>
                  <a href="#our-collections" className="text-xs font-semibold text-primary hover:underline">
                    View Catalog
                  </a>
                </div>

                <div className="space-y-3">
                  {heroItems.map((item) => (
                    <div
                      key={item.id}
                      className="bg-surface-container-lowest border border-border-light/80 hover:border-primary/40 rounded-2xl p-3.5 flex items-center gap-4 shadow-sm hover:shadow-md transition-all group"
                    >
                      <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-surface-container flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        {item.discountBadge && (
                          <span className="absolute top-1.5 left-1.5 bg-on-surface text-white text-[9px] font-black uppercase px-1.5 py-0.5 rounded tracking-wide">
                            {item.discountBadge}
                          </span>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1 text-[11px] font-semibold text-on-surface-variant mb-0.5">
                          <Star className="w-3 h-3 text-star-gold fill-star-gold" />
                          <span>4.9</span>
                          <span>({(item.reviewsCount && item.reviewsCount > 5) ? item.reviewsCount : 48} reviews)</span>
                        </div>

                        <h3 className="text-sm font-bold text-on-surface truncate group-hover:text-primary transition-colors">
                          {item.title}
                        </h3>

                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-sm sm:text-base font-extrabold text-on-surface">
                            ₹{item.price.toLocaleString('en-IN')}
                          </span>
                          {item.originalPrice && (
                            <span className="text-xs text-on-surface-variant line-through">
                              ₹{item.originalPrice.toLocaleString('en-IN')}
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        onClick={() => addToCart(item)}
                        className="w-9 h-9 rounded-full bg-surface-container hover:bg-primary hover:text-white text-on-surface transition-all flex items-center justify-center flex-shrink-0 shadow-xs"
                        aria-label={`Add ${item.title} to cart`}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              /* Luxury Brand Showcase Card when 0 products exist (Customer Facing Only) */
              <div className="bg-surface-container-lowest border border-border-light/90 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#F6EBE7]/50 rounded-bl-full pointer-events-none" />

                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 bg-surface-container px-3 py-1 rounded-full text-xs font-bold text-primary">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>SIGNATURE COLLECTIONS</span>
                  </div>
                  <h3 className="text-xl font-bold text-on-surface">
                    Mohanraj Legacy Collections
                  </h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Handcrafted luxury across fashion, bespoke home décor, premium furniture, and lifestyle gifts. Direct concierge orders via WhatsApp.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-left">
                  <div className="p-3 rounded-2xl bg-surface-container-low border border-border-light/60">
                    <span className="text-[10px] font-bold text-primary tracking-wider uppercase block">Collection 01</span>
                    <span className="text-xs font-bold text-on-surface block mt-0.5">Fashion &amp; Accessories</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-surface-container-low border border-border-light/60">
                    <span className="text-[10px] font-bold text-primary tracking-wider uppercase block">Collection 02</span>
                    <span className="text-xs font-bold text-on-surface block mt-0.5">Home Décor &amp; Living</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-surface-container-low border border-border-light/60">
                    <span className="text-[10px] font-bold text-primary tracking-wider uppercase block">Collection 03</span>
                    <span className="text-xs font-bold text-on-surface block mt-0.5">Premium Furniture</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-surface-container-low border border-border-light/60">
                    <span className="text-[10px] font-bold text-primary tracking-wider uppercase block">Collection 04</span>
                    <span className="text-xs font-bold text-on-surface block mt-0.5">Gifts &amp; Lifestyle</span>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={getWhatsAppGeneralChatUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-[#25D366] hover:bg-[#20ba59] text-white py-3.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-current" />
                    <span>Inquire / Order via WhatsApp</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
