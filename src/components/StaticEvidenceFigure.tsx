import { useEffect, useState } from 'react';

interface StaticImageEntry {
  src: string;
  alt: string;
}

interface StaticEvidenceFigureProps {
  images: StaticImageEntry[];
  caption: string;
  lightCard?: boolean;
  stackedSeamless?: boolean;
  maxWidthClass?: string;
}

export function StaticEvidenceFigure({
  images,
  caption,
  lightCard = true,
  stackedSeamless = false,
  maxWidthClass = 'max-w-4xl',
}: StaticEvidenceFigureProps) {
  const [activeImage, setActiveImage] = useState<StaticImageEntry | null>(null);

  useEffect(() => {
    if (!activeImage) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveImage(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeImage]);

  return (
    <>
      <figure className={`space-y-3 ${maxWidthClass} break-inside-avoid`}>
        <div
          className={`w-full overflow-hidden rounded-lg border border-white/15 ${
            lightCard ? 'bg-white p-2 sm:p-4' : 'bg-neutral-950'
          }`}
        >
          <div
            className={`flex flex-col ${
              stackedSeamless ? 'gap-0 divide-y divide-neutral-200/70' : 'gap-4'
            }`}
          >
            {images.map((img) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setActiveImage(img)}
                aria-label={`Phóng to ${img.alt}`}
                className="group relative block w-full cursor-zoom-in text-left overflow-hidden bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="block w-full h-auto object-contain bg-white transition-transform duration-300 ease-out group-hover:scale-[1.008]"
                />
                <span className="print:hidden pointer-events-none absolute bottom-2.5 right-2.5 px-2.5 py-1 text-[11px] text-white/95 bg-black/75 border border-white/20 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  Nhấn để phóng to
                </span>
              </button>
            ))}
          </div>
        </div>

        <figcaption className="text-sm text-white/65 leading-relaxed">
          {caption}
        </figcaption>
      </figure>

      {activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.alt}
          onClick={() => setActiveImage(null)}
          className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8"
        >
          <div className="w-full max-w-6xl flex items-center justify-between gap-4 mb-4">
            <p className="text-sm sm:text-base font-medium text-white truncate">
              {activeImage.alt}
            </p>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveImage(null);
              }}
              aria-label="Đóng ảnh phóng to"
              className="px-4 py-2 text-xs text-white border border-white/25 hover:bg-white hover:text-black transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              Đóng (ESC)
            </button>
          </div>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-6xl w-full max-h-[84vh] overflow-auto bg-white border border-white/20 rounded-lg p-2 sm:p-4 flex items-center justify-center"
          >
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="max-w-full w-auto h-auto object-contain bg-white"
            />
          </div>
        </div>
      )}
    </>
  );
}
