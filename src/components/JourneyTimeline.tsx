import { Link } from 'react-router-dom';
import { posts } from '../data/posts';
import { getJourneyPath, journeyTimeline } from '../data/journey';
import ViewSection from '../data/viewsection';

type JourneyTimelineProps = {
  activePostId?: string;
};

export default function JourneyTimeline({ activePostId }: JourneyTimelineProps) {
  return (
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
          const relatedPost = posts.find((post) => post.id === milestone.postId);
          const isActive = milestone.postId === activePostId;

          return (
            <li
              key={milestone.period}
              className={`home-timeline__item ${isRight ? 'home-timeline__item--right' : 'home-timeline__item--left'}`}
            >
              <span className="home-timeline__node" aria-hidden="true" />
              <article
                id={`journey-${milestone.postId}`}
                className={`home-milestone-card${isActive ? ' home-milestone-card--active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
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
                      <Link
                        to={getJourneyPath(relatedPost.id)}
                        className="home-text-link"
                        aria-current={isActive ? 'page' : undefined}
                      >
                        {isActive ? 'Current story' : 'Read full story'} <span aria-hidden="true">→</span>
                      </Link>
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
  );
}
