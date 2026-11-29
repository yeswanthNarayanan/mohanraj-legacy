'use client';

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { DEPARTMENTS } from '@/data/mockData';
import WhatsAppIcon from './WhatsAppIcon';
import { getWhatsAppGeneralChatUrl, WHATSAPP_DISPLAY_PHONE } from '@/utils/whatsapp';
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  Phone,
  Truck,
} from 'lucide-react';

export default function Header() {
  const {
    totalItems,
    setIsCartOpen,
    searchQuery,
    setSearchQuery,
    selectedDepartment,
    setSelectedDepartment,
    wishlist,
  } = useCart();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);

  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (searchQuery.trim()) {
      setTimeout(() => {
        const el = document.getElementById('search-results') || document.getElementById('storefront-products');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 50);
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-surface/95 backdrop-blur-md border-b border-border-light shadow-sm">
      {/* 1. Top Announcement Bar */}
      <div className="w-full bg-primary text-on-primary text-[12px] md:text-[13px] font-medium py-1.5 tracking-wide">
        <div className="site-container flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-emerald-600 text-white text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded tracking-wider flex items-center gap-1">
              <WhatsAppIcon className="w-3 h-3 fill-white" /> WHATSAPP ORDERS
            </span>
            <span className="hidden sm:inline">
              We take orders directly via WhatsApp! <strong>10% OFF</strong> this season with code{' '}
              <span className="underline decoration-wavy underline-offset-2 font-bold">LEGACY10</span>
            </span>
            <span className="sm:hidden">
              Orders via WhatsApp • 10% OFF: <strong>LEGACY10</strong>
            </span>
          </div>

          <div className="flex items-center gap-4 text-white/90 text-xs">
            <span className="hidden md:flex items-center gap-1">
              <Truck className="w-3.5 h-3.5" /> Doorstep Delivery
            </span>
            <a
              href={getWhatsAppGeneralChatUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-emerald-300 font-bold transition-colors"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 fill-current" />
              <span>WhatsApp: {WHATSAPP_DISPLAY_PHONE}</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <div className="site-container py-2.5 sm:py-3.5 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Left: Mobile menu toggle + Logo */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 text-on-surface hover:text-primary transition-colors flex-shrink-0"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>

          <a href="#" className="flex items-center gap-2 group min-w-0">
            <img
              src="/icon.png"
              alt="Mohanraj Legacy Emblem"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#c06c54]/30 object-cover shadow-xs flex-shrink-0 group-hover:scale-105 transition-transform"
            />
            <span className="text-lg sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-on-surface truncate flex items-center">
              MOHANRAJ <span className="text-primary font-serif italic mx-1 sm:mx-1.5 font-light">LEGACY</span>
            </span>
            <span className="hidden lg:inline-block text-[10px] font-semibold tracking-widest uppercase bg-surface-container px-2 py-0.5 rounded text-on-surface-variant flex-shrink-0">
              EST. 2024
            </span>
          </a>
        </div>

        {/* Center: Search Bar with Category Selector */}
        <div className="hidden md:flex items-center flex-1 max-w-2xl mx-4">
          <form
            onSubmit={handleSearchSubmit}
            className="relative w-full flex items-center border border-border-light rounded-full bg-surface-container-lowest focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all shadow-sm"
          >
            {/* Category Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
                className="flex items-center gap-1 text-xs font-semibold text-on-surface px-4 py-2.5 border-r border-border-light hover:bg-surface-container-low rounded-l-full transition-colors whitespace-nowrap"
              >
                <span>
                  {DEPARTMENTS.find((d) => d.id === selectedDepartment)?.name.split(' ')[0] ||
                    'All Categories'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-on-surface-variant" />
              </button>

              {categoryDropdownOpen && (
                <div className="absolute left-0 top-full mt-2 w-56 bg-surface-container-lowest border border-border-light rounded-xl shadow-xl py-2 z-50">
                  {DEPARTMENTS.map((dept) => (
                    <button
                      key={dept.id}
                      type="button"
                      onClick={() => {
                        setSelectedDepartment(dept.id);
                        setCategoryDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-xs font-medium hover:bg-surface-container-low transition-colors flex items-center justify-between ${
                        selectedDepartment === dept.id ? 'text-primary font-bold' : 'text-on-surface'
                      }`}
                    >
                      <span>{dept.name}</span>
                      {dept.count && (
                        <span className="text-[10px] text-on-surface-variant bg-surface-container px-1.5 py-0.5 rounded">
                          {dept.count}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Search Input */}
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search fashion, décor, premium furniture, luxury gifts..."
              className="w-full bg-transparent px-3 py-2 text-xs sm:text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none"
            />

            {/* Clear Button */}
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="p-1 text-on-surface-variant hover:text-on-surface rounded-full transition-colors mr-1"
                title="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Search Icon / Button */}
            <button
              type="submit"
              className="p-2 mr-1 bg-primary text-white rounded-full hover:bg-primary-container transition-colors"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Right Actions: Wishlist, WhatsApp, Cart (ALWAYS VISIBLE & ANCHORED) */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          {/* Wishlist button */}
          <button
            onClick={() => {
              if (wishlist.length === 0) {
                alert('Your wishlist is currently empty. Tap the heart icon on any product to save it!');
              } else {
                alert(`You have ${wishlist.length} saved item(s) in your wishlist!`);
              }
            }}
            className="relative p-1.5 sm:p-2 text-on-surface hover:text-primary transition-colors rounded-full hover:bg-surface-container-low"
            aria-label="Wishlist"
          >
            <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
            {wishlist.length > 0 && (
              <span className="absolute top-0.5 right-0.5 bg-primary text-white text-[9px] sm:text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Order on WhatsApp Quick Button */}
          <a
            href={getWhatsAppGeneralChatUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20ba59] text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-xs hover:shadow-md transition-all"
            title="Chat or order on WhatsApp"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 fill-current" />
            <span>Order on WhatsApp</span>
          </a>

          {/* Cart / Order Bag Toggle - FULLY VISIBLE ON MOBILE & DESKTOP */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-1.5 sm:gap-2 bg-primary text-white px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full hover:bg-primary-container transition-all shadow-sm group flex-shrink-0"
            aria-label="Shopping Bag / Cart"
            title="Open Order Bag / Cart"
          >
            <div className="relative">
              <ShoppingBag className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-sale-red text-white text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                  {totalItems}
                </span>
              )}
            </div>
            <span className="text-xs font-bold">Bag</span>
            {totalItems > 0 && (
              <span className="text-[10px] font-extrabold bg-white/25 px-1.5 py-0.5 rounded-full">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Quick Search Bar (visible on small devices) */}
      <div className="md:hidden px-4 pb-2.5">
        <form
          onSubmit={handleSearchSubmit}
          className="relative w-full flex items-center border border-border-light rounded-full bg-surface-container-lowest focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all shadow-xs"
        >
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search fashion, décor, furniture, gifts..."
            className="w-full bg-transparent pl-4 pr-16 py-2 text-xs text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none"
          />
          <div className="absolute right-1.5 flex items-center gap-1">
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="p-1 text-on-surface-variant hover:text-on-surface rounded-full transition-colors"
                title="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="submit"
              className="p-1.5 bg-primary text-white rounded-full hover:bg-primary-container transition-colors"
              aria-label="Search"
            >
              <Search className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>
      </div>

      {/* 3. Sub-Navigation / Department Bar */}
      <div className="border-t border-border-light bg-surface-container-lowest/80 overflow-x-auto no-scrollbar">
        <div className="site-container flex items-center gap-1 py-1.5 text-xs whitespace-nowrap">
          <button
            onClick={() => setSelectedDepartment('all')}
            className={`px-3 py-1.5 rounded-full font-bold transition-all flex items-center gap-1.5 ${
              selectedDepartment === 'all'
                ? 'bg-primary text-white shadow-sm'
                : 'text-on-surface hover:bg-surface-container-low'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>All Collections</span>
          </button>

          <a
            href="#category-fashion"
            onClick={() => setSelectedDepartment('fashion')}
            className="px-3 py-1.5 rounded-full font-medium text-on-surface hover:text-primary hover:bg-surface-container-low transition-colors"
          >
            Fashion &amp; Accessories
          </a>

          <a
            href="#category-decor"
            onClick={() => setSelectedDepartment('decor')}
            className="px-3 py-1.5 rounded-full font-medium text-on-surface hover:text-primary hover:bg-surface-container-low transition-colors"
          >
            Home Décor &amp; Living
          </a>

          <a
            href="#category-furniture"
            onClick={() => setSelectedDepartment('furniture')}
            className="px-3 py-1.5 rounded-full font-medium text-on-surface hover:text-primary hover:bg-surface-container-low transition-colors"
          >
            Premium Furniture
          </a>

          <a
            href="#category-gifts"
            onClick={() => setSelectedDepartment('gifts')}
            className="px-3 py-1.5 rounded-full font-medium text-on-surface hover:text-primary hover:bg-surface-container-low transition-colors"
          >
            Gifts &amp; Lifestyle
          </a>

          <a
            href="#mindful-living"
            className="px-3 py-1.5 rounded-full font-medium text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors"
          >
            Our Philosophy
          </a>

          <a
            href="#reviews"
            className="px-3 py-1.5 rounded-full font-medium text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors"
          >
            Client Reviews
          </a>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border-light bg-surface-container-lowest p-4 space-y-3 shadow-xl">
          <form onSubmit={(e) => { handleSearchSubmit(e); setMobileMenuOpen(false); }} className="relative w-full flex items-center">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search store..."
              className="w-full bg-surface-container-low pl-4 pr-16 py-2.5 rounded-lg text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none"
            />
            <div className="absolute right-2 flex items-center gap-1">
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="p-1 text-on-surface-variant hover:text-on-surface"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <button type="submit" className="p-1 text-primary">
                <Search className="w-4 h-4" />
              </button>
            </div>
          </form>

          <div className="grid grid-cols-2 gap-2 pt-2">
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept.id}
                onClick={() => {
                  setSelectedDepartment(dept.id);
                  setMobileMenuOpen(false);
                }}
                className={`p-2.5 text-left rounded-lg text-xs font-semibold flex items-center justify-between ${
                  selectedDepartment === dept.id
                    ? 'bg-primary text-white'
                    : 'bg-surface-container-low text-on-surface'
                }`}
              >
                <span>{dept.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
