import { useEffect, useRef, useState } from 'react';
import m5Ordeniza from '../assets/timelineimages/M5 - ORDENIZA.jpg';
import gvM4Ordeniza from '../assets/timelineimages/GV - M4 - ORDENIZA (1).jpg';

export type GalleryId = 'year-2' | 'year-4' | 'ojt-1' | 'ojt-2' | 'ojt-3';

type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
};

type Gallery = {
  title: string;
  modalHeading?: string;
  images: GalleryImage[];
};

const galleries: Record<GalleryId, Gallery> = {
  'year-2': {
    title: 'Year 2 · 2024',
    modalHeading: 'Photoshop Projects',
    images: [
      {
        src: m5Ordeniza,
        alt: 'Double-exposure portrait with a forest landscape overlay.',
        caption: 'M5 - ORDENIZA',
      },
      {
        src: gvM4Ordeniza,
        alt: 'Black-and-white typographic poster about talent and persistence.',
        caption: 'GV - M4 - ORDENIZA',
      },
    ],
  },
  'year-4': {
    title: 'Year 4 · OJT & Thesis',
    images: [],
  },
  'ojt-1': {
    title: 'OJT Post 1 · Welcome to the Corporate World',
    images: [],
  },
  'ojt-2': {
    title: 'OJT Post 2 · Networks and Systems',
    images: [],
  },
  'ojt-3': {
    title: 'OJT Post 3 · Backend API',
    images: [],
  },
};

export default function ViewSection({ galleryId }: { galleryId: GalleryId }) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const gallery = galleries[galleryId];
  const titleId = `gallery-title-${galleryId}`;

  const closeGallery = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(true)}
        className="rounded-lg border border-brand-DEFAULT px-4 py-2 text-sm font-semibold text-brand-DEFAULT transition-colors hover:bg-brand-DEFAULT hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-DEFAULT dark:border-brand-light dark:text-brand-light dark:hover:bg-brand-DEFAULT dark:hover:text-white"
      >
        View Images
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 p-4"
          onClick={closeGallery}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900 sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-DEFAULT dark:text-brand-light">
                  {gallery.title}
                </p>
                <h2 id={titleId} className="mt-2 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                  {gallery.modalHeading ?? 'Journey Photos'}
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeGallery}
                aria-label="Close image gallery"
                className="rounded-lg px-3 py-1 text-2xl leading-none text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-DEFAULT dark:hover:bg-slate-800 dark:hover:text-white"
              >
                &times;
              </button>
            </div>

            {gallery.images.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {gallery.images.map((image) => (
                  <figure
                    key={image.src}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800"
                  >
                    <img src={image.src} alt={image.alt} className="max-h-96 w-full object-contain" />
                    {image.caption && (
                      <figcaption className="p-3 text-sm text-slate-600 dark:text-slate-300">
                        {image.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            ) : (
              <p className="rounded-xl border border-dashed border-slate-300 px-5 py-12 text-center text-slate-600 dark:border-slate-700 dark:text-slate-400">
                No images have been added to this gallery yet.
              </p>
            )}
          </section>
        </div>
      )}
    </>
  );
}
