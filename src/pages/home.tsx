import { useEffect, useRef, useState } from 'react';
import { posts } from '../data/posts';

export default function Home() {
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const selectedPost = posts.find((post) => post.id === selectedPostId);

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
      <div className="home-parallax" aria-hidden="true">
        <span className="home-parallax__sun" />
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