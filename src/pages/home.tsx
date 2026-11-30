import { posts } from '../data/posts';

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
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
            
            <button className="text-brand-DEFAULT dark:text-brand-light font-medium hover:underline">
              Read Full Post &rarr;
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}