import { useCallback, useState } from 'react';
import { GALLERY_ITEMS } from '../data/siteData';
import Lightbox from './Lightbox';
import SectionHeading from './ui/SectionHeading';

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => setCurrentIndex(null), []);
  const handleChangeIndex = useCallback((index: number) => setCurrentIndex(index), []);

  return (
    <section id="fieldwork" className="bg-white py-20 sm:py-28">
      <div className="mx-auto w-[min(1240px,calc(100%-2rem))] sm:w-[min(1240px,calc(100%-3rem))]">
        <SectionHeading
          eyebrow="From the Field"
          title="Real crews. Real data. On the ground."
          description="Our specialists work directly on site — drilling boreholes, sampling soil and groundwater, measuring air quality and consulting host communities."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item, index) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`View larger photo: ${item.title}`}
              className="group relative aspect-[4/3.2] w-full cursor-zoom-in overflow-hidden rounded-3xl border border-navy-900/10 bg-slate-100 p-0 text-left sm:aspect-[4/3.7]"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                style={{ objectPosition: item.position }}
                className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent" />
              <span className="absolute inset-x-5 bottom-5 z-10 block text-white">
                <small className="mb-1 block text-[0.69rem] font-bold uppercase tracking-[0.12em] text-brandgreen-300">
                  {item.tag}
                </small>
                <strong className="font-heading text-base font-bold">{item.title}</strong>
              </span>
            </button>
          ))}
        </div>
      </div>

      <Lightbox
        items={GALLERY_ITEMS}
        currentIndex={currentIndex}
        onClose={handleClose}
        onChangeIndex={handleChangeIndex}
      />
    </section>
  );
}
