'use client';

import React from 'react';
import Header from '@/components/Header';
import CartDrawer from '@/components/CartDrawer';
import HeroSection from '@/components/HeroSection';
import DepartmentPills from '@/components/DepartmentPills';
import ProductSection from '@/components/ProductSection';
import PromoSplitBanners from '@/components/PromoSplitBanners';
import MindfulHomeFeatures from '@/components/MindfulHomeFeatures';
import TestimonialsSection from '@/components/TestimonialsSection';
import TrustAndNewsletter from '@/components/TrustAndNewsletter';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { useCart } from '@/context/CartContext';
import { useProducts } from '@/context/ProductsContext';
import { DEPARTMENTS } from '@/data/mockData';
import { CheckCircle2, Sparkles, Search, X, RotateCcw, ShoppingBag } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { getWhatsAppGeneralChatUrl } from '@/utils/whatsapp';

export default function HomePage() {
  const {
    searchQuery,
    setSearchQuery,
    selectedDepartment,
    setSelectedDepartment,
    notification,
    totalItems,
    subtotal,
    setIsCartOpen,
  } = useCart();
  const { products, isLoading } = useProducts();

  // Multi-token intelligent search matching titles, categories, badges, colors, and descriptions
  const matchesQuery = (p: (typeof products)[0], query: string) => {
    if (!query) return true;
    const q = query.toLowerCase().trim();
    const title = (p.title || '').toLowerCase();
    const category = (p.category || '').toLowerCase();
    const discountBadge = (p.discountBadge || '').toLowerCase();
    const tag = (p.tag || '').toLowerCase();
    const description = (p.description || '').toLowerCase();
    const features = (p.features || []).map((f) => f.toLowerCase()).join(' ');
    const colors = (p.colors || []).map((c) => c.name.toLowerCase()).join(' ');

    const tokens = q.split(/\s+/).filter(Boolean);
    return tokens.every(
      (token) =>
        title.includes(token) ||
        category.includes(token) ||
        discountBadge.includes(token) ||
        tag.includes(token) ||
        description.includes(token) ||
        features.includes(token) ||
        colors.includes(token)
    );
  };

  const isSearching = searchQuery.trim().length > 0;

  // Unified search results when customer types in the search engine
  const searchResults = products.filter((p) => {
    const matchesCategory = selectedDepartment === 'all' || p.category === selectedDepartment;
    return matchesCategory && matchesQuery(p, searchQuery);
  });

  // Category products when browsing normally (5 samples initially per category)
  const fashionProducts = products.filter(
    (p) => p.category === 'fashion' && (selectedDepartment === 'all' || selectedDepartment === 'fashion')
  );
  const decorProducts = products.filter(
    (p) => p.category === 'decor' && (selectedDepartment === 'all' || selectedDepartment === 'decor')
  );
  const furnitureProducts = products.filter(
    (p) => p.category === 'furniture' && (selectedDepartment === 'all' || selectedDepartment === 'furniture')
  );
  const giftsProducts = products.filter(
    (p) => p.category === 'gifts' && (selectedDepartment === 'all' || selectedDepartment === 'gifts')
  );
  const dealProducts = products.filter(
    (p) => Boolean(p.discountBadge) && (selectedDepartment === 'all' || p.category === selectedDepartment)
  );

  const hasAnyProducts = products.length > 0;

  return (
    <div className="relative min-h-screen bg-background text-on-surface">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 bg-on-surface text-white text-xs sm:text-sm font-semibold px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{notification}</span>
        </div>
      )}

      {/* Navigation Header */}
      <Header />

      {/* Slide-over Cart Drawer */}
      <CartDrawer />

      <main>
        {/* Hero Section */}
        <HeroSection />

        {/* Explore by Lifestyle Department Pills */}
        <DepartmentPills />

        {/* 1. DEDICATED SEARCH ENGINE VIEW: When customer searches */}
        {isSearching ? (
          searchResults.length > 0 ? (
            <ProductSection
              id="search-results"
              badge="SEARCH RESULTS"
              title={`Results for "${searchQuery}"`}
              subtitle={`Found ${searchResults.length} matching item(s)${
                selectedDepartment !== 'all'
                  ? ` in ${DEPARTMENTS.find((d) => d.id === selectedDepartment)?.name}`
                  : ''
              }. Showing 5 samples by default.`}
              products={searchResults}
              initialLimit={5}
              extraHeaderAction={
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-on-surface hover:text-primary border border-border-light hover:border-primary bg-surface-container-lowest px-3.5 py-2 rounded-full transition-all shadow-xs"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Clear Search</span>
                </button>
              }
            />
          ) : (
            <section id="search-results" className="py-16 md:py-24 scroll-mt-44 sm:scroll-mt-40 md:scroll-mt-32">
              <div className="site-container max-w-xl mx-auto text-center space-y-5 bg-surface-container-lowest p-8 rounded-3xl border border-border-light shadow-sm">
                <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto">
                  <Search className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-extrabold text-on-surface">
                    No results for &ldquo;{searchQuery}&rdquo;
                  </h2>
                  <p className="text-xs sm:text-sm text-on-surface-variant max-w-md mx-auto leading-relaxed">
                    We could not find any luxury pieces matching your query. Check the spelling or search by category below.
                  </p>
                </div>

                {/* Search suggestion pills */}
                <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
                  {['Bracelet', 'Bamboo', 'Living', 'Gifts', 'Furniture', 'Décor'].map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setSearchQuery(term)}
                      className="text-xs bg-surface-container-low hover:bg-primary hover:text-white px-3.5 py-1.5 rounded-full transition-all text-on-surface font-medium border border-border-light"
                    >
                      {term}
                    </button>
                  ))}
                </div>

                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedDepartment('all');
                    }}
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary hover:bg-[#8F271B] text-white text-xs font-bold rounded-full transition-all shadow-md"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Clear Search &amp; Show All Collections</span>
                  </button>
                </div>
              </div>
            </section>
          )
        ) : (
          /* 2. REGULAR STOREFRONT BROWSING (5 samples initially per category, click View All to reveal all) */
          <>
            {dealProducts.length > 0 && (
              <ProductSection
                id="featured-deals"
                badge="EXCLUSIVE OFFERS"
                title="Featured Specials"
                subtitle="Curated lifestyle pieces, luxury furniture, and stylish items at special seasonal pricing."
                products={dealProducts}
                initialLimit={5}
                viewAllLinkText={`View All Deals (${dealProducts.length})`}
              />
            )}

            {fashionProducts.length > 0 && (
              <ProductSection
                id="category-fashion"
                badge="CONTEMPORARY LUXURY & ACCESSORIES"
                title="Fashion & Accessories"
                subtitle="Artisanal luxury accessories, refined attire, and footwear crafted for modern elegance."
                products={fashionProducts}
                bgColor="bg-surface-container-low/40"
                initialLimit={5}
                viewAllLinkText={`View All Fashion (${fashionProducts.length})`}
              />
            )}

            {/* Promo Split Banners */}
            <PromoSplitBanners />

            {decorProducts.length > 0 && (
              <ProductSection
                id="category-decor"
                badge="HANDCRAFTED & BESPOKE ACCENTS"
                title="Home Décor & Living"
                subtitle="Sculptural home objects, natural stone and wooden accents creating refined serenity."
                products={decorProducts}
                initialLimit={5}
                viewAllLinkText={`View All Décor (${decorProducts.length})`}
              />
            )}

            {furnitureProducts.length > 0 && (
              <ProductSection
                id="category-furniture"
                badge="BESPOKE SEATING & LIVING COMFORT"
                title="Premium Furniture"
                subtitle="Ergonomic silhouettes engineered with breathable fabrics, solid hardwood bases, and enduring luxury."
                products={furnitureProducts}
                bgColor="bg-surface-container-low/40"
                initialLimit={5}
                viewAllLinkText={`View All Furniture (${furnitureProducts.length})`}
              />
            )}

            {giftsProducts.length > 0 && (
              <ProductSection
                id="category-gifts"
                badge="SIGNATURE LIVING ESSENTIALS"
                title="Gifts & Lifestyle"
                subtitle="Curated lifestyle essentials, artisanal gift sets, and distinctive pieces for memorable occasions."
                products={giftsProducts}
                initialLimit={5}
                viewAllLinkText={`View All Gifts (${giftsProducts.length})`}
              />
            )}
          </>
        )}

        {/* Customer Welcome State when catalog is getting populated */}
        {!isLoading && !hasAnyProducts && (
          <section className="py-20 bg-surface-container-lowest border-y border-border-light/60">
            <div className="site-container text-center max-w-2xl mx-auto space-y-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mx-auto">
                <Sparkles className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-extrabold text-on-surface">
                  Inaugural Collections Coming Soon
                </h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Our master artisans and curators are preparing exclusive pieces across Fashion &amp; Accessories, Home Décor &amp; Living, Premium Furniture, and Gifts &amp; Lifestyle. For bespoke inquiries, customized dimensions, or early reservations, connect with our concierge directly on WhatsApp.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                <a
                  href={getWhatsAppGeneralChatUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] hover:bg-[#20ba59] text-white px-7 py-3.5 rounded-full font-bold text-sm shadow-md transition-all flex items-center gap-2"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-current" />
                  <span>Connect with Concierge on WhatsApp</span>
                </a>
              </div>
            </div>
          </section>
        )}

        {/* Philosophy & Features */}
        <MindfulHomeFeatures />

        {/* Reviews & Testimonials */}
        <TestimonialsSection />

        {/* Trust Bar & Newsletter */}
        <TrustAndNewsletter />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Quick Order Button */}
      <FloatingWhatsApp />

      {/* Floating Mobile Cart / Bag Quick Access Button */}
      {totalItems > 0 && (
        <aside aria-label="Quick bag access" className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2 bg-primary hover:bg-[#8F271B] text-white px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-full shadow-2xl hover:scale-105 transition-all duration-300 font-bold text-xs sm:text-sm border border-white/20 animate-pulse"
            aria-label="View Shopping Bag"
            title="Open Shopping Bag"
          >
            <div className="relative">
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="absolute -top-2 -right-2 bg-sale-red text-white text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                {totalItems}
              </span>
            </div>
            <span>Bag</span>
            <span className="text-white/80 font-normal hidden xs:inline">• ₹{subtotal.toLocaleString('en-IN')}</span>
          </button>
        </aside>
      )}
    </div>
  );
}
