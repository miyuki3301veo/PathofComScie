import { useEffect, useRef, useState } from 'react';
import { posts } from '../data/posts';
import ViewSection, { type GalleryId } from '../data/viewsection';

type JourneyMilestone = {
  period: string;
  title: string;
  detail: string;
  highlights: string[];
  galleryId?: GalleryId;
};

const journeyTimeline: JourneyMilestone[] = [
  {
    period: '1st Year · 2023',
    title: 'Learning to think in code',
    detail: 'Started with Python, then explored Java, C++, and CSS through a calculator, resume and payroll programs, and the AISAT website.',
    highlights: ['Python', 'Java', 'C++', 'First website'],
  },
  {
    period: '2nd Year · 2024',
    title: 'Exploring systems and hardware',
    detail: 'Studied algorithms, Visual Basic, PHP, and Linux, then moved from software into hardware assembly and visual design.',
    highlights: ['Algorithms', 'Linux', 'Hardware', 'Photoshop'],
    galleryId: 'year-2',
  },
  {
    period: '3rd Year · 2025',
    title: 'Connecting the web and its infrastructure',
    detail: 'Worked with internet fundamentals, Blender, an MS Access kiosk, VMware, and a team website as a frontend developer.',
    highlights: ['Networking', 'VMware', 'MS Access', 'Frontend'],
  },
  {
    period: '4th Year · 2025–2026',
    title: 'Bringing classroom learning into practice',
    detail: 'Began a 500-hour OJT at Melanars Lending Corporation while developing a thesis on heritage artifact monitoring.',
    highlights: ['500-hour OJT', 'Real-world systems', 'Thesis'],
    galleryId: 'year-4',
  },
  {
    period: 'OJT Post 1 · August 2025',
    title: 'Welcome to the corporate world',
    detail: 'Learned about MLC’s infrastructure and business context, and adjusted to the pace and responsibilities of a professional environment.',
    highlights: ['MLC', 'Infrastructure', 'Business context'],
    galleryId: 'ojt-1',
  },
  {
    period: 'OJT Post 2 · September 2025',
    title: 'Diving into networks and systems',
    detail: 'Built familiarity with network configuration using Omada and explored Nginx and Docker Desktop for system and deployment work.',
    highlights: ['Omada', 'Nginx', 'Docker'],
    galleryId: 'ojt-2',
  },
  {
    period: 'OJT Post 3 · October 2025',
    title: 'Developing a backend API',
    detail: 'Contributed to a hardware monitoring API and learned to consider reliability, security, testing, and frontend integration.',
    highlights: ['Backend API', 'Hardware monitoring', 'Integration'],
    galleryId: 'ojt-3',
  },
  {
    period: 'Final Year',
    title: 'Reflecting and looking ahead',
    detail: 'Connected lessons from coursework, OJT, and thesis work, and grew more confident about contributing as an IT professional.',
    highlights: ['Growth', 'Reflection', 'Next steps'],
  },
];

