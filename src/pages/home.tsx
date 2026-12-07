import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { posts, type Post } from '../data/posts';
import ViewSection, { type GalleryId } from '../data/viewsection';

type JourneyMilestone = {
  period: string;
  title: string;
  detail: string;
  highlights: string[];
  icon: string;
  galleryId?: GalleryId;
  postId?: string;
};

const journeyTimeline: JourneyMilestone[] = [
  {
    period: '1st Year · 2023–2024',
    title: 'Learning to think in code',
    detail: 'Started with Python, then created Java calculator, login, and cashier applications in BlueJ before exploring C++, CSS, and the AISAT website.',
    highlights: ['Python', 'Java', 'BlueJ', 'C++', 'First website'],
    icon: '</>',
    postId: 'year-1',
  },
  {
    period: '2nd Year · 2024–2025',
    title: 'Exploring systems and hardware',
    detail: 'Studied algorithms, Visual Basic, PHP, and Linux, then moved from software into hardware assembly and visual design.',
    highlights: ['Algorithms', 'Visual Basic', 'PHP', 'Hardware', 'Photoshop'],
    icon: '▦',
    postId: 'year-2',
  },
  {
    period: '3rd Year · 2025–2026',
    title: 'Connecting the web and its infrastructure',
    detail: 'Worked with internet fundamentals, modeled a 3D monitor in Blender, used MS Access and VMware, and built a team website as a frontend developer.',
    highlights: ['Networking', 'VMware', 'MS Access', 'Frontend', 'Blender'],
    icon: '⌘',
    postId: 'year-3',
  },
  {
    period: '4th Year · 2026–2027',
    title: 'Bringing classroom learning into practice',
    detail: 'Began a 500-hour OJT at Melanars Lending Corporation while developing a thesis on heritage artifact monitoring.',
    highlights: ['500-hour OJT', 'Thesis'],
    icon: '✳',
    galleryId: 'year-4',
    postId: 'year-4',
  },
  {
    period: 'OJT Post 1 · August 2026',
    title: 'Welcome to the corporate world',
    detail: 'Learned about Melanars Lending Corporation’s (MLC) infrastructure and business context, and adjusted to the pace and responsibilities of a professional environment.',
    highlights: ['MLC', 'System infrastructure', 'Business context'],
    icon: '↗',
    galleryId: 'ojt-1',
    postId: 'ojt-1',
  },
  {
    period: 'OJT Post 2 · September 2026',
    title: 'Preparing computers for the team',
    detail: 'Assembled computer parts, configured hardware, repaired system units for other interns, and helped fix LAN and internet connections.',
    highlights: ['Hardware setup', 'System unit repairs', 'LAN and internet'],
    icon: '⌘',
    galleryId: 'ojt-2',
    postId: 'ojt-2',
  },
  {
    period: 'OJT Post 3 · October 2026',
    title: 'Developing a backend API',
    detail: 'Contributed to a hardware monitoring API and learned to consider reliability, security, testing, and frontend integration.',
    highlights: ['Backend API', 'Microservices', 'Integration'],
    icon: '</>',
    galleryId: 'ojt-3',
    postId: 'ojt-3',
  },
  {
    period: 'Final reflection',
    title: 'From student to engineer',
    detail: 'Connected lessons from coursework, OJT, and thesis work, and grew more confident about contributing as an IT professional.',
    highlights: ['Growth', 'Reflection', 'Next steps'],
    icon: '✦',
    postId: 'reflection',
  },
];

