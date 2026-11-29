'use client';

import React, { useState } from 'react';
import WhatsAppIcon from './WhatsAppIcon';
import { getWhatsAppGeneralChatUrl, WHATSAPP_DISPLAY_PHONE, STORE_LOCATION, STORE_PROMO_CODE } from '@/utils/whatsapp';
import { X, MapPin, Clock, ShieldCheck, Truck, Sparkles, Phone, HelpCircle } from 'lucide-react';

interface InfoModalContent {
  title: string;
  badge: string;
  body: React.ReactNode;
}

export default function Footer() {
  const [modalContent, setModalContent] = useState<InfoModalContent | null>(null);

  const openInfoModal = (type: string) => {
    switch (type) {
      case 'story':
        setModalContent({
          badge: 'ABOUT MOHANRAJ LEGACY',
          title: 'Our Studio Story & Heritage',
          body: (
            <div className="space-y-4 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              <p>
                Founded in Salem, Tamil Nadu, <strong>Mohanraj Legacy</strong> was established to redefine bespoke living. We curate heirloom-grade artisanal accessories, hand-prepared bamboo furniture, sculptural home décor, and distinctive lifestyle gifts.
              </p>
              <p>
                Our collections celebrate the intersection of generational master craftsmanship and modern functional design. Every piece is hand-selected and inspected before reaching your doorstep.
              </p>
              <div className="p-3.5 rounded-xl bg-surface-container-low border border-border-light space-y-1">
                <span className="font-bold text-on-surface text-xs block">Experience Mohanraj Legacy:</span>
                <p className="text-[11px]">
                  Visit our flagship destination opposite Nirmal Skywin Mall, Salem 636007, or connect directly with our personal concierge on WhatsApp at <strong>{WHATSAPP_DISPLAY_PHONE}</strong>.
                </p>
              </div>
            </div>
          ),
        });
        break;

      case 'showroom':
        setModalContent({
          badge: 'VISIT OUR FLAGSHIP STORE',
          title: 'Salem Flagship Showroom',
          body: (
            <div className="space-y-4 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              <div className="p-4 rounded-2xl bg-primary/8 border border-primary/20 space-y-2">
                <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider">
                  <MapPin className="w-4 h-4" />
                  <span>Prime Salem Location</span>
                </div>
                <h4 className="font-extrabold text-on-surface text-sm sm:text-base">
                  Opposite Nirmal Skywin Mall, Salem - 636007
                </h4>
                <p className="text-xs text-on-surface-variant">
                  Tamil Nadu, India • Landmark: Directly opposite to Nirmal Skywin Mall entrance.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-surface-container-low border border-border-light space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-on-surface">
                    <Clock className="w-3.5 h-3.5 text-primary" />
                    <span>Store Timings</span>
                  </div>
                  <p className="text-[11px]">Monday to Sunday: 10:00 AM – 9:30 PM</p>
                </div>

                <div className="p-3 rounded-xl bg-surface-container-low border border-border-light space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-on-surface">
                    <Phone className="w-3.5 h-3.5 text-emerald-600" />
                    <span>WhatsApp Concierge</span>
                  </div>
                  <p className="text-[11px] font-bold text-emerald-700">{WHATSAPP_DISPLAY_PHONE}</p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs">
                🎉 <strong>Special 10% Discount:</strong> Mention code <strong>{STORE_PROMO_CODE}</strong> during your visit or via WhatsApp order to receive 10% off your total purchase!
              </div>

              <div className="pt-2">
                <a
                  href={getWhatsAppGeneralChatUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] hover:bg-[#20ba59] text-white py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-current" />
                  <span>Get Directions / Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          ),
        });
        break;

      case 'sustainability':
        setModalContent({
          badge: 'ECO-RESPONSIBILITY',
          title: 'Sustainability & Ethical Crafting',
          body: (
            <div className="space-y-3.5 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              <p>
                At Mohanraj Legacy, luxury and environmental stewardship go hand-in-hand. We are committed to sustainable sourcing across all product lines:
              </p>
              <ul className="space-y-2 list-disc pl-4 text-xs">
                <li><strong>Renewable Bamboo Furniture:</strong> Handcrafted from rapidly renewable bamboo stands, reducing deforestation.</li>
                <li><strong>Ethical Minerals &amp; Gems:</strong> Crystals and semi-precious beads are sourced through fair-trade artisan collectives.</li>
                <li><strong>Plastic-Free Transit:</strong> Orders are secured with biodegradable corrugated materials and reusable cotton dust bags.</li>
              </ul>
            </div>
          ),
        });
        break;

      case 'faq':
        setModalContent({
          badge: 'CUSTOMER ASSISTANCE',
          title: 'Help Center & Frequently Asked Questions',
          body: (
            <div className="space-y-3.5 text-xs text-on-surface-variant leading-relaxed">
              <div className="space-y-1 p-3 rounded-xl bg-surface-container-low border border-border-light">
                <span className="font-bold text-on-surface block">How do I order via WhatsApp?</span>
                <p>Click any &ldquo;Order on WhatsApp&rdquo; button or send your item selection to <strong>{WHATSAPP_DISPLAY_PHONE}</strong>. Our concierge confirms item details, applies your 10% discount ({STORE_PROMO_CODE}), and coordinates delivery.</p>
              </div>

              <div className="space-y-1 p-3 rounded-xl bg-surface-container-low border border-border-light">
                <span className="font-bold text-on-surface block">How do I claim my 10% discount?</span>
                <p>Use code <strong>{STORE_PROMO_CODE}</strong> in your WhatsApp message or cart checkout. 10% will be instantly deducted from your order value.</p>
              </div>

              <div className="space-y-1 p-3 rounded-xl bg-surface-container-low border border-border-light">
                <span className="font-bold text-on-surface block">Where can I visit your store in person?</span>
                <p>Our showroom is located <strong>Opposite Nirmal Skywin Mall, Salem - 636007, Tamil Nadu</strong>. We welcome visitors 7 days a week from 10:00 AM to 9:30 PM.</p>
              </div>

              <div className="space-y-1 p-3 rounded-xl bg-surface-container-low border border-border-light">
                <span className="font-bold text-on-surface block">What payment modes do you accept?</span>
                <p>We accept all standard Indian payment options: UPI (GPay, PhonePe, Paytm), Net Banking, NEFT/IMPS, and card payments.</p>
              </div>
            </div>
          ),
        });
        break;

      case 'returns':
        setModalContent({
          badge: 'ASSURANCE & CARE',
          title: 'Returns & Exchange Policy',
          body: (
            <div className="space-y-3 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              <p>
                Every Mohanraj Legacy creation is inspected meticulously. If your order arrives with any defect or variation:
              </p>
              <div className="p-3.5 rounded-xl bg-surface-container-low border border-border-light space-y-1.5 text-xs">
                <span className="font-bold text-on-surface block">7-Day Hassle-Free Replacement:</span>
                <p>
                  Reach out to us on WhatsApp at <strong>{WHATSAPP_DISPLAY_PHONE}</strong> within 7 days of delivery with your order photo, and we will arrange a prompt replacement or resolution.
                </p>
              </div>
            </div>
          ),
        });
        break;

      case 'contact':
        setModalContent({
          badge: 'GET IN TOUCH',
          title: 'Contact Concierge & Showroom',
          body: (
            <div className="space-y-3.5 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              <p>Our customer concierge team is at your service 7 days a week.</p>
              <div className="p-4 rounded-2xl bg-surface-container-low border border-border-light space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-on-surface block">Showroom Address:</span>
                    <span>Opp. to Nirmal Skywin Mall, Salem - 636007, Tamil Nadu, India</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-on-surface block">WhatsApp &amp; Phone:</span>
                    <span>{WHATSAPP_DISPLAY_PHONE}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-on-surface block">Operating Hours:</span>
                    <span>10:00 AM – 9:30 PM (Mon – Sun)</span>
                  </div>
                </div>
              </div>

              <div className="pt-1">
                <a
                  href={getWhatsAppGeneralChatUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] hover:bg-[#20ba59] text-white py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-current" />
                  <span>Chat with Concierge Now</span>
                </a>
              </div>
            </div>
          ),
        });
        break;

      default:
        setModalContent(null);
    }
  };

  return (
    <footer className="w-full bg-[#F4F1EB] border-t border-border-light pt-12 pb-8 text-on-surface">
      <div className="site-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 pb-10 border-b border-border-light">
          {/* Brand Col */}
          <div className="sm:col-span-2 space-y-3">
            <span className="text-2xl font-extrabold tracking-tight text-on-surface flex items-center">
              MOHANRAJ <span className="text-primary font-serif italic mx-1.5 font-light">LEGACY</span>
            </span>
            <p className="text-xs text-on-surface-variant max-w-md leading-relaxed">
              A bespoke Lifestyle &amp; Luxury Collection curated for modern living, timeless aesthetics, and discerning homes. Direct WhatsApp customer concierge and nationwide delivery.
            </p>
            <div className="pt-2 flex flex-col gap-1.5 text-xs font-medium text-on-surface-variant">
              <span className="flex items-center gap-1.5 text-on-surface font-semibold">
                <MapPin className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                <span>Showroom: Opp. to Nirmal Skywin Mall, Salem - 636007, Tamil Nadu</span>
              </span>
              <a
                href={getWhatsAppGeneralChatUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-800 font-bold transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 fill-[#25D366]" />
                <span>WhatsApp Orders: {WHATSAPP_DISPLAY_PHONE}</span>
              </a>
              <span className="text-[11px] text-primary font-bold">
                🏷️ Special 10% OFF with code: {STORE_PROMO_CODE}
              </span>
            </div>
          </div>

          {/* Col 1: Shop */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-black uppercase tracking-wider text-on-surface">Our Collections</h4>
            <ul className="space-y-1.5 text-xs text-on-surface-variant">
              <li>
                <a href="#category-fashion" className="hover:text-primary transition-colors">
                  Fashion &amp; Accessories
                </a>
              </li>
              <li>
                <a href="#category-decor" className="hover:text-primary transition-colors">
                  Home Décor &amp; Living
                </a>
              </li>
              <li>
                <a href="#category-furniture" className="hover:text-primary transition-colors">
                  Premium Furniture
                </a>
              </li>
              <li>
                <a href="#category-gifts" className="hover:text-primary transition-colors">
                  Gifts &amp; Lifestyle
                </a>
              </li>
            </ul>
          </div>

          {/* Col 2: About (Interactive links with rich Salem & store content) */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-black uppercase tracking-wider text-on-surface">About Us</h4>
            <ul className="space-y-1.5 text-xs text-on-surface-variant">
              <li>
                <button
                  type="button"
                  onClick={() => openInfoModal('story')}
                  className="hover:text-primary transition-colors text-left"
                >
                  Our Studio Story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openInfoModal('showroom')}
                  className="hover:text-primary transition-colors text-left font-semibold text-primary"
                >
                  Salem Showroom (Opp. Skywin)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openInfoModal('sustainability')}
                  className="hover:text-primary transition-colors text-left"
                >
                  Sustainability Report
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openInfoModal('story')}
                  className="hover:text-primary transition-colors text-left"
                >
                  Artisan Collaborations
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Customer Care & Policies */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-black uppercase tracking-wider text-on-surface">Customer Care</h4>
            <ul className="space-y-1.5 text-xs text-on-surface-variant">
              <li>
                <button
                  type="button"
                  onClick={() => openInfoModal('faq')}
                  className="hover:text-primary transition-colors text-left"
                >
                  Help Center &amp; FAQ
                </button>
              </li>
              <li>
                <a
                  href={getWhatsAppGeneralChatUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors block"
                >
                  Order Tracking
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openInfoModal('returns')}
                  className="hover:text-primary transition-colors text-left"
                >
                  Returns &amp; Exchanges
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openInfoModal('contact')}
                  className="hover:text-primary transition-colors text-left font-semibold"
                >
                  Contact Support
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Sub-footer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-on-surface-variant">
          <p>© 2026 Mohanraj Legacy. Opp. to Nirmal Skywin Mall, Salem - 636007. All rights reserved.</p>

          <div className="flex items-center gap-3 text-xs">
            <button type="button" onClick={() => openInfoModal('returns')} className="hover:text-primary transition-colors">
              Exchange Policy
            </button>
            <span>•</span>
            <button type="button" onClick={() => openInfoModal('faq')} className="hover:text-primary transition-colors">
              Concierge Terms
            </button>
            <span>•</span>
            <button type="button" onClick={() => openInfoModal('showroom')} className="hover:text-primary transition-colors">
              Salem Boutique
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Info Modal */}
      {modalContent && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg bg-surface-container-lowest border border-border-light rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-border-light">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                  {modalContent.badge}
                </span>
                <h3 className="text-xl font-extrabold text-on-surface tracking-tight mt-1.5">
                  {modalContent.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalContent(null)}
                className="p-1.5 text-on-surface-variant hover:text-on-surface rounded-full hover:bg-surface-container transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="pt-1">{modalContent.body}</div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setModalContent(null)}
                className="px-5 py-2 rounded-full bg-surface-container hover:bg-surface-container-high text-xs font-bold text-on-surface transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
