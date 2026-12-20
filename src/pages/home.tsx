import { useEffect, useRef } from 'react';
import JourneyTimeline from '../components/JourneyTimeline';

export default function Home() {
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const background = backgroundRef.current;
    if (!background || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let pointerX = 0;
    let pointerY = 0;
    let frameId: number | null = null;

    const updateBackground = () => {
      if (frameId !== null) return;

      frameId = requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        background.style.setProperty('--parallax-far-y', `${scrollY * 0.12}px`);
        background.style.setProperty('--parallax-mid-y', `${scrollY * 0.22}px`);
        background.style.setProperty('--parallax-teal-x', `${pointerX * -28}px`);
        background.style.setProperty('--parallax-teal-y', `${pointerY * -22}px`);
        background.style.setProperty('--parallax-blue-x', `${pointerX * 38}px`);
        background.style.setProperty('--parallax-blue-y', `${pointerY * 30}px`);
        background.style.setProperty('--parallax-stars-x', `${pointerX * -14}px`);
        background.style.setProperty('--parallax-stars-y', `${pointerY * -10}px`);
        frameId = null;
      });
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
      updateBackground();
    };

    const resetPointer = () => {
      pointerX = 0;
      pointerY = 0;
      updateBackground();
    };

    window.addEventListener('scroll', updateBackground, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', resetPointer);
    updateBackground();

    return () => {
      window.removeEventListener('scroll', updateBackground);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', resetPointer);
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div className="home-page relative">
      <div ref={backgroundRef} className="home-parallax" aria-hidden="true">
        <span className="home-parallax__glow home-parallax__glow--teal" />
        <span className="home-parallax__glow home-parallax__glow--blue" />
        <span className="home-parallax__stars" />
        <svg className="home-parallax__mesh" viewBox="0 0 1440 760" preserveAspectRatio="xMidYMax slice">
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M0 520 130 408 245 488 370 350 505 482 640 338 780 462 930 316 1070 458 1215 344 1440 486" />
            <path d="M0 642 150 486 285 610 430 422 575 592 730 406 875 570 1030 398 1180 578 1335 432 1440 518" />
            <path d="M0 520 150 486 130 408 285 610 245 488 430 422 370 350 505 482 575 592 640 338 730 406 780 462 875 570 930 316 1030 398 1070 458 1180 578 1215 344 1335 432 1440 486 1440 518" />
            <path d="M130 408 285 610 370 350 430 422 505 482 640 338 575 592 730 406 780 462 930 316 875 570 1030 398 1070 458 1215 344 1180 578 1335 432" />
          </g>
        </svg>
      </div>

      <div className="home-content relative z-10 mx-auto max-w-6xl px-5 pb-24 pt-16 sm:px-8 sm:pt-20">
        <section id="journey-intro" className="home-hero mb-20 text-center scroll-mt-24">
          <p className="home-eyebrow">
            <span className="home-eyebrow__dot" />
            A computer science student’s field notes
          </p>
          <h1 className="home-hero__title">
            From freshman
            <br className="sm:hidden" /> to <span>OJT</span>
          </h1>
          <p className="home-hero__description">
            A reflective blog about the projects, challenges, and little wins that shaped my journey in computer science.
          </p>
          <div className="home-hero__actions">
            <a className="home-button home-button--primary" href="#journey-timeline">
              Follow my journey <span aria-hidden="true">↓</span>
            </a>
            <a className="home-button home-button--secondary" href="#journey-stories">
              Explore the stories <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="home-hero__meta">
            <span><span aria-hidden="true">✦</span> 4 years of learning</span>
            <span aria-hidden="true" className="home-hero__separator">·</span>
            <span>One story at a time</span>
          </div>
        </section>

        <JourneyTimeline />
      </div>
    </div>
  );
}
