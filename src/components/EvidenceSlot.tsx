import { useEffect, useRef, useState } from 'react';
import { EvidenceImageItem } from '../data/portfolioData';

interface EvidenceSlotProps {
  item: EvidenceImageItem;
  currentSrc: string | null;
  isCustom: boolean;
  onChangeImage: (fileName: string, dataUrl: string) => void;
  onRemoveImage: (fileName: string) => void;
  onRestoreImage: (fileName: string) => void;
}

export function EvidenceSlot({
  item,
  currentSrc,
  isCustom,
  onChangeImage,
  onRemoveImage,
  onRestoreImage,
}: EvidenceSlotProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        onChangeImage(item.fileName, reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const hasDefault = Boolean(item.src);
  const canRestore = isCustom || (hasDefault && !currentSrc);

  return (
    <>
      <figure
        className={`flex flex-col gap-3 break-inside-avoid ${
          !currentSrc ? 'print:hidden' : ''
        }`}
      >
        {currentSrc ? (
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Phóng to ${item.title}`}
            className="group relative w-full overflow-hidden rounded-sm border border-white/15 bg-neutral-950 text-left cursor-zoom-in transition-colors duration-200 hover:border-white/40"
          >
            <img
              src={currentSrc}
              alt={item.alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[620px] object-contain bg-white transition-transform duration-500 ease-out group-hover:scale-[1.015]"
            />
            <span className="print:hidden pointer-events-none absolute bottom-3 right-3 px-2.5 py-1 text-[11px] text-white/90 bg-black/75 border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              Nhấn để phóng to
            </span>
          </button>
        ) : (
          <div className="print:hidden relative w-full aspect-[16/10] overflow-hidden rounded-sm border border-dashed border-white/25 bg-white/[0.02] flex flex-col items-center justify-center p-6 text-center">
            <svg
              aria-hidden="true"
              className="w-8 h-8 text-white/35 mb-3"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
            >
              <rect x="3" y="4" width="18" height="16" rx="1" />
              <circle cx="8.5" cy="9.5" r="1.5" />
              <path d="M21 15l-5-5L5 20" />
            </svg>
            <p className="text-xs text-white/75 font-medium mb-1">
              {item.title}
            </p>
            <p className="font-mono text-[11px] text-white/45 break-all">
              {item.fileName}
            </p>
          </div>
        )}

        <figcaption className="space-y-1.5">
          <p className="text-sm font-medium text-white/95">{item.title}</p>
          <p className="text-xs leading-relaxed text-white/55">{item.caption}</p>

          <div className="print:hidden flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="text-white/80 underline underline-offset-4 hover:text-white transition-colors cursor-pointer"
            >
              {currentSrc ? 'Đổi ảnh' : 'Tải ảnh lên'}
            </button>
            {currentSrc && (
              <button
                type="button"
                onClick={() => onRemoveImage(item.fileName)}
                className="text-white/50 hover:text-white transition-colors cursor-pointer"
              >
                Xóa ảnh
              </button>
            )}
            {canRestore && (
              <button
                type="button"
                onClick={() => onRestoreImage(item.fileName)}
                className="text-white/50 hover:text-white transition-colors cursor-pointer"
              >
                Khôi phục ảnh gốc
              </button>
            )}
          </div>
        </figcaption>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
          aria-label={`Chọn ảnh cho ${item.title}`}
        />
      </figure>

      {lightboxOpen && currentSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8"
        >
          <div className="w-full max-w-6xl flex items-center justify-between gap-4 mb-4">
            <div className="min-w-0">
              <p className="text-sm sm:text-base font-medium text-white truncate">
                {item.title}
              </p>
              <p className="text-xs text-white/60 truncate">{item.caption}</p>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxOpen(false);
              }}
              aria-label="Đóng ảnh phóng to"
              className="px-4 py-2 text-xs text-white border border-white/25 hover:bg-white hover:text-black transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              Đóng (ESC)
            </button>
          </div>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-6xl w-full max-h-[82vh] flex items-center justify-center overflow-auto bg-neutral-950 border border-white/15 p-2 sm:p-4"
          >
            <img
              src={currentSrc}
              alt={item.alt}
              className="max-w-full max-h-[78vh] w-auto h-auto object-contain bg-white"
            />
          </div>
        </div>
      )}
    </>
  );
}
