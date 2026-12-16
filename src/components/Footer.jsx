import React from 'react';
import { MapPin, MessageCircle, Calendar, ArrowUpRight, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site.config';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../utils/whatsapp';

export default function Footer() {
  return (
    <footer className="bg-firenze-texture text-[#FAEDC3] border-t border-[#FAEDC3]/15">
      {/* Faixa de Conversão Final */}
      <div className="border-b border-[#FAEDC3]/15 bg-[#2B130A]/40">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C27E35]">
              Atendimento Personalizado · Construtora Mendes KLA
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#FFF9ED]">
              Garanta condições exclusivas de lançamento no Jardim Oceania.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.tabela())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#C27E35] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFF9ED] shadow-gold transition-all hover:bg-[#d38d42]"
            >
              <MessageCircle className="h-4 w-4" />
              Receber Tabela Atualizada
            </a>
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.visita())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#FAEDC3]/35 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAEDC3] transition-colors hover:bg-[#FAEDC3] hover:text-[#5E1409]"
            >
              <Calendar className="h-4 w-4" />
              Agendar Visita
            </a>
          </div>
        </div>
      </div>

      {/* Corpo Principal do Rodapé com Logos em Destaque */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Assinatura Dupla: Residencial Firenze + Construtora Mendes KLA */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex flex-wrap items-center gap-6">
              <img
                src={SITE_CONFIG.LOGOS.firenzeLight}
                alt="Logo Residencial Firenze"
                className="h-20 w-auto object-contain"
              />
              <span
                className="h-14 w-px bg-gradient-to-b from-transparent via-[#FAEDC3]/40 to-transparent"
                aria-hidden="true"
              />
              <img
                src={SITE_CONFIG.LOGOS.mendesLight}
                alt="Logo Construtora Mendes KLA"
                className="h-16 w-auto object-contain"
              />
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#EDDED1]/80">
              <strong className="text-[#FAEDC3]">{SITE_CONFIG.PROJECT_NAME}</strong> — um projeto
              atemporal assinado pela{' '}
              <strong className="text-[#FAEDC3]">{SITE_CONFIG.BUILDER_NAME}</strong>, há{' '}
              {SITE_CONFIG.YEARS_EXPERIENCE} anos construindo solidez, confiança e alto padrão em
              João Pessoa.
            </p>
          </div>

          {/* Navegação Rápida */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#C27E35]">
              Navegação
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAEDC3]/85">
              {[
                { href: '#inicio', label: 'Início' },
                { href: '#projeto', label: 'O Projeto & Diferenciais' },
                { href: '#plantas', label: 'Plantas, Garagem e Lazer' },
                { href: '#lazer', label: 'Galeria & Interiores' },
                { href: '#localizacao', label: 'Jardim Oceania' },
                { href: '#obra', label: 'Acompanhamento de Obra' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-1 hover:text-[#FFF9ED] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Endereço e Contato Direto */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#C27E35]">
              Localização & Atendimento
            </h3>
            <div className="space-y-3 text-sm text-[#FAEDC3]/85">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C27E35]" />
                <span>{SITE_CONFIG.ADDRESS}</span>
              </p>
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.especialista())}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#FFF9ED]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#C27E35]" />
                <span>WhatsApp Comercial: {SITE_CONFIG.WHATSAPP_DISPLAY}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
              </a>
            </div>
          </div>
        </div>

        {/* Aviso Legal e Créditos do Book */}
        <div className="mt-12 border-t border-[#FAEDC3]/15 pt-6 flex flex-col gap-3 text-[11px] leading-relaxed text-[#FAEDC3]/65 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-3xl">{SITE_CONFIG.LEGAL_NOTICE}</p>
          <p className="shrink-0 text-[#FAEDC3]/75">
            © {new Date().getFullYear()} {SITE_CONFIG.BUILDER_NAME} · {SITE_CONFIG.PROJECT_NAME}
          </p>
        </div>
      </div>
    </footer>
  );
}
