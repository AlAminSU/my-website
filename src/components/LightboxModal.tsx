import { useEffect, useState } from 'react';
import { Film, Pause, Play, X } from 'lucide-react';
import type { PortfolioItem } from '../data/portfolio';
import { PortfolioArtwork } from './SectionVisuals';

export function LightboxModal({
  item,
  onClose,
}: {
  item: PortfolioItem | null;
  onClose: () => void;
}) {
  const [simPlaying, setSimPlaying] = useState(true);
  const [progress, setProgress] = useState(18);

  useEffect(() => {
    if (!item) return;
    setSimPlaying(true);
    setProgress(12);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  useEffect(() => {
    if (!item || !simPlaying || item.videoEmbedUrl || item.videoFileUrl) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 0.8));
    }, 120);
    return () => window.clearInterval(timer);
  }, [item, simPlaying]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#070B14] text-[#F2F5FA] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
          <div className="min-w-0">
            <h3 id="lightbox-title" className="truncate font-display text-lg font-semibold sm:text-xl">
              {item.title}
            </h3>
            <p className="mt-0.5 truncate text-xs text-[#A4B0C2]">
              {item.category} · {item.client} · {item.year} · {item.duration}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video preview"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:border-[#00A8FF] hover:text-[#00E5FF]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Video Player Area */}
        <div className="relative aspect-video w-full overflow-hidden bg-black">
          {item.videoEmbedUrl ? (
            <iframe
              src={`${item.videoEmbedUrl}?autoplay=1&rel=0`}
              title={item.title}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : item.videoFileUrl ? (
            <video src={item.videoFileUrl} controls autoPlay className="h-full w-full object-contain" />
          ) : (
            <div className="relative h-full w-full">
              {item.thumbnail ? (
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover transition-transform duration-700 ${
                    simPlaying ? 'scale-105' : 'scale-100'
                  }`}
                />
              ) : (
                <PortfolioArtwork variant={item.visualVariant || 'typography'} title={item.title} />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

              {/* Center Play / Pause toggle */}
              <button
                type="button"
                onClick={() => setSimPlaying((p) => !p)}
                aria-label={simPlaying ? 'Pause preview' : 'Play preview'}
                className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#00E5FF]/50 bg-[#05070D]/75 text-white backdrop-blur-md transition-transform hover:scale-105"
              >
                {simPlaying ? (
                  <Pause className="h-6 w-6 text-[#00E5FF]" />
                ) : (
                  <Play className="ml-0.5 h-6 w-6 text-[#00E5FF]" />
                )}
              </button>

              {/* Bottom player scrubber & customization note */}
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2.5 p-4 sm:p-5">
                <div className="flex items-center justify-between text-xs text-white/80">
                  <span className="inline-flex items-center gap-2">
                    <Film className="h-3.5 w-3.5 text-[#00E5FF]" />
                    Interactive preview — add your YouTube or Vimeo embed URL in portfolio data
                  </span>
                  <span className="tabular-nums text-white/70">{item.duration}</span>
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full bg-white/20">
                  <div
                    className="h-full bg-gradient-to-r from-[#00A8FF] to-[#00E5FF] transition-all duration-100"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Project Details */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/10 p-5 sm:flex-row sm:items-center sm:px-6">
          <p className="max-w-2xl text-sm leading-relaxed text-[#A4B0C2]">{item.summary}</p>
          <p className="shrink-0 text-xs font-medium text-[#00E5FF]">{item.tools}</p>
        </div>
      </div>
    </div>
  );
}
