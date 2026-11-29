'use client';

import React from 'react';
import { INSTAGRAM_PHOTOS } from '@/data/mockData';
import { Instagram, ExternalLink } from 'lucide-react';

export default function InstagramGrid() {
  return (
    <section className="py-12 bg-surface-container-low/40 border-t border-border-light">
      <div className="site-container">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-primary flex items-center gap-1.5">
              <Instagram className="w-3.5 h-3.5" /> COMMUNITY AT HOME
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-on-surface tracking-tight mt-0.5">
              Follow Our Living Feed{' '}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="text-primary hover:underline"
              >
                @mohanrajlegacy
              </a>
            </h2>
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-bold text-on-surface-variant hover:text-primary transition-colors"
          >
            <span>Tag #MohanrajLegacy to be featured</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* Photo Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {INSTAGRAM_PHOTOS.map((src, idx) => (
            <div
              key={idx}
              className="group relative aspect-square rounded-2xl overflow-hidden bg-surface-container border border-border-light shadow-xs"
            >
              <img
                src={src}
                alt={`Community living space ${idx + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="w-6 h-6 text-white" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
