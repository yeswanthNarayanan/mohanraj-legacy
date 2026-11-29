'use client';

import React from 'react';
import { TESTIMONIALS } from '@/data/mockData';
import { Star, CheckCircle, Quote } from 'lucide-react';

export default function TestimonialsSection() {
  return (
    <section id="reviews" className="py-12 md:py-16 bg-background">
      <div className="site-container">
        {/* Header with aggregate rating */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-primary">
              REAL EXPERIENCES
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight mt-1">
              Loved by Over 24,000+ Happy Households
            </h2>
          </div>

          <div className="flex items-center gap-3 bg-surface-container-lowest border border-border-light px-4 py-2.5 rounded-2xl shadow-xs">
            <div className="flex text-star-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-star-gold" />
              ))}
            </div>
            <div className="text-xs font-bold text-on-surface">
              <span>4.96 / 5.0</span>
              <span className="text-on-surface-variant font-normal ml-1">(3,840+ verified client ratings)</span>
            </div>
          </div>
        </div>

        {/* Reviews Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="bg-surface-container-lowest border border-border-light rounded-2xl p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-4 relative"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex text-star-gold">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-star-gold" />
                    ))}
                  </div>
                  <span className="text-[10px] text-on-surface-variant font-medium">
                    {review.date}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-on-surface leading-snug">
                  {review.title}
                </h3>

                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {review.comment}
                </p>
              </div>

              {/* Author Footer */}
              <div className="flex items-center gap-3 pt-3 border-t border-border-light">
                <div
                  className={`w-9 h-9 rounded-full ${review.avatarColor} font-bold text-xs flex items-center justify-center flex-shrink-0 shadow-xs`}
                >
                  {review.author.slice(0, 2)}
                </div>
                <div className="text-xs">
                  <div className="font-bold text-on-surface flex items-center gap-1">
                    <span>{review.author}</span>
                    <CheckCircle className="w-3.5 h-3.5 text-primary fill-primary/20" />
                  </div>
                  <div className="text-[11px] text-on-surface-variant">{review.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
