import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import augustImage1 from '../assets/viewimages/Image_August_1.jpg';
import augustImage2 from '../assets/viewimages/Image_August_2.jpg';
import septemberImage1 from '../assets/viewimages/Image_September_1.jpg';
import septemberImage2 from '../assets/viewimages/Image_September_2.jpg';
import octoberImage1 from '../assets/viewimages/Image_October_1.jpg';
import octoberImage2 from '../assets/viewimages/Image_October_2.jpg';
import octoberImage3 from '../assets/viewimages/Image_October_3.jpg';
import fourthYearThesis1 from '../assets/viewimages/4th_year_thesis_1.jpg';
import fourthYearThesis2 from '../assets/viewimages/4th_year_thesis_2.jpg';
import m5Ordeniza from '../assets/postimages/M5 - ORDENIZA.jpg';
import gvM4Ordeniza from '../assets/postimages/GV - M4 - ORDENIZA (1).jpg';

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
    images: [
      { src: fourthYearThesis1, alt: 'Fourth-year thesis image 1.' },
      { src: fourthYearThesis2, alt: 'Fourth-year thesis image 2.' },
    ],
  },
  'ojt-1': {
    title: 'OJT Post 1 · Welcome to the Corporate World',
    images: [
      { src: augustImage1, alt: 'August OJT Post 1 photo 1.' },
      { src: augustImage2, alt: 'August OJT Post 1 photo 2.' },
    ],
  },
  'ojt-2': {
    title: 'OJT Post 2 · Networks and Systems',
    images: [
      { src: septemberImage1, alt: 'September OJT Post 2 photo 1.' },
      { src: septemberImage2, alt: 'September OJT Post 2 photo 2.' },
    ],
  },
  'ojt-3': {
    title: 'OJT Post 3 · Backend API',
    images: [
      { src: octoberImage1, alt: 'October OJT Post 3 photo 1.' },
      { src: octoberImage2, alt: 'October OJT Post 3 photo 2.' },
      { src: octoberImage3, alt: 'October OJT Post 3 photo 3.' },
    ],
  },
};

export default function ViewSection({ galleryId }: { galleryId: GalleryId }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const imageTriggerRef = useRef<HTMLButtonElement>(null);
  const imageCloseButtonRef = useRef<HTMLButtonElement>(null);
  const gallery = galleries[galleryId];
  const selectedImage = selectedImageIndex === null ? null : gallery.images[selectedImageIndex] ?? null;
  const isImagePreviewOpen = selectedImage !== null;
  const titleId = `gallery-title-${galleryId}`;

  const closeGallery = () => {
    setIsOpen(false);
    setSelectedImageIndex(null);
    imageTriggerRef.current = null;
    triggerRef.current?.focus();
  };

  useEffect(() => {
    if (!isOpen) return;

    if (isImagePreviewOpen) {
      imageCloseButtonRef.current?.focus();
    } else if (imageTriggerRef.current) {
      imageTriggerRef.current.focus();
    } else {
      closeButtonRef.current?.focus();
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (isImagePreviewOpen) {
          setSelectedImageIndex(null);
        } else {
          setIsOpen(false);
          imageTriggerRef.current = null;
          triggerRef.current?.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isImagePreviewOpen]);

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
                {gallery.images.map((image, index) => (
                  <figure
                    key={image.src}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800"
                  >
                    <button
                      type="button"
                      onClick={(event) => {
                        imageTriggerRef.current = event.currentTarget;
                        setSelectedImageIndex(index);
                      }}
                      aria-label={`View full-size image: ${image.alt}`}
                      className="block w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-DEFAULT"
                    >
                      <img src={image.src} alt={image.alt} className="max-h-96 w-full object-contain" />
                    </button>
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

      {isOpen && selectedImage && createPortal(
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/95 p-4"
          onClick={() => setSelectedImageIndex(null)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label={`Full-size preview: ${selectedImage.alt}`}
            className="relative flex h-full w-full flex-col items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={imageCloseButtonRef}
              type="button"
              onClick={() => setSelectedImageIndex(null)}
              aria-label="Close full-size image"
              className="absolute right-0 top-0 z-10 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/40 bg-slate-950/75 px-4 py-2 text-sm font-semibold text-white shadow-lg backdrop-blur transition-colors hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <span aria-hidden="true" className="text-xl leading-none">&times;</span>
              <span>Exit</span>
            </button>
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-h-[calc(100vh-8rem)] max-w-[calc(100vw-2rem)] object-contain"
            />
            {gallery.images.length > 1 && selectedImageIndex !== null && (
              <div className="mt-4 flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedImageIndex((index) => index === null ? null : Math.max(0, index - 1))}
                  disabled={selectedImageIndex === 0}
                  className="min-h-11 min-w-20 rounded-full border border-white/40 bg-slate-950/75 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Prev
                </button>
                <span aria-live="polite" className="min-w-12 text-center text-sm font-medium text-white">
                  {selectedImageIndex + 1} / {gallery.images.length}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedImageIndex((index) => index === null ? null : Math.min(gallery.images.length - 1, index + 1))}
                  disabled={selectedImageIndex === gallery.images.length - 1}
                  className="min-h-11 min-w-20 rounded-full border border-white/40 bg-slate-950/75 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </section>
        </div>,
        document.body,
      )}
    </>
  );
}
