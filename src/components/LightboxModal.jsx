import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export default function LightboxModal({ media, onClose }) {
  useEffect(() => {
    if (!media) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [media, onClose]);

  if (!media) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B130A]/92 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={media.title || 'Visualização em tela cheia'}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#FAEDC3]/20 bg-[#1a0b06] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#FAEDC3]/15 px-5 py-3.5">
          <p className="truncate font-display text-lg sm:text-xl text-[#FAEDC3]">
            {media.title || 'Residencial Firenze'}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#FAEDC3]/25 text-[#FAEDC3] hover:bg-[#762809]"
            aria-label="Fechar visualização"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-1 items-center justify-center overflow-auto p-3 sm:p-5 bg-[#120704]">
          {media.type === 'image' && (
            <img
              src={media.src}
              alt={media.title || 'Imagem Residencial Firenze'}
              className="max-h-[78vh] w-auto max-w-full rounded-xl object-contain"
            />
          )}

          {media.type === 'video' && (
            <video
              src={media.src}
              controls
              autoPlay
              playsInline
              className="max-h-[78vh] w-auto max-w-full rounded-xl bg-black"
            />
          )}

          {media.type === 'drive-video' && (
            <iframe
              src={media.src}
              title={media.title || 'Vídeo da Obra — Residencial Firenze'}
              allow="autoplay; fullscreen"
              allowFullScreen
              className="aspect-video w-full max-w-4xl rounded-xl border-0 bg-black"
            />
          )}
        </div>
      </div>
    </div>
  );
}
