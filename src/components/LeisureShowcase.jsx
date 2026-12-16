import React from 'react';
import { Play, Maximize2, MessageCircle, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../config/site.config';
import { INTERIOR_GALLERY } from '../data/empreendimento';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../utils/whatsapp';

export default function LeisureShowcase({ onOpenMedia }) {
  return (
    <section id="lazer" className="bg-firenze-espresso py-20 lg:py-28 text-[#FFF9ED]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Bloco Superior: Vídeo de Experiência & Área de Lazer */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Vídeo 3 (Destaque Área de Lazer) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[330px] rounded-[28px] border border-[#FAEDC3]/20 bg-[#5E1409]/55 p-3 shadow-editorial">
              <div className="relative aspect-[9/16] overflow-hidden rounded-[22px] bg-[#1a0b06]">
                <video
                  src={SITE_CONFIG.VIDEOS.leisure.src}
                  poster={SITE_CONFIG.VIDEOS.leisure.poster}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-2 pb-1">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FAEDC3]">
                  Tour Lazer & Comuns
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenMedia?.({
                      type: 'video',
                      src: SITE_CONFIG.VIDEOS.leisure.src,
                      title: SITE_CONFIG.VIDEOS.leisure.title,
                    })
                  }
                  className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C27E35] hover:text-[#FAEDC3]"
                >
                  <Play className="h-3 w-3 fill-current" />
                  Tela Cheia
                </button>
              </div>
            </div>
          </div>

          {/* Editorial do Lazer */}
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#C27E35]">
              <Sparkles className="h-4 w-4" />
              Mezanino Completo + Conveniências no Térreo
            </span>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.06] text-[#FAEDC3]">
              Espaços que transformam conforto em experiência.
            </h2>

            <p className="text-base leading-relaxed text-[#EDDED1]/85">
              Um pavimento inteiro de mezanino dedicado ao lazer, gastronomia, bem-estar e
              produtividade — complementado por serviços essenciais no térreo como{' '}
              <strong className="text-[#FAEDC3]">Mini Market</strong>,{' '}
              <strong className="text-[#FAEDC3]">Storage Delivery</strong>,{' '}
              <strong className="text-[#FAEDC3]">Espaço Pet</strong>,{' '}
              <strong className="text-[#FAEDC3]">Solário Pet</strong>,{' '}
              <strong className="text-[#FAEDC3]">Espaço Beleza</strong> e{' '}
              <strong className="text-[#FAEDC3]">Bicicletário</strong>.
            </p>

            {/* Mini Galeria de Destaques do Lazer */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 pt-1">
              {[
                { img: '/images/renders/piscina.jpg', label: 'Piscina & Deck Molhado' },
                { img: '/images/renders/pool-bar.jpg', label: 'Pool Bar & Gourmet' },
                { img: '/images/renders/academia.jpg', label: 'Academia Equipada' },
                { img: '/images/renders/sala-reuniao.jpg', label: 'Coworking & Reuniões' },
                { img: '/images/renders/salao-festas.jpg', label: 'Salão de Festas' },
                { img: '/images/renders/espaco-pet.jpg', label: 'Espaço & Solário Pet' },
              ].map((card) => (
                <button
                  key={card.label}
                  type="button"
                  onClick={() =>
                    onOpenMedia?.({
                      type: 'image',
                      src: card.img,
                      title: card.label,
                    })
                  }
                  className="group relative overflow-hidden rounded-2xl border border-[#FAEDC3]/15 aspect-[4/3] text-left"
                >
                  <img
                    src={card.img}
                    alt={card.label}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2B130A]/90 via-[#2B130A]/20 to-transparent" />
                  <span className="absolute bottom-2.5 left-2.5 right-2.5 text-[11px] font-semibold text-[#FAEDC3]">
                    {card.label}
                  </span>
                </button>
              ))}
            </div>

            <div className="pt-2">
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.tabela())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#C27E35] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFF9ED] shadow-gold transition-all hover:bg-[#d38d42]"
              >
                <MessageCircle className="h-4 w-4" />
                Receber Memorial e Tabela Atualizada
              </a>
            </div>
          </div>
        </div>

        {/* Galeria Editorial de Interiores & Coberturas */}
        <div className="mt-20 border-t border-[#FAEDC3]/15 pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C27E35]">
                Perspectivas 3D Oficiais
              </span>
              <h3 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#FAEDC3]">
                Interiores Decorados e Coberturas Exclusivas
              </h3>
            </div>
            <p className="text-xs text-[#EDDED1]/70">Clique em qualquer imagem para ampliar</p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INTERIOR_GALLERY.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() =>
                  onOpenMedia?.({
                    type: 'image',
                    src: item.imagem,
                    title: `${item.title} — ${item.subtitle}`,
                  })
                }
                className="group relative overflow-hidden rounded-2xl border border-[#FAEDC3]/15 aspect-[16/10] text-left"
              >
                <img
                  src={item.imagem}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B130A]/90 via-transparent to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
                  <div>
                    <p className="font-display text-xl font-semibold text-[#FAEDC3]">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#EDDED1]/80">{item.subtitle}</p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FAEDC3]/90 text-[#5E1409]">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
