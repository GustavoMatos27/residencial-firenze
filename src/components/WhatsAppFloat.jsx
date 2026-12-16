import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../utils/whatsapp';

export default function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl(WHATSAPP_MESSAGES.flutuante())}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp com especialista do Residencial Firenze"
      className="whatsapp-pulse group fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3.5 text-white shadow-2xl transition-all duration-300 hover:bg-[#1ebe5d] hover:scale-105 sm:px-5"
    >
      <MessageCircle className="h-6 w-6 shrink-0 fill-current" />
      <span className="hidden sm:inline text-xs font-bold uppercase tracking-[0.1em]">
        Falar no WhatsApp
      </span>
    </a>
  );
}
