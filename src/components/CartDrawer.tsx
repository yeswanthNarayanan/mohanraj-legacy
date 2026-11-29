'use client';

import React from 'react';
import { useCart } from '@/context/CartContext';
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck, Truck, MessageCircle } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { getWhatsAppOrderUrl, WHATSAPP_DISPLAY_PHONE } from '@/utils/whatsapp';
import { saveOrderToFirestore } from '@/lib/firebase';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    subtotal,
    freeShippingProgress,
    sessionId,
  } = useCart();

  if (!isCartOpen) return null;

  const thresholdRemaining = Math.max(0, 1999 - subtotal);
  const shippingFee = subtotal >= 1999 ? 0 : cart.length > 0 ? 149 : 0;
  const totalAmount = subtotal + shippingFee;
  const whatsappOrderUrl = getWhatsAppOrderUrl(cart, totalAmount);

  const handleWhatsAppOrderClick = () => {
    const orderId = `ORD-${Date.now().toString().slice(-6)}`;
    saveOrderToFirestore(orderId, sessionId, cart, totalAmount).catch(() => {});
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-md bg-surface-container-lowest shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-border-light flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-primary" />
              <h2 className="text-base sm:text-lg font-bold text-on-surface">Your Bag &amp; Order List</h2>
              <span className="text-xs bg-surface-container text-on-surface-variant font-bold px-2 py-0.5 rounded-full">
                {cart.reduce((a, b) => a + b.quantity, 0)} items
              </span>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 text-on-surface-variant hover:text-on-surface rounded-full hover:bg-surface-container"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Meter */}
          <div className="bg-surface-container-low px-4 sm:px-5 py-3 border-b border-border-light">
            <div className="flex items-center justify-between text-xs font-medium text-on-surface mb-1.5">
              <span className="flex items-center gap-1.5 font-bold">
                <Truck className="w-4 h-4 text-primary" />
                {thresholdRemaining === 0 ? (
                  <span className="text-primary font-bold">🎉 You qualify for FREE Express Shipping!</span>
                ) : (
                  <span>
                    Add <strong className="text-primary">₹{thresholdRemaining.toLocaleString('en-IN')}</strong> more for FREE shipping
                  </span>
                )}
              </span>
              <span className="font-bold text-on-surface-variant">{freeShippingProgress}%</span>
            </div>
            <div className="w-full bg-surface-container rounded-full h-2 overflow-hidden">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <div className="w-16 h-16 bg-surface-container-low rounded-full flex items-center justify-center mx-auto text-on-surface-variant">
                  <ShoppingBag className="w-8 h-8 opacity-40" />
                </div>
                <h3 className="font-bold text-base text-on-surface">Your shopping bag is empty</h3>
                <p className="text-xs text-on-surface-variant max-w-xs mx-auto">
                  Explore our curated collections of fashion accessories, home décor, premium furniture, and lifestyle gifts.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="mt-2 bg-primary text-white text-xs font-bold px-6 py-2.5 rounded-full hover:bg-primary-container transition-colors inline-flex items-center gap-2"
                >
                  Start Exploring <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={`${item.id}-${item.selectedColor || ''}`}
                  className="flex gap-3 pb-4 border-b border-border-light last:border-b-0"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 object-cover rounded-lg bg-surface-container flex-shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs sm:text-sm font-semibold text-on-surface leading-tight line-clamp-2">
                          {item.title}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-on-surface-variant hover:text-error transition-colors p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      {item.selectedColor && (
                        <p className="text-[11px] text-on-surface-variant mt-0.5">
                          Color: <span className="font-medium text-on-surface">{item.selectedColor}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-border-light rounded-full bg-surface-container-lowest">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 sm:p-1.5 text-on-surface-variant hover:text-on-surface"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-bold text-on-surface min-w-[1.5rem] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 sm:p-1.5 text-on-surface-variant hover:text-on-surface"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-xs sm:text-sm font-bold text-on-surface">
                          ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                        </span>
                        {item.originalPrice && (
                          <div className="text-[10px] text-on-surface-variant line-through">
                            ₹{(item.originalPrice * item.quantity).toLocaleString('en-IN')}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout */}
          {cart.length > 0 && (
            <div className="border-t border-border-light p-4 sm:p-5 bg-surface-container-low space-y-3">
              <div className="space-y-1.5 text-xs text-on-surface">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Subtotal</span>
                  <span className="font-bold">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Estimated Shipping</span>
                  <span className="font-semibold text-primary">
                    {subtotal >= 1999 ? 'FREE' : '₹149'}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-on-surface pt-2 border-t border-border-light">
                  <span>Total Due</span>
                  <span>₹{totalAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="py-1 px-2.5 rounded-lg bg-primary/10 border border-primary/20 text-[11px] font-bold text-primary flex items-center justify-between">
                <span>10% OFF Special Code:</span>
                <span className="font-extrabold uppercase tracking-wider">LEGACY10</span>
              </div>

              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppOrderClick}
                className="w-full bg-[#25D366] hover:bg-[#20ba59] text-white py-3.5 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2.5 shadow-lg shadow-emerald-500/20 hover:shadow-xl hover:scale-[1.01] transition-all"
              >
                <WhatsAppIcon className="w-5 h-5 fill-current" />
                <span>Place Order on WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <div className="p-3 bg-emerald-50 border border-emerald-200/80 rounded-xl space-y-1">
                <p className="text-[11px] font-bold text-emerald-900 flex items-center gap-1.5">
                  <WhatsAppIcon className="w-3.5 h-3.5 fill-emerald-700" />
                  Direct WhatsApp Order Confirmation
                </p>
                <p className="text-[10px] text-emerald-700 leading-normal">
                  Your complete items, quantities, and chosen options will be formatted into a message. Our team confirms availability and payment details directly.
                </p>
              </div>

              <div className="flex items-center justify-center gap-2 text-[11px] text-on-surface-variant pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                <span>Direct Artisan Support • Fast Response</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
