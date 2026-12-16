import React, { useMemo, useState } from 'react';
import {
  Search,
  SlidersHorizontal,
  BedDouble,
  Car,
  Compass,
  Maximize2,
  X,
  MessageCircle,
  Sparkles,
  Check,
  Building2,
  Layers,
  Waves,
  Sun,
  Wine,
  Utensils,
  ChefHat,
  Dumbbell,
  Coffee,
  Gamepad2,
  Baby,
  Smile,
  Briefcase,
  BookOpen,
  ShoppingCart,
  Package,
  PawPrint,
  Trees,
  Scissors,
  ShieldCheck,
  Bike,
  Zap,
  RotateCcw,
} from 'lucide-react';
import {
  PLANTAS,
  AREAS_LAZER_COMUNS,
  PAVIMENTOS_PLANTAS_GERAIS,
} from '../data/empreendimento';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../utils/whatsapp';

const AMENITY_ICONS = {
  Waves,
  Sun,
  Wine,
  Utensils,
  ChefHat,
  Sparkles,
  Dumbbell,
  Coffee,
  Gamepad2,
  Baby,
  Smile,
  Briefcase,
  BookOpen,
  Building2,
  ShoppingCart,
  Package,
  PawPrint,
  Trees,
  Scissors,
  ShieldCheck,
  Bike,
  Car,
  Zap,
};

const QUICK_SEARCH_CHIPS = [
  'Piscina',
  'Academia',
  'Espaço Gourmet',
  'Coworking',
  'Salão de Festas',
  'Brinquedoteca',
  'Pet Place',
  'Bicicletário',
  'Mini Market',
  '3 suítes',
  'Nascente',
  'Cobertura',
];

