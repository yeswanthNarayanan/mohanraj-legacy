'use client';

import React from 'react';
import { DEPARTMENTS } from '@/data/mockData';
import { useCart } from '@/context/CartContext';
import { useProducts } from '@/context/ProductsContext';
import {
  Sparkles,
  Armchair,
  Gift,
  Palette,
  Watch,
} from 'lucide-react';

export default function DepartmentPills() {
  const { selectedDepartment, setSelectedDepartment } = useCart();
  const { products } = useProducts();

  const getIcon = (id: string) => {
    switch (id) {
      case 'fashion':
        return <Watch className="w-4 h-4 text-primary" />;
      case 'decor':
        return <Palette className="w-4 h-4 text-[#7c5400]" />;
      case 'furniture':
        return <Armchair className="w-4 h-4 text-[#3f6182]" />;
      case 'gifts':
        return <Gift className="w-4 h-4 text-star-gold" />;
      default:
        return <Sparkles className="w-4 h-4 text-primary" />;
    }
  };

  const getProductCount = (deptId: string) => {
    if (deptId === 'all') return products.length;
    return products.filter((p) => p.category === deptId).length;
  };

  return (
    <section className="py-6 border-y border-border-light bg-surface-container-low/40">
      <div className="site-container">
        <div className="flex items-center justify-between mb-3.5">
          <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-on-surface flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-primary" />
            <span>Our Collections</span>
          </h2>
          <span className="text-xs font-semibold text-on-surface-variant hidden sm:inline">
            A Lifestyle &amp; Luxury Selection
          </span>
        </div>

        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar scroll-smooth touch-pan-x pb-1">
          {DEPARTMENTS.map((dept) => {
            const isSelected = selectedDepartment === dept.id;
            const count = getProductCount(dept.id);
            return (
              <button
                key={dept.id}
                onClick={() => setSelectedDepartment(dept.id)}
                className={`px-4 py-2.5 rounded-full border text-xs sm:text-sm font-bold flex items-center gap-2 transition-all whitespace-nowrap shadow-xs ${isSelected
                  ? 'bg-on-surface text-white border-on-surface shadow-md'
                  : 'bg-surface-container-lowest text-on-surface border-border-light hover:border-primary hover:bg-surface-container-low'
                  }`}
              >
                {getIcon(dept.id)}
                <span>{dept.name}</span>
                {count > 0 && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-surface-container text-on-surface-variant'
                      }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
