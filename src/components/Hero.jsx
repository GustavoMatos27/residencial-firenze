import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  MessageCircle,
  Play,
  Volume2,
  VolumeX,
  FileText,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site.config';
import { HERO_HIGHLIGHTS } from '../data/empreendimento';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../utils/whatsapp';

export default function Hero({ onOpenVideo }) {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#2B130A] pt-24 pb-10 sm:pt-28"
    >
      {/* Camada Cinematográfica: Fachada 3D + Vídeo Principal em Loop Mudo */}
      <div className="absolute inset-0 z-0">
        <img
          src={SITE_CONFIG.VIDEOS.hero.poster}
          alt="Fachada Residencial Firenze — Construtora Mendes KLA"
          className="h-full w-full object-cover object-center scale-[1.02]"
        />
        <video
          ref={videoRef}
          src={SITE_CONFIG.VIDEOS.hero.src}
          poster={SITE_CONFIG.VIDEOS.hero.poster}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover opacity-55 mix-blend-lighten"
        />
        {/* Overlay Editorial Terracota + Espresso para contraste máximo de leitura */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2B130A]/95 via-[#2B130A]/75 to-[#5E1409]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2B130A] via-transparent to-[#2B130A]/65" />
      </div>

      {/* Conteúdo Principal */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Coluna Editorial Esquerda */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#FAEDC3]/25 bg-[#5E1409]/65 px-4 py-1.5 backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5 text-[#C27E35]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAEDC3]">
                Jardim Oceania · João Pessoa - PB · Obra em Andamento
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[68px] font-semibold leading-[1.04] tracking-tight text-[#FFF9ED]">
              Atemporal como a arte.{' '}
              <span className="italic font-normal text-[#FAEDC3]">
                Exclusivo como você.
              </span>
            </h1>

            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#EDDED1]/90">
              Conheça o <strong className="font-semibold text-[#FAEDC3]">Residencial Firenze</strong>,
              uma assinatura de alto padrão da{' '}
              <strong className="font-semibold text-[#FAEDC3]">Construtora Mendes KLA</strong> — há
              34 anos construindo histórias em João Pessoa. Plantas inteligentes de{' '}
              <strong className="text-[#FFF9ED]">59,35 m² a 109,99 m²</strong> e coberturas
              exclusivas de até <strong className="text-[#FFF9ED]">281,41 m²</strong> a 2 minutos da
              orla do Jardim Oceania.
            </p>

            {/* Botões de Conversão Contextuais */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.tabela())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C27E35] px-7 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#FFF9ED] shadow-gold transition-all hover:bg-[#d38d42] hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" />
                Receber Tabela Atualizada
              </a>

              <a
                href="#plantas"
                className="inline-flex items-center gap-2 rounded-full border border-[#FAEDC3]/40 bg-[#2B130A]/50 px-6 py-4 text-xs sm:text-sm font-medium uppercase tracking-[0.12em] text-[#FAEDC3] backdrop-blur-sm transition-all hover:border-[#FAEDC3] hover:bg-[#762809]/60"
              >
                Explorar Plantas e Lazer
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.book())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-[#FAEDC3]/80 hover:text-[#FAEDC3] px-2 py-2 transition-colors"
              >
                <FileText className="h-4 w-4 text-[#C27E35]" />
                Solicitar Book PDF
              </a>
            </div>
          </div>

          {/* Coluna Direita: Player Cinematográfico Flutuante do Tour Oficial */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[310px] sm:max-w-[340px] rounded-[28px] border border-[#FAEDC3]/25 bg-[#2B130A]/75 p-2.5 shadow-editorial backdrop-blur-md">
              <div className="relative aspect-[9/14] overflow-hidden rounded-[22px] bg-[#1a0b06]">
                <video
                  src={SITE_CONFIG.VIDEOS.hero.src}
                  poster={SITE_CONFIG.VIDEOS.hero.poster}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B130A]/90 via-transparent to-[#2B130A]/30" />

                {/* Selo Superior */}
                <div className="absolute left-3.5 top-3.5 flex items-center gap-2 rounded-full bg-[#2B130A]/75 px-3 py-1 backdrop-blur-md border border-[#FAEDC3]/20">
                  <span className="h-2 w-2 rounded-full bg-[#C27E35] animate-pulse" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAEDC3]">
                    Filme Oficial
                  </span>
                </div>

                {/* Controles */}
                <div className="absolute bottom-3.5 inset-x-3.5 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenVideo?.({
                        type: 'video',
                        src: SITE_CONFIG.VIDEOS.hero.src,
                        title: SITE_CONFIG.VIDEOS.hero.title,
                      })
                    }
                    className="flex items-center gap-2 rounded-full bg-[#FFF9ED] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5E1409] shadow-lg transition-transform hover:scale-105"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    Assistir com Som
                  </button>

                  <button
                    type="button"
                    onClick={toggleMute}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FAEDC3]/30 bg-[#2B130A]/80 text-[#FAEDC3] hover:bg-[#762809]"
                    aria-label={isMuted ? 'Ativar áudio do fundo' : 'Silenciar áudio do fundo'}
                    title={isMuted ? 'Ativar áudio do fundo' : 'Silenciar áudio do fundo'}
                  >
                    {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cards Interativos com Números Reais Extraídos do Book */}
        <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="group rounded-2xl border border-[#FAEDC3]/15 bg-[#2B130A]/65 p-5 backdrop-blur-md transition-all duration-300 hover:border-[#C27E35]/60 hover:bg-[#5E1409]/65 hover:-translate-y-1"
            >
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#FAEDC3]">
                {item.value}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#C27E35]">
                {item.label}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#EDDED1]/80">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Indicador de Scroll */}
      <div className="relative z-10 flex justify-center pt-2">
        <a
          href="#projeto"
          className="inline-flex flex-col items-center gap-1 text-[10px] uppercase tracking-[0.22em] text-[#FAEDC3]/65 hover:text-[#FAEDC3] transition-colors"
        >
          <span>Descubra o Firenze</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
