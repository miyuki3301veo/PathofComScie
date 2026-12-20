import { useEffect, useRef, useState } from 'react';
import { posts } from '../data/posts';
import { getJourneyStepId, journeySteps, journeyTimeline } from '../data/journey';
import JourneyStory from './JourneyStory';
import ViewSection from '../data/viewsection';

type JourneyTimelineProps = {
  activePostId?: string;
};

export default function JourneyTimeline({ activePostId }: JourneyTimelineProps) {
  const [activeTargetId, setActiveTargetId] = useState(
    activePostId ? `journey-${activePostId}` : 'journey-intro',
  );
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const selectedPost = posts.find((post) => post.id === selectedPostId);
  const activeStepId = activeTargetId === 'journey-intro'
    ? 'intro'
    : getJourneyStepId(activeTargetId.replace('journey-', ''));
  const activeStepIndex = journeySteps.findIndex((step) => step.id === activeStepId);

  useEffect(() => {
    const targetIds = ['journey-intro', ...journeyTimeline.map((milestone) => `journey-${milestone.postId}`)];
    const targets = targetIds
      .map((targetId) => document.getElementById(targetId))
      .filter((target): target is HTMLElement => target !== null);

    if (!('IntersectionObserver' in window)) return;

    const topMargin = Math.round(window.innerHeight * 0.35);
    const bottomMargin = Math.round(window.innerHeight * 0.55);
    const observer = new IntersectionObserver((entries) => {
      const visibleTargets = entries.filter((entry) => entry.isIntersecting);
      if (!visibleTargets.length) return;

      const viewportCenter = window.innerHeight / 2;
      const currentTarget = visibleTargets.reduce((closest, entry) => (
        Math.abs(entry.boundingClientRect.top + entry.boundingClientRect.height / 2 - viewportCenter)
          < Math.abs(closest.boundingClientRect.top + closest.boundingClientRect.height / 2 - viewportCenter)
          ? entry
          : closest
      ));

      setActiveTargetId(currentTarget.target.id);
    }, {
      rootMargin: `-${topMargin}px 0px -${bottomMargin}px 0px`,
      threshold: 0,
    });

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [activePostId]);

  useEffect(() => {
    if (!selectedPost) return;

    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedPostId(null);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPost]);

  const scrollToStep = (targetId: string) => {
    const target = document.getElementById(targetId);
    if (!target) return;

    setActiveTargetId(targetId);
    target.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <>
      <section id="journey-timeline" aria-labelledby="journey-timeline-title" className="home-timeline scroll-mt-24">
        <div className="home-section-heading home-section-heading--center">
          <p className="home-section-kicker">From classroom to career</p>
          <h2 id="journey-timeline-title" className="home-section-title">My Journey Timeline</h2>
          <p className="home-section-note">
            Explore each chapter, read the full stories, and browse photos from the journey.
          </p>
        </div>

        <ol className="home-timeline__list">
          {journeyTimeline.map((milestone) => {
            const relatedPost = posts.find((post) => post.id === milestone.postId);
            const isActive = `journey-${milestone.postId}` === activeTargetId;

            return (
              <li key={milestone.period} className="home-timeline__item">
                <span className="home-timeline__node" aria-hidden="true" />
                <article
                  id={`journey-${milestone.postId}`}
                  className={`home-milestone-card scroll-mt-24${isActive ? ' home-milestone-card--active' : ''}`}
                >
                  <div className="home-milestone-card__topline">
                    <span className="home-milestone-card__period">{milestone.period}</span>
                    <span className="home-milestone-card__icon" aria-hidden="true">{milestone.icon}</span>
                  </div>
                  <h3 id={relatedPost?.id === 'year-1' ? 'journey-stories' : undefined}>{milestone.title}</h3>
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
                          aria-haspopup="dialog"
                          onClick={(event) => {
                            triggerRef.current = event.currentTarget;
                            setSelectedPostId(relatedPost.id);
                          }}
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

      <nav className="journey-stepper" aria-label="Journey sections">
        <ol className="journey-stepper__list">
          <li
            className="journey-stepper__progress"
            style={{ width: `${(activeStepIndex / (journeySteps.length - 1)) * 85.7}%` }}
            aria-hidden="true"
          />
          {journeySteps.map((step, index) => (
            <li key={step.id}>
              <button
                type="button"
                className="journey-stepper__button"
                aria-current={step.id === activeStepId ? 'step' : undefined}
                onClick={() => scrollToStep(step.targetId)}
              >
                <span className="journey-stepper__number">{index + 1}</span>
                <span className="journey-stepper__label">{step.label}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>

      {selectedPost && (
        <div
          className="home-modal-backdrop"
          onClick={() => {
            setSelectedPostId(null);
            triggerRef.current?.focus();
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="post-modal-title"
            className="home-post-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <header className="home-post-modal__header">
              <div>
                <span className="home-section-kicker">{selectedPost.category} · {selectedPost.date}</span>
                <h2 id="post-modal-title">{selectedPost.title}</h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => {
                  setSelectedPostId(null);
                  triggerRef.current?.focus();
                }}
                aria-label="Close post"
                className="home-post-modal__close"
              >
                &times;
              </button>
            </header>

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
            >
              <JourneyStory key={selectedPost.id} post={selectedPost} />
            </div>
          </section>
        </div>
      )}
    </>
  );
}
