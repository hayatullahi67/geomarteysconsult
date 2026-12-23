import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../types';

interface LightboxProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export default function Lightbox({ items, currentIndex, onClose, onChangeIndex }: LightboxProps) {
  useEffect(() => {
    if (currentIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onChangeIndex((currentIndex - 1 + items.length) % items.length);
      if (e.key === 'ArrowRight') onChangeIndex((currentIndex + 1) % items.length);
    };

    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [currentIndex, items.length, onClose, onChangeIndex]);

  if (currentIndex === null) return null;

  const item = items[currentIndex];
  const goPrev = () => onChangeIndex((currentIndex - 1 + items.length) % items.length);
  const goNext = () => onChangeIndex((currentIndex + 1) % items.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Fieldwork photo viewer"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-navy-950/90 p-4 backdrop-blur-md sm:p-6"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close photo viewer"
        className="fixed right-5 top-5 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white transition hover:bg-white/25"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="relative flex w-full max-w-[min(960px,94vw)] flex-col items-center px-0 sm:px-12">
        <img
          src={item.src}
          alt={item.caption}
          className="max-h-[74vh] w-auto max-w-full rounded-2xl object-contain shadow-deep"
        />
        <p className="mt-4 text-center font-heading text-base font-semibold text-white">{item.caption}</p>

        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous photo"
          className="absolute -left-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-navy-950/70 text-white transition hover:bg-white/20 sm:-left-14 sm:bg-white/15"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next photo"
          className="absolute -right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-navy-950/70 text-white transition hover:bg-white/20 sm:-right-14 sm:bg-white/15"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