export default function Home() {
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const selectedPost = posts.find((post) => post.id === selectedPostId);

  useEffect(() => {
    const background = parallaxRef.current;
    if (!background || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frameId: number | null = null;
    const updateParallax = () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        background.style.setProperty('--home-parallax-sun-y', `${scrollY * -0.02}px`);
        background.style.setProperty('--home-parallax-cloud-one-x', `${scrollY * 0.012}px`);
        background.style.setProperty('--home-parallax-cloud-two-x', `${scrollY * -0.008}px`);
        background.style.setProperty('--home-parallax-cloud-y', `${scrollY * -0.015}px`);
        background.style.setProperty('--home-parallax-far-y', `${scrollY * -0.035}px`);
        background.style.setProperty('--home-parallax-middle-y', `${scrollY * -0.07}px`);
        background.style.setProperty('--home-parallax-near-y', `${scrollY * -0.11}px`);
        frameId = null;
      });
    };

    window.addEventListener('scroll', updateParallax, { passive: true });
    updateParallax();

    return () => {
      window.removeEventListener('scroll', updateParallax);
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    if (!selectedPost) return;

    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedPostId(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPost]);

  return (
    <div className="relative">
      <div ref={parallaxRef} className="home-parallax" aria-hidden="true">
        <span className="home-parallax__sun">
          <span className="home-parallax__sun-disc" />
        </span>
        <span className="home-parallax__cloud home-parallax__cloud--one" />
        <span className="home-parallax__cloud home-parallax__cloud--two" />
        <span className="home-parallax__bird home-parallax__bird--one" />
        <span className="home-parallax__bird home-parallax__bird--two" />
        <span className="home-parallax__ridge home-parallax__ridge--far" />
        <span className="home-parallax__ridge home-parallax__ridge--middle" />
        <span className="home-parallax__ridge home-parallax__ridge--near" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-slate-900 dark:text-white">
            From <span className="text-brand-DEFAULT">Freshman</span> to <span className="text-brand-DEFAULT">OJT</span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A reflective blog documenting my struggles, triumphs, and lessons learned as a Computer Science student.
          </p>
        </section>

        {/* Blog Posts Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {posts.map((post) => (
            <article 
              key={post.id} 
              className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-DEFAULT dark:text-brand-light bg-brand-light/50 dark:bg-brand-DEFAULT/20 px-2.5 py-1 rounded-full">
                  {post.category}
                </span>
                <span className="text-sm text-slate-500 dark:text-slate-400">{post.date}</span>
              </div>
              
              <h2 className="text-2xl font-bold mb-3 text-slate-800 dark:text-slate-100">
                {post.title}
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                {post.excerpt}
              </p>
              
              <button
                type="button"
                onClick={() => setSelectedPostId(post.id)}
                className="text-brand-DEFAULT dark:text-brand-light font-medium hover:underline"
              >
                Read Full Post &rarr;
              </button>
            </article>
          ))}
        </div>

        <section id="journey-timeline" aria-labelledby="journey-timeline-title" className="mt-20 scroll-mt-24">
          <div className="mb-12 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-brand-DEFAULT dark:text-brand-light">
              From classroom to career
            </p>
            <h2 id="journey-timeline-title" className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
              My Journey Timeline
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
              Key milestones, projects, and lessons from my first year through OJT and beyond.
            </p>
          </div>

          <ol className="relative space-y-8 before:absolute before:bottom-6 before:left-[15px] before:top-6 before:w-px before:bg-brand-DEFAULT/30 md:space-y-10 md:before:left-1/2">
            {journeyTimeline.map((milestone, index) => {
              const isRight = index % 2 === 1;

              return (
                <li key={milestone.period} className="relative pl-12 md:grid md:grid-cols-2 md:gap-10 md:pl-0">
                  <span
                    aria-hidden="true"
                    className="absolute left-2 top-6 z-10 flex h-4 w-4 items-center justify-center rounded-full border-4 border-white bg-brand-DEFAULT shadow-[0_0_0_4px_rgba(14,165,233,0.18)] dark:border-slate-950 md:left-1/2 md:-translate-x-1/2"
                  />
                  <article
                    className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900 sm:p-6 ${
                      isRight
                        ? 'md:col-start-2 md:row-start-1 md:text-left'
                        : 'md:col-start-1 md:text-right'
                    }`}
                  >
                    <p className={`text-xs font-bold uppercase tracking-wider text-brand-DEFAULT dark:text-brand-light ${isRight ? 'md:text-left' : 'md:text-right'}`}>
                      {milestone.period}
                    </p>
                    <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                      {milestone.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-400">
                      {milestone.detail}
                    </p>
                    <ul className={`mt-4 flex flex-wrap gap-2 ${isRight ? 'md:justify-start' : 'md:justify-end'}`} aria-label="Milestone highlights">
                      {milestone.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="rounded-full bg-brand-light/50 px-3 py-1 text-xs font-medium text-brand-DEFAULT dark:bg-brand-DEFAULT/20 dark:text-brand-light"
                        >
                          {highlight}
                        </li>
                      ))}
                    </ul>
                    {milestone.galleryId && (
                      <div className={`mt-5 flex ${isRight ? 'md:justify-start' : 'md:justify-end'}`}>
                        <ViewSection galleryId={milestone.galleryId} />
                      </div>
                    )}
                  </article>
                </li>
              );
            })}
          </ol>
        </section>

        {selectedPost && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
            onClick={() => setSelectedPostId(null)}
          >
            <section
              role="dialog"
              aria-modal="true"
              aria-labelledby="post-modal-title"
              className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900 sm:p-8"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-DEFAULT dark:text-brand-light">
                    {selectedPost.category} · {selectedPost.date}
                  </span>
                  <h2 id="post-modal-title" className="mt-2 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                    {selectedPost.title}
                  </h2>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setSelectedPostId(null)}
                  aria-label="Close post"
                  className="rounded-lg px-3 py-1 text-2xl leading-none text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-DEFAULT dark:hover:bg-slate-800 dark:hover:text-white"
                >
                  &times;
                </button>
              </div>

              <div
                role="tablist"
                aria-label="Choose a school year"
                className="mb-6 flex flex-wrap gap-2 border-b border-slate-200 pb-4 dark:border-slate-700"
              >
                {posts.map((post) => (
                  <button
                    key={post.id}
                    id={`tab-${post.id}`}
                    type="button"
                    role="tab"
                    aria-selected={post.id === selectedPost.id}
                    aria-controls="post-modal-panel"
                    onClick={() => setSelectedPostId(post.id)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      post.id === selectedPost.id
                        ? 'bg-brand-DEFAULT text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {post.category}
                  </button>
                ))}
              </div>

              <div
                id="post-modal-panel"
                role="tabpanel"
                aria-labelledby={`tab-${selectedPost.id}`}
                className="whitespace-pre-line leading-7 text-slate-600 dark:text-slate-300"
              >
                {selectedPost.content === 'Full content goes here...'
                  ? selectedPost.excerpt
                  : selectedPost.content}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}