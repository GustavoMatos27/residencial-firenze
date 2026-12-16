import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  HardHat,
  RefreshCw,
  Image as ImageIcon,
  Film,
  Calendar,
  ExternalLink,
  Play,
  CheckCircle2,
  Clock,
  FolderOpen,
  MessageCircle,
} from 'lucide-react';
import { SITE_CONFIG, calculateOverallProgress } from '../config/site.config';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../utils/whatsapp';

export default function ObraProgressSection({ onOpenMedia }) {
  const [driveData, setDriveData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [syncSource, setSyncSource] = useState('carregando');
  const [mediaFilter, setMediaFilter] = useState('all'); // 'all' | 'image' | 'video'

  const overallProgress = useMemo(
    () => calculateOverallProgress(SITE_CONFIG.OBRA_PROGRESS),
    []
  );

  const loadDriveGallery = useCallback(async (forceLive = false) => {
    setLoading(true);
    try {
      // 1) Tenta primeiro a Netlify Function em tempo real (/api/obra-drive)
      const liveUrl = `${SITE_CONFIG.DRIVE_SYNC_ENDPOINT}${forceLive ? `?t=${Date.now()}` : ''}`;
      const liveRes = await fetch(liveUrl, { headers: { Accept: 'application/json' } });

      if (liveRes.ok) {
        const contentType = liveRes.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
          const json = await liveRes.json();
          if (json && Array.isArray(json.groups)) {
            setDriveData(json);
            setSyncSource(json.sourceMode || 'live-netlify');
            setLoading(false);
            return;
          }
        }
      }
    } catch {
      // Fallback automático para obra-data.json estático
    }

    try {
      // 2) Fallback estático gerado via scripts/update-drive.js + GitHub Actions
      const staticRes = await fetch(`${SITE_CONFIG.DRIVE_STATIC_FALLBACK}?t=${Date.now()}`);
      if (staticRes.ok) {
        const json = await staticRes.json();
        setDriveData(json);
        setSyncSource('static-json');
      }
    } catch {
      setDriveData({
        folderUrl: SITE_CONFIG.GOOGLE_DRIVE_FOLDER_URL,
        totalItems: 0,
        totalPhotos: 0,
        totalVideos: 0,
        groups: [],
        items: [],
      });
      setSyncSource('offline');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDriveGallery(false);
  }, [loadDriveGallery]);

  const filteredGroups = useMemo(() => {
    if (!driveData?.groups) return [];
    return driveData.groups
      .map((group) => ({
        ...group,
        items:
          mediaFilter === 'all'
            ? group.items
            : group.items.filter((i) => i.type === mediaFilter),
      }))
      .filter((group) => group.items.length > 0);
  }, [driveData, mediaFilter]);

  const formattedSyncTime = useMemo(() => {
    if (!driveData?.syncedAt) return null;
    try {
      return new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(driveData.syncedAt));
    } catch {
      return null;
    }
  }, [driveData]);

  return (
    <section id="obra" className="bg-[#F5F1E6] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#C27E35]">
              <HardHat className="h-4 w-4" />
              Transparência Construtora Mendes KLA
            </span>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#5E1409]">
              Acompanhamento de Obra
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#2B130A]/75">
              Acompanhe em tempo real o avanço de cada etapa construtiva do Residencial Firenze e
              confira nossa galeria cronológica sincronizada automaticamente com o Google Drive.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1E3226]/25 bg-[#1E3226] px-4 py-2 text-xs font-semibold text-[#FAEDC3]">
              <Clock className="h-3.5 w-3.5 text-[#C27E35]" />
              {SITE_CONFIG.OBRA_STAGE_LABEL} · {SITE_CONFIG.OBRA_LAST_UPDATE}
            </span>
          </div>
        </div>

        {/* Card de Progresso Geral + Linha do Tempo por Etapas */}
        <div className="mt-10 rounded-3xl border border-[#EDDED1] bg-[#FFF9ED] p-6 sm:p-8 shadow-editorial">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C27E35]">
                Evolução Física Consolidada
              </p>
              <h3 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#5E1409]">
                Progresso Geral da Obra
              </h3>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-5xl font-bold text-[#762809]">
                {overallProgress}%
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2B130A]/60">
                concluído
              </span>
            </div>
          </div>

          {/* Barra Principal */}
          <div className="mt-5 h-4 w-full overflow-hidden rounded-full bg-[#EDDED1]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#5E1409] via-[#762809] to-[#C27E35] transition-all duration-1000"
              style={{ width: `${overallProgress}%` }}
              role="progressbar"
              aria-valuenow={overallProgress}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>

          {/* 5 Etapas Oficiais */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SITE_CONFIG.OBRA_PROGRESS.map((stage, idx) => {
              const done = stage.percent >= 100;
              const active = stage.percent > 0 && stage.percent < 100;
              return (
                <div
                  key={stage.id}
                  className={`relative rounded-2xl border p-4 transition-all ${
                    done
                      ? 'border-[#1E3226]/30 bg-[#1E3226]/5'
                      : active
                      ? 'border-[#C27E35] bg-[#FAEDC3]/30 shadow-sm'
                      : 'border-[#EDDED1] bg-[#F5F1E6]/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#762809]/70">
                      Etapa 0{idx + 1}
                    </span>
                    {done ? (
                      <CheckCircle2 className="h-4 w-4 text-[#1E3226]" />
                    ) : (
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${
                          active ? 'bg-[#C27E35] animate-pulse' : 'bg-[#2B130A]/20'
                        }`}
                      />
                    )}
                  </div>

                  <h4 className="mt-2 font-display text-2xl font-semibold text-[#5E1409]">
                    {stage.name}
                  </h4>

                  <div className="mt-2 flex items-center justify-between text-xs font-bold text-[#762809]">
                    <span>{done ? 'Concluída' : active ? 'Em execução' : 'Programada'}</span>
                    <span>{stage.percent}%</span>
                  </div>

                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#EDDED1]">
                    <div
                      className={`h-full rounded-full ${
                        done ? 'bg-[#1E3226]' : 'bg-[#C27E35]'
                      }`}
                      style={{ width: `${stage.percent}%` }}
                    />
                  </div>

                  <p className="mt-3 text-[11px] leading-relaxed text-[#2B130A]/70">
                    {stage.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* GALERIA CRONOLÓGICA SINCRONIZADA COM O GOOGLE DRIVE */}
        <div className="mt-14">
          <div className="flex flex-col justify-between gap-4 border-b border-[#762809]/15 pb-5 sm:flex-row sm:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-display text-3xl font-semibold text-[#5E1409]">
                  Galeria Cronológica da Obra
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1E3226]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#1E3226]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1E3226]" />
                  Sincronização Automática Google Drive
                </span>
              </div>
              <p className="mt-1 text-xs text-[#2B130A]/65">
                {driveData?.totalItems
                  ? `${driveData.totalPhotos} fotos e ${driveData.totalVideos} vídeos agrupados por mês/ano`
                  : 'Conectado à pasta pública oficial "Acompanhamento de obra Firenze"'}
                {formattedSyncTime ? ` · Última verificação: ${formattedSyncTime}` : ''}
                {syncSource ? ` (${syncSource})` : ''}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Filtro Fotos / Vídeos */}
              <div className="inline-flex rounded-full border border-[#762809]/20 bg-[#FFF9ED] p-1">
                {[
                  { id: 'all', label: 'Todos' },
                  { id: 'image', label: 'Fotos' },
                  { id: 'video', label: 'Vídeos' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMediaFilter(tab.id)}
                    className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all ${
                      mediaFilter === tab.id
                        ? 'bg-[#762809] text-[#FAEDC3]'
                        : 'text-[#5E1409] hover:bg-[#F5F1E6]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => loadDriveGallery(true)}
                disabled={loading}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#762809]/25 bg-[#FFF9ED] px-3.5 py-2 text-xs font-semibold text-[#5E1409] transition-colors hover:bg-[#762809] hover:text-[#FAEDC3] disabled:opacity-50"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
                Atualizar
              </button>

              <a
                href={SITE_CONFIG.GOOGLE_DRIVE_FOLDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#2B130A] px-3.5 py-2 text-xs font-semibold text-[#FAEDC3] hover:bg-[#5E1409]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Abrir Pasta Drive
              </a>
            </div>
          </div>

          {/* Estado: Carregando */}
          {loading && (
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="aspect-[4/3] animate-pulse rounded-2xl bg-[#EDDED1]"
                />
              ))}
            </div>
          )}

          {/* Estado: Pasta Conectada mas ainda sem arquivos enviados */}
          {!loading && filteredGroups.length === 0 && (
            <div className="mt-8 rounded-3xl border border-dashed border-[#762809]/30 bg-[#FFF9ED] p-8 sm:p-12 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F5F1E6] text-[#762809]">
                <FolderOpen className="h-7 w-7" />
              </div>
              <h4 className="mt-4 font-display text-3xl font-semibold text-[#5E1409]">
                Pasta do Google Drive Conectada e Pronta
              </h4>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#2B130A]/75">
                Assim que novas fotos (<code>.jpg</code>, <code>.png</code>, <code>.webp</code>) ou
                vídeos (<code>.mp4</code>, <code>.mov</code>) forem adicionados à pasta pública{' '}
                <strong>Acompanhamento de obra Firenze</strong> (ou em subpastas mensais como{' '}
                <code>2026-12 - Fundação</code>), eles aparecerão automaticamente aqui em ordem
                cronológica.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.obra())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#762809] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAEDC3] hover:bg-[#5E1409]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Receber Relatório da Obra no WhatsApp
                </a>
                <a
                  href={SITE_CONFIG.GOOGLE_DRIVE_FOLDER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#762809]/30 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#5E1409] hover:bg-[#F5F1E6]"
                >
                  <ExternalLink className="h-4 w-4" />
                  Acessar Pasta no Google Drive
                </a>
              </div>
            </div>
          )}

          {/* Estado: Galeria Cronológica Populada do Google Drive */}
          {!loading && filteredGroups.length > 0 && (
            <div className="mt-8 space-y-10">
              {filteredGroups.map((group) => (
                <div key={group.id} className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#5E1409] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#FAEDC3]">
                      <Calendar className="h-3.5 w-3.5 text-[#C27E35]" />
                      {group.monthLabel}
                    </span>
                    <span className="rounded-full border border-[#762809]/25 bg-[#FFF9ED] px-3.5 py-1 text-xs font-semibold text-[#762809]">
                      {group.stage}
                    </span>
                    <span className="text-xs text-[#2B130A]/55">
                      {group.items.length}{' '}
                      {group.items.length === 1 ? 'registro' : 'registros'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {group.items.map((item) => {
                      const isVideo = item.type === 'video';
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() =>
                            onOpenMedia?.({
                              type: isVideo ? 'drive-video' : 'image',
                              src: item.url,
                              title: `${item.name} · ${group.monthLabel} (${group.stage})`,
                            })
                          }
                          className="group relative overflow-hidden rounded-2xl border border-[#EDDED1] bg-[#2B130A] aspect-[4/3] text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-editorial"
                        >
                          <img
                            src={item.thumbnailUrl}
                            alt={item.name}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#2B130A]/85 via-transparent to-transparent" />

                          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#2B130A]/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FAEDC3] backdrop-blur-sm">
                            {isVideo ? (
                              <>
                                <Film className="h-3 w-3 text-[#C27E35]" />
                                Vídeo
                              </>
                            ) : (
                              <>
                                <ImageIcon className="h-3 w-3 text-[#C27E35]" />
                                Foto
                              </>
                            )}
                          </span>

                          {isVideo && (
                            <span className="absolute inset-0 flex items-center justify-center">
                              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FAEDC3]/95 text-[#5E1409] shadow-xl transition-transform group-hover:scale-110">
                                <Play className="h-5 w-5 fill-current ml-0.5" />
                              </span>
                            </span>
                          )}

                          <div className="absolute bottom-3 left-3 right-3">
                            <p className="truncate text-xs font-semibold text-[#FFF9ED]">
                              {item.name}
                            </p>
                            <p className="text-[10px] text-[#FAEDC3]/75">{group.stage}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
