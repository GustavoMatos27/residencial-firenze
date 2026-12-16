import React, { useEffect, useState } from 'react';
import { Menu, X, MessageCircle, Calendar } from 'lucide-react';
import { SITE_CONFIG } from '../config/site.config';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../utils/whatsapp';

const NAV_LINKS = [
  { href: '#projeto', label: 'O Projeto' },
  { href: '#plantas', label: 'Plantas' },
  { href: '#lazer', label: 'Lazer' },
  { href: '#localizacao', label: 'Localização' },
  { href: '#obra', label: 'Acompanhamento de Obra' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#2B130A]/95 backdrop-blur-md shadow-xl border-b border-[#FAEDC3]/15 py-2.5'
          : 'bg-gradient-to-b from-[#2B130A]/90 via-[#2B130A]/60 to-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Dupla Assinatura Oficial: Construtora Mendes KLA + Residencial Firenze */}
        <a
          href="#inicio"
          className="flex items-center gap-3 sm:gap-4 group focus:outline-none"
          aria-label="Residencial Firenze — Construtora Mendes KLA"
        >
          <img
            src={SITE_CONFIG.LOGOS.firenzeLight}
            alt="Logo Residencial Firenze"
            className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span
            className="h-8 w-px bg-gradient-to-b from-transparent via-[#FAEDC3]/45 to-transparent"
            aria-hidden="true"
          />
          <img
            src={SITE_CONFIG.LOGOS.mendesLight}
            alt="Logo Construtora Mendes KLA"
            className="h-9 sm:h-11 w-auto object-contain opacity-95 transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </a>

        {/* Navegação Desktop */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-[0.16em] text-[#FAEDC3]/85 hover:text-[#FAEDC3] transition-colors relative after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#C27E35] after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Principal Desktop */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.especialista())}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#C27E35] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FFF9ED] shadow-gold transition-all hover:bg-[#d38d42] hover:-translate-y-0.5"
          >
            <MessageCircle className="h-4 w-4" />
            Falar com Especialista
          </a>
        </div>

        {/* Botão Mobile */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center rounded-lg border border-[#FAEDC3]/25 bg-[#2B130A]/60 p-2 text-[#FAEDC3] hover:bg-[#762809]"
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Menu Mobile */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#FAEDC3]/15 bg-[#2B130A]/98 backdrop-blur-lg px-5 pb-6 pt-4 shadow-2xl">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium uppercase tracking-[0.14em] text-[#FAEDC3]/90 hover:bg-[#762809]/40 hover:text-[#FAEDC3]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-[#FAEDC3]/15 pt-4">
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.especialista())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C27E35] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#FFF9ED]"
            >
              <MessageCircle className="h-4 w-4" />
              Falar com Especialista
            </a>
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.visita())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FAEDC3]/30 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-[#FAEDC3]"
            >
              <Calendar className="h-4 w-4" />
              Agendar Visita
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
