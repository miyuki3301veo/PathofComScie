import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* Header */}
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-slate-900 dark:text-white">
          About <span className="text-brand-DEFAULT">Me</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          The student behind the code — my background, my goals, and why I built this blog.
        </p>
      </section>

      {/* Profile Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-800 mb-12">
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Avatar / Photo */}
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-brand-DEFAULT to-brand-dark flex items-center justify-center text-white text-4xl font-bold shrink-0">
            CS
          </div>

          {/* Bio */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">
              Hi, I'm a Computer Science Student 👋
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
              I'm currently pursuing my Bachelor of Science in Computer Science.
              This blog is my personal journal — from writing my very first
              <code className="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-sm mx-1 text-brand-DEFAULT dark:text-brand-light">"Hello World"</code>
              in 1st year, all the way to my On-the-Job Training. It documents the subjects
              I loved (and survived), the projects I built, the bugs that broke me, and the
              lessons I carry forward.
            </p>
            <Link
              to="/contact"
              className="inline-block bg-brand-DEFAULT hover:bg-brand-dark text-white font-medium px-6 py-2.5 rounded-lg transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </div>

      {/* Timeline of My Journey */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-8 text-center">
          My Journey at a Glance
        </h2>
        <div className="space-y-4">
          {[
            { year: '1st Year', desc: 'Foundations of programming, algorithms, and my first HTML/CSS project.' },
            { year: '2nd Year', desc: 'Object-oriented programming, data structures, and database fundamentals.' },
            { year: '3rd Year', desc: 'Software engineering, web development, and team-based capstone projects.' },
            { year: '4th Year / OJT', desc: 'Internship experience, real-world codebases, and final reflection.' },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex gap-4 bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-800"
            >
              <div className="shrink-0 w-28 font-bold text-brand-DEFAULT dark:text-brand-light">
                {item.year}
              </div>
              <div className="text-slate-600 dark:text-slate-400">{item.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 text-center">
          Tech I've Worked With
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          {['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS', 'Python', 'Java', 'Git & GitHub', 'Vercel'].map((skill) => (
            <span
              key={skill}
              className="px-4 py-2 rounded-full bg-brand-light/50 dark:bg-brand-DEFAULT/20 text-brand-DEFAULT dark:text-brand-light text-sm font-medium border border-brand-light dark:border-brand-DEFAULT/30"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}