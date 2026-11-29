'use client';

import React from 'react';
import WhatsAppIcon from './WhatsAppIcon';
import { getWhatsAppGeneralChatUrl, WHATSAPP_DISPLAY_PHONE } from '@/utils/whatsapp';

export default function FloatingWhatsApp() {
  const whatsappUrl = getWhatsAppGeneralChatUrl();

  return (
    <aside aria-label="WhatsApp quick order" className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 flex items-center group">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white px-4 py-3 rounded-full shadow-2xl hover:shadow-emerald-500/30 hover:scale-105 transition-all duration-300 font-bold text-xs sm:text-sm"
        aria-label="Order or Chat on WhatsApp"
      >
        <WhatsAppIcon className="w-5 h-5 fill-current" />
        <span className="hidden sm:inline">Order via WhatsApp</span>
        <span className="sm:hidden">WhatsApp</span>
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
        </span>
      </a>
    </aside>
  );
}
