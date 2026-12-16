import React from 'react';
import {
  Wind,
  LayoutGrid,
  Wifi,
  Zap,
  KeyRound,
  Flame,
  Lightbulb,
  Smartphone,
  ArrowUpDown,
  Armchair,
  Play,
  Calendar,
  Award,
  CheckCircle2,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site.config';
import { DIFERENCIAIS } from '../data/empreendimento';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../utils/whatsapp';

const ICON_MAP = {
  Wind,
  LayoutGrid,
  Wifi,
  Zap,
  KeyRound,
  Flame,
  Lightbulb,
  Smartphone,
  ArrowUpDown,
  Armchair,
};

const ACCENT_STYLES = {
  cream: 'bg-[#FAEDC3] text-[#2B130A] border-[#e5d5a3]',
  gold: 'bg-[#C27E35] text-[#FFF9ED] border-[#b06f2b]',
  alabaster: 'bg-[#FFF9ED] text-[#5E1409] border-[#e7dac7]',
  forest: 'bg-[#1E3226] text-[#FAEDC3] border-[#2c4737]',
  terracotta: 'bg-[#762809] text-[#FAEDC3] border-[#8c320f]',
};

export default function ConceptSection({ onOpenVideo }) {
  return (
    <section id="projeto" className="relative bg-[#FFF9ED]">
      {/* Bloco 1: Conceito "Elegância Atemporal" + Vídeo 2 (Apresentação Conceitual) */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Texto Conceitual */}
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.24em] text-[#C27E35]">
              Inspiração Renascentista · Arquitetura Contemporânea
            </span>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.06] text-[#5E1409]">
              Elegância{' '}
              <span className="italic font-normal text-[#762809]">Atemporal</span>
            </h2>

            <div className="h-0.5 w-20 bg-[#C27E35]" />

            <p className="text-base sm:text-lg leading-relaxed text-[#2B130A]/85">
              Inspirado na grandiosidade e na herança artística de Florença, o{' '}
              <strong className="font-semibold text-[#5E1409]">Edifício Firenze</strong> nasce como
              uma interpretação contemporânea da elegância clássica no Jardim Oceania.
            </p>

            <p className="text-base leading-relaxed text-[#2B130A]/75">
              Assim como a cidade que marcou o berço do Renascimento, o empreendimento carrega em
              sua essência a harmonia entre tradição e inovação — unindo estética refinada,
              equilíbrio arquitetônico, plantas personalizáveis e uma identidade visual feita para
              atravessar gerações.
            </p>

            {/* Resumo Estrutural dos Pavimentos (Página 11 do Book) */}
            <div className="grid grid-cols-2 gap-3.5 pt-2 sm:grid-cols-4">
              {[
                { title: 'Semisubsolo', desc: 'Garagem, Bicicletário, Gerador e Depósito' },
                { title: 'Térreo', desc: 'Lobby, Mini Market, Delivery, Pet e Beleza' },
                { title: 'Mezanino', desc: '13 ambientes de lazer, piscina e coworking' },
                { title: '1º ao 10º Andar', desc: 'Tipos de 59 a 109 m² + 2 Coberturas' },
              ].map((floor) => (
                <div
                  key={floor.title}
                  className="rounded-xl border border-[#EDDED1] bg-[#F5F1E6] p-3.5"
                >
                  <p className="font-display text-lg font-semibold text-[#762809]">{floor.title}</p>
                  <p className="mt-1 text-xs leading-snug text-[#2B130A]/75">{floor.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.visita())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#762809] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAEDC3] shadow-lg transition-all hover:bg-[#5E1409] hover:-translate-y-0.5"
              >
                <Calendar className="h-4 w-4" />
                Agendar Visita Exclusiva
              </a>
              <span className="text-xs font-medium text-[#2B130A]/65">
                Atendimento direto com a equipe comercial Mendes KLA
              </span>
            </div>
          </div>

          {/* Vídeo 2: Apresentação Conceitual (Firenze Atemporal) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[340px] rounded-[28px] bg-firenze-texture p-3 shadow-editorial">
              <div className="relative aspect-[9/16] overflow-hidden rounded-[22px] bg-[#2B130A]">
                <video
                  src={SITE_CONFIG.VIDEOS.concept.src}
                  poster={SITE_CONFIG.VIDEOS.concept.poster}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-3 px-2 pb-1 text-center">
                <p className="font-display text-lg italic text-[#FAEDC3]">
                  {SITE_CONFIG.VIDEOS.concept.caption}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onOpenVideo?.({
                      type: 'video',
                      src: SITE_CONFIG.VIDEOS.concept.src,
                      title: SITE_CONFIG.VIDEOS.concept.title,
                    })
                  }
                  className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C27E35] hover:text-[#FAEDC3] transition-colors"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Expandir Apresentação
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bloco 2: 10 Diferenciais Construtivos Oficiais (Identidade Visual da Página 09) */}
      <div className="bg-firenze-texture py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C27E35]">
                Padrão Construtivo Mendes KLA
              </p>
              <h3 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-wide text-[#FAEDC3]">
                DIFERENCIAIS DO PROJETO
              </h3>
            </div>
            <p className="max-w-md text-sm text-[#FAEDC3]/80">
              Cada detalhe técnico foi projetado para unir conforto térmico, tecnologia de acesso e
              valorização patrimonial contínua.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {DIFERENCIAIS.map((item) => {
              const Icon = ICON_MAP[item.icon] || CheckCircle2;
              const tone = ACCENT_STYLES[item.accent] || ACCENT_STYLES.cream;
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border p-6 transition-transform duration-300 hover:-translate-y-1 ${tone}`}
                >
                  <Icon className="h-7 w-7 opacity-90" strokeWidth={1.6} />
                  <h4 className="mt-4 font-sans text-sm font-bold uppercase tracking-[0.06em] leading-snug">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed opacity-85">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bloco 3: Credibilidade Construtora Mendes KLA — 34 Anos (Página 66 do Book) */}
      <div className="bg-firenze-espresso py-16 lg:py-22 text-[#FFF9ED]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-[#FAEDC3]/15 shadow-editorial">
                <img
                  src="/images/renders/construtora-historia.jpg"
                  alt="Construtora Mendes KLA — Há 34 anos construindo histórias"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-4">
                <img
                  src={SITE_CONFIG.LOGOS.mendesLight}
                  alt="Logo Construtora Mendes KLA"
                  className="h-14 w-auto object-contain"
                />
                <div className="inline-flex items-center gap-2 rounded-full border border-[#C27E35]/50 bg-[#762809]/40 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAEDC3]">
                  <Award className="h-3.5 w-3.5 text-[#C27E35]" />
                  Desde {SITE_CONFIG.FOUNDED_YEAR}
                </div>
              </div>

              <h3 className="font-display text-4xl sm:text-5xl font-semibold leading-tight text-[#FAEDC3]">
                Há {SITE_CONFIG.YEARS_EXPERIENCE} anos construindo histórias.
              </h3>

              <p className="text-base leading-relaxed text-[#EDDED1]/90">
                Há mais de três décadas, a{' '}
                <strong className="text-[#FAEDC3]">Construtora Mendes KLA</strong> constrói
                confiança, solidez e legado em João Pessoa. Responsável por empreendimentos de
                destaque como o <strong>Edifício Firenze</strong> e o{' '}
                <strong>Edifício Madrid</strong>, a construtora une qualidade construtiva,
                responsabilidade técnica e atenção minuciosa a cada detalhe.
              </p>

              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
                {[
                  'Solidez comprovada desde 1991',
                  'Alto padrão de acabamento e entrega',
                  'Segurança patrimonial no Jardim Oceania',
                ].map((pillar) => (
                  <div
                    key={pillar}
                    className="flex items-start gap-2.5 rounded-xl border border-[#FAEDC3]/15 bg-[#FFF9ED]/5 p-3.5"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C27E35]" />
                    <span className="text-xs leading-relaxed text-[#FAEDC3]/90">{pillar}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
