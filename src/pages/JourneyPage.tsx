import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import JourneyStory from '../components/JourneyStory';
import JourneyTimeline from '../components/JourneyTimeline';
import { posts } from '../data/posts';

export default function JourneyPage() {
  const { postId } = useParams();
  const post = posts.find((item) => item.id === postId);

  useEffect(() => {
    if (!post) return;

    const frameId = requestAnimationFrame(() => {
      document.getElementById(`journey-${post.id}`)?.scrollIntoView({ block: 'center' });
    });

    return () => cancelAnimationFrame(frameId);
  }, [post]);

  if (!post) {
    return (
      <div className="home-content relative z-10 mx-auto max-w-6xl px-5 pb-24 pt-16 sm:px-8 sm:pt-20">
        <section className="journey-not-found">
          <h1>Story not found</h1>
          <p>That journey chapter doesn’t exist. Return to the timeline to choose another story.</p>
          <Link to="/#journey-timeline" className="home-text-link">Back to the journey timeline</Link>
        </section>
      </div>
    );
  }

  return (
    <div className="home-page relative">
      <div className="home-content relative z-10 mx-auto max-w-6xl px-5 pb-24 pt-16 sm:px-8 sm:pt-20">
        <JourneyTimeline activePostId={post.id} />
        <JourneyStory post={post} />
      </div>
    </div>
  );
}