function normalizeText(str = '') {
  return String(str)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export default function SmartExplorer({ onOpenMedia }) {
  const [activeTab, setActiveTab] = useState('plantas'); // 'plantas' | 'lazer' | 'pavimentos'
  const [searchTerm, setSearchTerm] = useState('');

  // Filtros combináveis de Plantas & Garagem
  const [areaRange, setAreaRange] = useState('all');
  const [roomsFilter, setRoomsFilter] = useState('all');
  const [positionFilter, setPositionFilter] = useState('all');
  const [parkingFilter, setParkingFilter] = useState('all');

  // Filtros combináveis de Lazer & Áreas Comuns
  const [floorFilter, setFloorFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Modal detalhado da Planta
  const [selectedPlanta, setSelectedPlanta] = useState(null);

  const normalizedQuery = useMemo(() => normalizeText(searchTerm.trim()), [searchTerm]);

  // Filtragem em tempo real das Plantas
  const filteredPlantas = useMemo(() => {
    return PLANTAS.filter((p) => {
      if (areaRange === 'ate-65' && p.metragem > 65) return false;
      if (areaRange === '65-100' && (p.metragem <= 65 || p.metragem > 100)) return false;
      if (areaRange === '100-120' && (p.metragem <= 100 || p.metragem > 120)) return false;
      if (areaRange === 'cobertura' && p.metragem < 200) return false;

      if (roomsFilter === '2q' && p.quartos !== 2) return false;
      if (roomsFilter === '3q' && !(p.quartos === 3 && p.suites < 3)) return false;
      if (roomsFilter === '3s' && p.suites !== 3) return false;
      if (roomsFilter === '4s' && p.suites !== 4) return false;

      if (positionFilter !== 'all' && !p.posicaoTags.includes(positionFilter)) return false;

      if (parkingFilter !== 'all' && p.vagas !== Number(parkingFilter)) return false;

      if (normalizedQuery) {
        const haystack = normalizeText(
          [
            p.nome,
            p.codigo,
            p.metragemLabel,
            p.quartosLabel,
            p.vagasLabel,
            p.posicaoSolar,
            p.destaque,
            p.categoria,
            ...p.ambientes,
          ].join(' ')
        );
        if (!haystack.includes(normalizedQuery)) return false;
      }

      return true;
    });
  }, [areaRange, roomsFilter, positionFilter, parkingFilter, normalizedQuery]);

  // Categorias únicas de Lazer
  const leisureCategories = useMemo(
    () => Array.from(new Set(AREAS_LAZER_COMUNS.map((a) => a.categoria))),
    []
  );

  // Filtragem em tempo real das Áreas de Lazer & Comuns
  const filteredLazer = useMemo(() => {
    return AREAS_LAZER_COMUNS.filter((item) => {
      if (floorFilter !== 'all' && !item.pavimento.includes(floorFilter)) return false;
      if (categoryFilter !== 'all' && item.categoria !== categoryFilter) return false;

      if (normalizedQuery) {
        const haystack = normalizeText(
          [item.nome, item.pavimento, item.categoria, item.descricao, ...item.tags].join(' ')
        );
        if (!haystack.includes(normalizedQuery)) return false;
      }
      return true;
    });
  }, [floorFilter, categoryFilter, normalizedQuery]);

  const handleQuickChip = (chip) => {
    setSearchTerm(chip);
    const norm = normalizeText(chip);
    const isPlantaChip = ['3 suites', 'nascente', 'cobertura'].includes(norm);
    setActiveTab(isPlantaChip ? 'plantas' : 'lazer');
  };

  const resetAllFilters = () => {
    setSearchTerm('');
    setAreaRange('all');
    setRoomsFilter('all');
    setPositionFilter('all');
    setParkingFilter('all');
    setFloorFilter('all');
    setCategoryFilter('all');
  };

  const hasActiveFilters =
    searchTerm !== '' ||
    areaRange !== 'all' ||
    roomsFilter !== 'all' ||
    positionFilter !== 'all' ||
    parkingFilter !== 'all' ||
    floorFilter !== 'all' ||
    categoryFilter !== 'all';

  return (
    <section id="plantas" className="relative bg-[#FFF9ED] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C27E35]">
            Busca Inteligente · Plantas, Garagem e Lazer
          </span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#5E1409]">
            Encontre o Firenze ideal para você
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#2B130A]/75">
            Pesquise em tempo real por metragem, número de suítes, posição solar, vagas de garagem
            ou qualquer ambiente da área de lazer e áreas comuns extraídos do book oficial.
          </p>
        </div>

        {/* Painel de Pesquisa em Tempo Real + Abas + Filtros Combináveis */}
        <div className="mt-8 rounded-3xl border border-[#EDDED1] bg-[#F5F1E6] p-5 sm:p-7 shadow-editorial">
          {/* Barra de Busca Principal */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#762809]" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar por piscina, academia, coworking, pet place, 83 m², 3 suítes, nascente..."
                className="w-full rounded-2xl border border-[#762809]/20 bg-[#FFF9ED] py-3.5 pl-12 pr-10 text-sm text-[#2B130A] placeholder:text-[#2B130A]/45 focus:border-[#762809] focus:outline-none focus:ring-2 focus:ring-[#C27E35]/30"
                aria-label="Pesquisar plantas, vagas, lazer ou áreas comuns"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#2B130A]/50 hover:bg-[#EDDED1] hover:text-[#5E1409]"
                  aria-label="Limpar pesquisa"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Alternador de Abas */}
            <div className="inline-flex rounded-2xl bg-[#2B130A] p-1.5 shadow-inner">
              <button
                type="button"
                onClick={() => setActiveTab('plantas')}
                className={`rounded-xl px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-all ${
                  activeTab === 'plantas'
                    ? 'bg-[#C27E35] text-[#FFF9ED] shadow'
                    : 'text-[#FAEDC3]/75 hover:text-[#FAEDC3]'
                }`}
              >
                Plantas & Vagas ({filteredPlantas.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('lazer')}
                className={`rounded-xl px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-all ${
                  activeTab === 'lazer'
                    ? 'bg-[#C27E35] text-[#FFF9ED] shadow'
                    : 'text-[#FAEDC3]/75 hover:text-[#FAEDC3]'
                }`}
              >
                Lazer & Comuns ({filteredLazer.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('pavimentos')}
                className={`hidden sm:inline-block rounded-xl px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-all ${
                  activeTab === 'pavimentos'
                    ? 'bg-[#C27E35] text-[#FFF9ED] shadow'
                    : 'text-[#FAEDC3]/75 hover:text-[#FAEDC3]'
                }`}
              >
                Pavimentos ({PAVIMENTOS_PLANTAS_GERAIS.length})
              </button>
            </div>
          </div>

          {/* Chips de Busca Rápida */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#762809]/80 mr-1">
              Buscas populares:
            </span>
            {QUICK_SEARCH_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => handleQuickChip(chip)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                  normalizeText(searchTerm) === normalizeText(chip)
                    ? 'bg-[#762809] text-[#FAEDC3]'
                    : 'border border-[#762809]/20 bg-[#FFF9ED] text-[#5E1409] hover:border-[#C27E35] hover:bg-[#FAEDC3]/50'
                }`}
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Filtros Combináveis — Aba Plantas & Garagem */}
          {activeTab === 'plantas' && (
            <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[#762809]/15 pt-5 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5E1409]">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#C27E35]" />
                  Metragem (m²)
                </label>
                <select
                  value={areaRange}
                  onChange={(e) => setAreaRange(e.target.value)}
                  className="w-full rounded-xl border border-[#762809]/20 bg-[#FFF9ED] px-3.5 py-2.5 text-sm text-[#2B130A] focus:border-[#762809] focus:outline-none"
                >
                  <option value="all">Todas as metragens</option>
                  <option value="ate-65">Até 65 m² (59,35 e 63,12 m²)</option>
                  <option value="65-100">65 a 100 m² (83,07 m²)</option>
                  <option value="100-120">100 a 120 m² (109,76 e 109,99 m²)</option>
                  <option value="cobertura">Coberturas (280,64 a 281,41 m²)</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5E1409]">
                  <BedDouble className="h-3.5 w-3.5 text-[#C27E35]" />
                  Quartos / Suítes
                </label>
                <select
                  value={roomsFilter}
                  onChange={(e) => setRoomsFilter(e.target.value)}
                  className="w-full rounded-xl border border-[#762809]/20 bg-[#FFF9ED] px-3.5 py-2.5 text-sm text-[#2B130A] focus:border-[#762809] focus:outline-none"
                >
                  <option value="all">Todas as configurações</option>
                  <option value="2q">2 quartos (1 suíte)</option>
                  <option value="3q">3 quartos (1 suíte · personalizável)</option>
                  <option value="3s">3 suítes plenas</option>
                  <option value="4s">4 suítes (Cobertura)</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5E1409]">
                  <Compass className="h-3.5 w-3.5 text-[#C27E35]" />
                  Posição Solar
                </label>
                <select
                  value={positionFilter}
                  onChange={(e) => setPositionFilter(e.target.value)}
                  className="w-full rounded-xl border border-[#762809]/20 bg-[#FFF9ED] px-3.5 py-2.5 text-sm text-[#2B130A] focus:border-[#762809] focus:outline-none"
                >
                  <option value="all">Todas as posições</option>
                  <option value="Nascente">Nascente (Frente Leste)</option>
                  <option value="Sul">Sul</option>
                  <option value="Norte">Norte</option>
                  <option value="Poente">Poente</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5E1409]">
                  <Car className="h-3.5 w-3.5 text-[#C27E35]" />
                  Vagas de Garagem
                </label>
                <select
                  value={parkingFilter}
                  onChange={(e) => setParkingFilter(e.target.value)}
                  className="w-full rounded-xl border border-[#762809]/20 bg-[#FFF9ED] px-3.5 py-2.5 text-sm text-[#2B130A] focus:border-[#762809] focus:outline-none"
                >
                  <option value="all">Todas as vagas</option>
                  <option value="1">1 vaga de garagem</option>
                  <option value="2">2 vagas de garagem</option>
                  <option value="4">4 vagas de garagem (Cobertura)</option>
                </select>
              </div>
            </div>
          )}

          {/* Filtros Combináveis — Aba Lazer & Áreas Comuns */}
          {activeTab === 'lazer' && (
            <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[#762809]/15 pt-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5E1409]">
                  <Layers className="h-3.5 w-3.5 text-[#C27E35]" />
                  Pavimento
                </label>
                <div className="flex flex-wrap gap-2">
                  {['all', 'Mezanino', 'Térreo', 'Semisubsolo'].map((floor) => (
                    <button
                      key={floor}
                      type="button"
                      onClick={() => setFloorFilter(floor)}
                      className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                        floorFilter === floor
                          ? 'bg-[#762809] text-[#FAEDC3]'
                          : 'border border-[#762809]/20 bg-[#FFF9ED] text-[#5E1409] hover:border-[#C27E35]'
                      }`}
                    >
                      {floor === 'all' ? 'Todos os pavimentos' : floor}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5E1409]">
                  <Sparkles className="h-3.5 w-3.5 text-[#C27E35]" />
                  Categoria
                </label>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="w-full rounded-xl border border-[#762809]/20 bg-[#FFF9ED] px-3.5 py-2 text-sm text-[#2B130A] focus:border-[#762809] focus:outline-none"
                >
                  <option value="all">Todas as categorias</option>
                  {leisureCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {hasActiveFilters && (
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#762809] hover:text-[#5E1409]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Limpar todos os filtros
              </button>
            </div>
          )}
        </div>

        {/* RESULTADOS: ABA PLANTAS & GARAGEM */}
        {activeTab === 'plantas' && (
          <div className="mt-10">
            {filteredPlantas.length === 0 ? (
              <div className="rounded-3xl border border-[#EDDED1] bg-[#F5F1E6] p-12 text-center">
                <p className="font-display text-2xl text-[#5E1409]">
                  Nenhuma planta encontrada com essa combinação de filtros.
                </p>
                <p className="mt-2 text-sm text-[#2B130A]/70">
                  Experimente limpar os filtros ou falar com nossa equipe para conferir opções de
                  plantas personalizáveis.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-5 rounded-full bg-[#762809] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAEDC3]"
                >
                  Ver Todas as Plantas
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredPlantas.map((planta) => (
                  <article
                    key={planta.id}
                    className={`group flex flex-col overflow-hidden rounded-3xl border bg-[#FFF9ED] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial ${
                      planta.categoria === 'Cobertura'
                        ? 'border-[#C27E35] md:col-span-2 lg:col-span-3 lg:flex-row'
                        : 'border-[#EDDED1]'
                    }`}
                  >
                    {/* Preview da Planta Baixa Real */}
                    <div
                      className={`relative overflow-hidden bg-[#F5F1E6] ${
                        planta.categoria === 'Cobertura'
                          ? 'lg:w-1/2 aspect-[16/10] lg:aspect-auto'
                          : 'aspect-[16/10]'
                      }`}
                    >
                      <img
                        src={planta.imagem}
                        alt={planta.nome}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-1.5">
                        <span className="rounded-full bg-[#5E1409] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#FAEDC3]">
                          {planta.codigo}
                        </span>
                        <span className="rounded-full bg-[#1E3226] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#FAEDC3]">
                          {planta.vagasLabel}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedPlanta(planta)}
                        className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#FFF9ED]/95 px-3.5 py-1.5 text-[11px] font-semibold text-[#5E1409] shadow transition-transform hover:scale-105"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                        Ver Detalhes
                      </button>
                    </div>

                    {/* Informações Técnicas da Planta */}
                    <div
                      className={`flex flex-1 flex-col justify-between p-6 ${
                        planta.categoria === 'Cobertura' ? 'lg:p-8' : ''
                      }`}
                    >
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-display text-3xl sm:text-4xl font-semibold text-[#762809]">
                            {planta.metragemLabel}
                          </span>
                          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C27E35]">
                            {planta.categoria}
                          </span>
                        </div>

                        <p className="mt-1 text-sm font-semibold text-[#2B130A]">
                          {planta.destaque}
                        </p>
                        <p className="mt-0.5 text-xs text-[#2B130A]/60">{planta.andares}</p>

                        {/* Badges Técnicos */}
                        <div className="mt-4 grid grid-cols-1 gap-2 border-y border-[#EDDED1] py-3.5 text-xs text-[#2B130A]/85">
                          <div className="flex items-center gap-2">
                            <BedDouble className="h-4 w-4 shrink-0 text-[#C27E35]" />
                            <span>{planta.quartosLabel}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Car className="h-4 w-4 shrink-0 text-[#C27E35]" />
                            <span>
                              <strong>{planta.vagasLabel}</strong>
                              {planta.vagasObs ? ` · ${planta.vagasObs}` : ''}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Compass className="h-4 w-4 shrink-0 text-[#C27E35]" />
                            <span>Posição solar: {planta.posicaoSolar}</span>
                          </div>
                        </div>
                      </div>

                      {/* Ações */}
                      <div className="mt-5 flex flex-wrap gap-2.5">
                        <button
                          type="button"
                          onClick={() => setSelectedPlanta(planta)}
                          className="flex-1 rounded-full border border-[#762809]/30 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#5E1409] transition-colors hover:bg-[#F5F1E6]"
                        >
                          Planta Detalhada
                        </button>
                        <a
                          href={buildWhatsAppUrl(WHATSAPP_MESSAGES.planta(planta))}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#762809] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#FAEDC3] transition-colors hover:bg-[#5E1409]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          Consultar
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* RESULTADOS: ABA LAZER & ÁREAS COMUNS */}
        {activeTab === 'lazer' && (
          <div className="mt-10">
            {filteredLazer.length === 0 ? (
              <div className="rounded-3xl border border-[#EDDED1] bg-[#F5F1E6] p-12 text-center">
                <p className="font-display text-2xl text-[#5E1409]">
                  Nenhum ambiente encontrado para &ldquo;{searchTerm}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-4 rounded-full bg-[#762809] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAEDC3]"
                >
                  Mostrar Todas as 23 Áreas
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredLazer.map((item) => {
                  const Icon = AMENITY_ICONS[item.icon] || Sparkles;
                  return (
                    <article
                      key={item.id}
                      className="group flex flex-col overflow-hidden rounded-3xl border border-[#EDDED1] bg-[#FFF9ED] transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          onOpenMedia?.({
                            type: 'image',
                            src: item.imagem,
                            title: `${item.nome} — ${item.pavimento}`,
                          })
                        }
                        className="relative aspect-[16/10] w-full overflow-hidden bg-[#2B130A] text-left"
                      >
                        <img
                          src={item.imagem}
                          alt={item.nome}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#2B130A]/75 via-transparent to-transparent" />
                        <span className="absolute left-3.5 top-3.5 rounded-full bg-[#2B130A]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FAEDC3] backdrop-blur-sm">
                          {item.pavimento}
                        </span>
                        <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF9ED]/90 text-[#5E1409] opacity-90 group-hover:scale-110 transition-transform">
                          <Maximize2 className="h-3.5 w-3.5" />
                        </span>
                      </button>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F5F1E6] text-[#762809]">
                              <Icon className="h-4 w-4" />
                            </span>
                            <div>
                              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C27E35]">
                                {item.categoria}
                              </p>
                              <h3 className="font-display text-xl font-semibold text-[#5E1409] leading-tight">
                                {item.nome}
                              </h3>
                            </div>
                          </div>
                          <p className="mt-3 text-xs leading-relaxed text-[#2B130A]/75">
                            {item.descricao}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-[#EDDED1] flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() =>
                              onOpenMedia?.({
                                type: 'image',
                                src: item.imagem,
                                title: `${item.nome} — ${item.pavimento}`,
                              })
                            }
                            className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#762809] hover:text-[#5E1409]"
                          >
                            Ampliar Perspectiva
                          </button>
                          <a
                            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.lazerItem(item))}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1E3226] hover:text-[#C27E35]"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            Saber mais
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* RESULTADOS: ABA PLANTAS GERAIS DOS PAVIMENTOS & GARAGENS */}
        {activeTab === 'pavimentos' && (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PAVIMENTOS_PLANTAS_GERAIS.map((pav) => (
              <button
                key={pav.id}
                type="button"
                onClick={() =>
                  onOpenMedia?.({
                    type: 'image',
                    src: pav.imagem,
                    title: `${pav.titulo} — ${pav.subtitulo}`,
                  })
                }
                className="group overflow-hidden rounded-3xl border border-[#EDDED1] bg-[#FFF9ED] text-left transition-all hover:-translate-y-1 hover:shadow-editorial"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#F5F1E6]">
                  <img
                    src={pav.imagem}
                    alt={pav.titulo}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF9ED] text-[#5E1409] shadow">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-2xl font-semibold text-[#5E1409]">
                    {pav.titulo}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#2B130A]/75">
                    {pav.subtitulo}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* MODAL DETALHADO DA PLANTA SELECIONADA */}
      {selectedPlanta && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B130A]/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPlanta.nome}
          onClick={() => setSelectedPlanta(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-[#FAEDC3]/20 bg-[#FFF9ED] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Topo do Modal */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#EDDED1] bg-[#FFF9ED]/95 px-6 py-4 backdrop-blur">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C27E35]">
                  {selectedPlanta.codigo} · {selectedPlanta.andares}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#5E1409]">
                  {selectedPlanta.nome}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPlanta(null)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EDDED1] bg-[#F5F1E6] text-[#5E1409] hover:bg-[#762809] hover:text-[#FAEDC3]"
                aria-label="Fechar detalhes da planta"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-12">
              {/* Planta em Alta Definição */}
              <div className="lg:col-span-7 space-y-3">
                <div className="overflow-hidden rounded-2xl border border-[#EDDED1] bg-[#F5F1E6]">
                  <img
                    src={selectedPlanta.imagem}
                    alt={selectedPlanta.nome}
                    className="w-full h-auto object-contain"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenMedia?.({
                        type: 'image',
                        src: selectedPlanta.imagem,
                        title: selectedPlanta.nome,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#762809]/25 px-3.5 py-1.5 text-xs font-semibold text-[#5E1409] hover:bg-[#F5F1E6]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    Abrir em Tela Cheia
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenMedia?.({
                        type: 'image',
                        src: '/images/plantas/pav-semisubsolo.jpg',
                        title: 'Mapa de Garagem — Pavimento Semisubsolo',
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#762809]/25 px-3.5 py-1.5 text-xs font-semibold text-[#5E1409] hover:bg-[#F5F1E6]"
                  >
                    <Car className="h-3.5 w-3.5" />
                    Ver Garagem Semisubsolo
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenMedia?.({
                        type: 'image',
                        src: '/images/plantas/pav-terreo.jpg',
                        title: 'Mapa de Garagem — Pavimento Térreo',
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#762809]/25 px-3.5 py-1.5 text-xs font-semibold text-[#5E1409] hover:bg-[#F5F1E6]"
                  >
                    <Car className="h-3.5 w-3.5" />
                    Ver Garagem Térreo
                  </button>
                </div>
              </div>

              {/* Ficha Técnica e CTA Contextual */}
              <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[#F5F1E6] p-6">
                <div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-[#FFF9ED] p-3 border border-[#EDDED1]">
                      <p className="text-[10px] uppercase tracking-[0.14em] text-[#C27E35] font-semibold">
                        Área Privativa
                      </p>
                      <p className="font-display text-2xl font-semibold text-[#5E1409]">
                        {selectedPlanta.metragemLabel}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#FFF9ED] p-3 border border-[#EDDED1]">
                      <p className="text-[10px] uppercase tracking-[0.14em] text-[#C27E35] font-semibold">
                        Garagem
                      </p>
                      <p className="font-display text-2xl font-semibold text-[#5E1409]">
                        {selectedPlanta.vagas} {selectedPlanta.vagas > 1 ? 'vagas' : 'vaga'}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 rounded-xl bg-[#FFF9ED] p-3.5 border border-[#EDDED1] text-xs space-y-1.5">
                    <p>
                      <strong className="text-[#5E1409]">Configuração:</strong>{' '}
                      {selectedPlanta.quartosLabel}
                    </p>
                    <p>
                      <strong className="text-[#5E1409]">Posição Solar:</strong>{' '}
                      {selectedPlanta.posicaoSolar}
                    </p>
                  </div>

                  <h4 className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-[#762809]">
                    Ambientes desta Planta
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {selectedPlanta.ambientes.map((amb) => (
                      <li key={amb} className="flex items-start gap-2 text-xs text-[#2B130A]/85">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E3226]" />
                        <span>{amb}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 space-y-2.5">
                  <a
                    href={buildWhatsAppUrl(WHATSAPP_MESSAGES.planta(selectedPlanta))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#762809] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#FAEDC3] shadow-lg transition-all hover:bg-[#5E1409]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Tenho interesse nesta planta
                  </a>
                  <p className="text-center text-[11px] text-[#2B130A]/60">
                    A mensagem já envia automaticamente o código e metragem desta unidade.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