export default function Home() {
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [codeCopyStatus, setCodeCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const backgroundRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const selectedPost = posts.find((post) => post.id === selectedPostId);

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCodeCopyStatus('copied');
    } catch {
      setCodeCopyStatus('error');
    }
  };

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

  useEffect(() => {
    if (!selectedPost) return;

    setCodeCopyStatus('idle');
    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedPostId(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPost]);

  const renderPostContent = (post: Post) => {
    const content = post.content === 'Full content goes here...'
      ? post.excerpt
      : post.content;

    if (!post.inlineSections?.length) {
      return content;
    }

    let remainingContent = content;
    const result: ReactNode[] = [];

    post.inlineSections.forEach((section, sectionIndex) => {
      const insertionIndex = remainingContent.indexOf(section.insertAfter);
      if (insertionIndex === -1) return;

      const afterAnchor = insertionIndex + section.insertAfter.length;
      result.push(remainingContent.slice(0, afterAnchor));
      result.push(
        <figure key={`inline-section-${sectionIndex}`} className="home-post-modal__feature home-post-modal__feature--gallery">
          <h3>{section.title}</h3>
          <div className="home-post-modal__feature-grid">
            {section.images.map((image) => (
              <figure key={image.src} className="home-post-modal__inline-image">
                <img src={image.src} alt={image.alt} />
                {image.caption && <figcaption>{image.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </figure>,
      );
      remainingContent = remainingContent.slice(afterAnchor);
    });

    result.push(remainingContent);
    return result;
  };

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
        <section className="home-hero mb-20 text-center">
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

        <section id="journey-timeline" aria-labelledby="journey-timeline-title" className="home-timeline scroll-mt-24">
          <div className="home-section-heading home-section-heading--center">
            <p className="home-section-kicker">From classroom to career</p>
            <h2 id="journey-timeline-title" className="home-section-title">My Journey Timeline</h2>
            <p className="home-section-note">
              Explore each chapter, read the full stories, and browse photos from the journey.
            </p>
          </div>

          <ol className="home-timeline__list">
            {journeyTimeline.map((milestone, index) => {
              const isRight = index % 2 === 1;
              const relatedPost = milestone.postId
                ? posts.find((post) => post.id === milestone.postId)
                : undefined;

              return (
                <li
                  key={milestone.period}
                  className={`home-timeline__item ${isRight ? 'home-timeline__item--right' : 'home-timeline__item--left'}`}
                >
                  <span className="home-timeline__node" aria-hidden="true" />
                  <article
                    id={relatedPost?.id === 'year-1' ? 'journey-stories' : undefined}
                    className="home-milestone-card"
                  >
                    <div className="home-milestone-card__topline">
                      <span className="home-milestone-card__period">{milestone.period}</span>
                      <span className="home-milestone-card__icon" aria-hidden="true">{milestone.icon}</span>
                    </div>
                    <h3>{milestone.title}</h3>
                    <p className="home-milestone-card__detail">{milestone.detail}</p>
                    {relatedPost && (
                      <div className="home-milestone-card__story">
                        <p className="home-milestone-card__story-label">
                          {relatedPost.category} journal · {relatedPost.date}
                        </p>
                        <p>{relatedPost.excerpt}</p>
                      </div>
                    )}
                    <ul className="home-tags" aria-label="Milestone highlights">
                      {milestone.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                    {(relatedPost || milestone.galleryId) && (
                      <div className="home-milestone-card__actions">
                        {relatedPost && (
                          <button
                            type="button"
                            className="home-text-link"
                            onClick={() => setSelectedPostId(relatedPost.id)}
                          >
                            Read full story <span aria-hidden="true">→</span>
                          </button>
                        )}
                        {milestone.galleryId && <ViewSection galleryId={milestone.galleryId} />}
                      </div>
                    )}
                  </article>
                </li>
              );
            })}
          </ol>
        </section>

        {selectedPost && (
          <div className="home-modal-backdrop" onClick={() => setSelectedPostId(null)}>
            <section
              role="dialog"
              aria-modal="true"
              aria-labelledby="post-modal-title"
              className="home-post-modal"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="home-post-modal__header">
                <div>
                  <span className="home-section-kicker">{selectedPost.category} · {selectedPost.date}</span>
                  <h2 id="post-modal-title">{selectedPost.title}</h2>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setSelectedPostId(null)}
                  aria-label="Close post"
                  className="home-post-modal__close"
                >
                  &times;
                </button>
              </div>

              <div role="tablist" aria-label="Choose a story" className="home-post-modal__tabs">
                {posts.map((post) => (
                  <button
                    key={post.id}
                    id={`tab-${post.id}`}
                    type="button"
                    role="tab"
                    aria-selected={post.id === selectedPost.id}
                    aria-controls="post-modal-panel"
                    onClick={() => setSelectedPostId(post.id)}
                  >
                    {post.tabLabel ?? post.category}
                  </button>
                ))}
              </div>

              <div
                id="post-modal-panel"
                role="tabpanel"
                aria-labelledby={`tab-${selectedPost.id}`}
                className="home-post-modal__content"
              >
                {selectedPost.contentImage && (
                  <figure className="home-post-modal__feature">
                    <h3>{selectedPost.contentImage.title}</h3>
                    <img
                      src={selectedPost.contentImage.src}
                      alt={selectedPost.contentImage.alt}
                    />
                  </figure>
                )}
                {selectedPost.contentImages && (
                  <figure className="home-post-modal__feature home-post-modal__feature--gallery">
                    <h3>{selectedPost.contentImages.title}</h3>
                    <div className="home-post-modal__feature-grid">
                      {selectedPost.contentImages.images.map((image) => (
                        <img key={image.src} src={image.src} alt={image.alt} />
                      ))}
                    </div>
                  </figure>
                )}
                {selectedPost.codePanel && (
                  <section className="home-post-code" aria-label={selectedPost.codePanel.title}>
                    <div className="home-post-code__header">
                      <h3>{selectedPost.codePanel.title}</h3>
                      <button
                        type="button"
                        onClick={() => handleCopyCode(selectedPost.codePanel!.code)}
                      >
                        {codeCopyStatus === 'copied' ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                    <pre><code>{selectedPost.codePanel.code}</code></pre>
                    <p className="home-post-code__status" aria-live="polite">
                      {codeCopyStatus === 'copied' && 'Program copied to clipboard.'}
                      {codeCopyStatus === 'error' && 'Could not copy. Please select and copy the code manually.'}
                    </p>
                  </section>
                )}
                {renderPostContent(selectedPost)}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
