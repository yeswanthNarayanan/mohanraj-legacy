'use client';

import React, { useState } from 'react';
import { RotateCcw, Truck, Headphones, Send, Check } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { getWhatsAppGeneralChatUrl, WHATSAPP_DISPLAY_PHONE } from '@/utils/whatsapp';

export default function TrustAndNewsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      alert('Please enter a valid email address.');
      return;
    }
    setSubscribed(true);
  };

  return (
    <section className="bg-surface-container-low border-t border-border-light">
      {/* 1. Value Badges Row */}
      <div className="site-container py-8 border-b border-border-light">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div className="flex items-center gap-4 justify-center md:justify-start">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-on-surface">30-Day Money Back</h4>
              <p className="text-xs text-on-surface-variant">Hassle-free 30-day guarantee on all items</p>
            </div>
          </div>

          <div className="flex items-center gap-4 justify-center md:justify-start">
            <div className="w-12 h-12 rounded-full bg-[#3f6182]/10 flex items-center justify-center text-[#3f6182] flex-shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-on-surface">Carbon Neutral Shipping</h4>
              <p className="text-xs text-on-surface-variant">Carefully packed &amp; delivered to your door</p>
            </div>
          </div>

          <a
            href={getWhatsAppGeneralChatUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 justify-center md:justify-start group"
          >
            <div className="w-12 h-12 rounded-full bg-[#25D366]/15 flex items-center justify-center text-[#25D366] flex-shrink-0 group-hover:scale-110 transition-transform">
              <WhatsAppIcon className="w-6 h-6 fill-current" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-on-surface group-hover:text-emerald-700 transition-colors flex items-center gap-1.5">
                <span>Order via WhatsApp</span>
                <span className="text-[10px] bg-[#25D366] text-white font-extrabold px-1.5 py-0.5 rounded">FAST</span>
              </h4>
              <p className="text-xs text-on-surface-variant">Direct chat &amp; order confirmation at {WHATSAPP_DISPLAY_PHONE}</p>
            </div>
          </a>
        </div>
      </div>

      {/* 2. Newsletter Signup Box */}
      <div className="site-container py-10 md:py-14">
        <div className="bg-surface-container-lowest rounded-3xl border border-border-light p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-sm">
          <div className="space-y-1.5 text-center lg:text-left max-w-lg">
            <span className="text-xs font-black uppercase tracking-wider text-primary">
              JOIN OUR CIRCLE
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-on-surface tracking-tight">
              Get 10% off your direct order
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant">
              Be the first to hear about seasonal drops, bespoke handcrafted releases, and private showroom previews in Salem.
            </p>
          </div>

          <div className="w-full lg:max-w-md">
            {subscribed ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-3">
                <Check className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-bold">
                  You are subscribed! Use code <strong>LEGACY10</strong> on WhatsApp or checkout for 10% OFF.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  className="flex-1 bg-surface-container-low border border-border-light px-4 py-3 rounded-full text-xs sm:text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  required
                />
                <button
                  type="submit"
                  className="bg-primary hover:bg-primary-container text-white px-6 py-3 rounded-full text-xs sm:text-sm font-bold flex items-center gap-2 shadow-md transition-all flex-shrink-0"
                >
                  <span>Subscribe</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
            <p className="text-[11px] text-on-surface-variant/70 mt-2 text-center lg:text-left">
              By subscribing you agree to our Privacy Policy. Unsubscribe anytime with 1 click.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
