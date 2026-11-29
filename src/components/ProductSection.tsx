'use client';

import React, { useState } from 'react';
import { Product } from '@/types/store';
import ProductCard from './ProductCard';
import { ArrowRight, ChevronUp, Layers } from 'lucide-react';

interface ProductSectionProps {
  id: string;
  badge?: string;
  title: string;
  subtitle?: string;
  viewAllLinkText?: string;
  products: Product[];
  bgColor?: string;
  initialLimit?: number;
  extraHeaderAction?: React.ReactNode;
}

export default function ProductSection({
  id,
  badge,
  title,
  subtitle,
  products,
  bgColor = 'bg-transparent',
  initialLimit = 5,
  extraHeaderAction,
}: ProductSectionProps) {
  // By default, display only 5 sample items. Clicking 'View All' reveals all items.
  const [showAll, setShowAll] = useState(false);

  const hasMoreThanLimit = products.length > initialLimit;
  const displayedProducts = showAll ? products : products.slice(0, initialLimit);

  return (
    <section id={id} className={`py-10 md:py-16 ${bgColor} transition-colors scroll-mt-44 sm:scroll-mt-40 md:scroll-mt-32`}>
      <div className="site-container">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            {badge && (
              <span className="inline-block text-[11px] font-black uppercase tracking-wider text-primary mb-1">
                {badge}
              </span>
            )}
            <h2 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs sm:text-sm text-on-surface-variant mt-1 max-w-2xl">
                {subtitle}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
            {extraHeaderAction}

            {/* Interactive View All (N) / Show Less Toggle Button */}
            {hasMoreThanLimit && (
              <button
                type="button"
                onClick={() => setShowAll(!showAll)}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-primary hover:text-white hover:bg-primary bg-primary/8 px-4 py-2 rounded-full transition-all group border border-primary/20 shadow-xs"
              >
                <span>{showAll ? `Show 5 Samples` : `View All (${products.length})`}</span>
                {showAll ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                )}
              </button>
            )}
          </div>
        </div>

        {/* Product Cards Grid - Exactly 5 items in a row initially on desktop, 4 on tablet landscape, 3 on tablet portrait, 2 on mobile */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Bottom Expand / Collapse Control when category has > 5 products */}
        {hasMoreThanLimit && (
          <div className="mt-8 pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className={`w-full sm:w-auto px-6 py-3 rounded-full font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-xs ${
                showAll
                  ? 'border border-border-light text-on-surface-variant hover:text-on-surface bg-surface-container-lowest hover:bg-surface-container'
                  : 'bg-primary hover:bg-[#8F271B] text-white shadow-md'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>
                {showAll
                  ? `Collapse to 5 Samples`
                  : `View All ${products.length} Items${title ? ` in ${title}` : ''}`}
              </span>
              {showAll ? <ChevronUp className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
