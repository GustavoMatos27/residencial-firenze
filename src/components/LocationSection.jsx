import React from 'react';
import { MapPin, Waves, Trees, ShoppingBag, Maximize2, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/site.config';
import { LOCATION_PROXIMITIES, NEIGHBORHOOD_PILLARS } from '../data/empreendimento';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../utils/whatsapp';

const ICON_MAP = {
  Waves,
  Trees,
  ShoppingBag,
  MapPin,
};

export default function LocationSection({ onOpenImage }) {
  return (
    <section id="localizacao" className="bg-[#F5F1E6] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C27E35]">
              O Bairro · Zona Leste de João Pessoa
            </span>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#5E1409]">
              Jardim Oceania
            </h2>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#762809]">
              A tradução do essencial em sua forma mais sublime
            </p>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#762809]/25 bg-[#FFF9ED] px-4 py-2 text-xs font-semibold text-[#5E1409] shadow-sm">
              <MapPin className="h-4 w-4 text-[#C27E35]" />
              {SITE_CONFIG.ADDRESS}
            </div>
          </div>
        </div>

        {/* Grade Principal: Vista Aérea + Pilares Terracota */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Imagem Aérea da Orla + Mapa */}
          <div className="lg:col-span-7 space-y-4">
            <button
              type="button"
              onClick={() =>
                onOpenImage?.({
                  type: 'image',
                  src: '/images/renders/orla-jardim-oceania.jpg',
                  title: 'Vista Aérea — Praia do Bessa, Jardim Oceania e Residencial Firenze',
                })
              }
              className="group relative block w-full overflow-hidden rounded-3xl border border-[#EDDED1] shadow-editorial text-left"
            >
              <img
                src="/images/renders/orla-jardim-oceania.jpg"
                alt="Localização aérea do Residencial Firenze próximo à Praia do Bessa e Jardim Oceania"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B130A]/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FAEDC3]">
                    Proximidade Real da Orla
                  </span>
                  <p className="font-display text-xl sm:text-2xl text-[#FFF9ED]">
                    Entre a Praia do Jardim Oceania e o Parque Parahyba
                  </p>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF9ED]/90 text-[#5E1409]">
                  <Maximize2 className="h-4 w-4" />
                </span>
              </div>
            </button>

            {/* Mapa Ilustrado de Pontos de Interesse */}
            <button
              type="button"
              onClick={() =>
                onOpenImage?.({
                  type: 'image',
                  src: '/images/renders/mapa-localizacao.jpg',
                  title: 'Mapa de Localização — Rua Carmem Romero, Jardim Oceania',
                })
              }
              className="group relative flex w-full items-center justify-between gap-4 rounded-2xl border border-[#762809]/20 bg-[#FFF9ED] p-4 transition-all hover:border-[#C27E35] hover:shadow-md text-left"
            >
              <div className="flex items-center gap-4">
                <img
                  src="/images/renders/mapa-localizacao.jpg"
                  alt="Mapa de localização do Residencial Firenze"
                  loading="lazy"
                  className="h-16 w-24 rounded-xl object-cover border border-[#EDDED1]"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#C27E35]">
                    Mapa Completo do Entorno
                  </p>
                  <p className="font-display text-xl font-semibold text-[#5E1409]">
                    Ampliar Mapa de Localização e Conveniências
                  </p>
                  <p className="text-xs text-[#2B130A]/70">
                    Colégio Meta II · Parahyba Mall · Parque Linear · Praia do Bessa · Restaurantes
                  </p>
                </div>
              </div>
              <Maximize2 className="h-5 w-5 shrink-0 text-[#762809] transition-transform group-hover:scale-110" />
            </button>
          </div>

          {/* Card Terracota: Pilares + Tempos de Deslocamento */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-firenze-texture p-7 sm:p-9 text-[#FFF9ED] shadow-editorial">
            <div>
              <p className="text-sm leading-relaxed text-[#FAEDC3]/90">
                Localizado na zona leste de João Pessoa, o Jardim Oceania é um dos bairros mais
                desejados da capital para quem busca qualidade de vida, infraestrutura completa e
                proximidade com a orla.
              </p>

              <div className="mt-6 space-y-4">
                {NEIGHBORHOOD_PILLARS.map((item) => (
                  <div key={item.num} className="flex items-start gap-3.5">
                    <span className="font-display text-2xl font-semibold leading-none text-[#FAEDC3]">
                      {item.num}
                    </span>
                    <p className="text-sm leading-snug text-[#FFF9ED]/90">{item.text}</p>
                  </div>
                ))}
              </div>

              {/* Tempos de deslocamento oficiais */}
              <div className="mt-7 border-t border-[#FAEDC3]/20 pt-6 space-y-2.5">
                {LOCATION_PROXIMITIES.map((prox) => {
                  const Icon = ICON_MAP[prox.icon] || MapPin;
                  return (
                    <div
                      key={prox.place}
                      className="flex items-center justify-between gap-3 rounded-xl bg-[#2B130A]/35 px-3.5 py-2.5 text-xs"
                    >
                      <span className="flex items-center gap-2.5 text-[#FFF9ED]/90">
                        <Icon className="h-4 w-4 text-[#C27E35] shrink-0" />
                        {prox.place}
                      </span>
                      <span className="shrink-0 rounded-full bg-[#FAEDC3] px-2.5 py-0.5 font-bold text-[#5E1409]">
                        {prox.time}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.visita())}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FAEDC3] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#5E1409] transition-all hover:bg-[#FFF9ED]"
            >
              <MessageCircle className="h-4 w-4" />
              Agendar Visita no Local da Obra
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
