import { Link } from 'react-router-dom';
import profileImage from '../assets/Images/CSprofile.jpg';

export default function About() {
  return (
    <div className="relative">
      <div className="about-parallax" aria-hidden="true">
        <span className="about-parallax__contours" />
        <span className="about-parallax__glow" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-12">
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
            <img
              src={profileImage}
              alt="Joevpres Jeanor Ordeniza"
              className="w-32 h-32 rounded-full object-cover shrink-0"
            />

            {/* Bio */}
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">
                Hi, My name is Joevpres Jeanor Ordeniza, a Computer Science Student 👋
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
                className="inline-block rounded-lg bg-brand-DEFAULT px-6 py-2.5 font-medium text-slate-950 transition-colors hover:bg-brand-light hover:text-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-DEFAULT dark:bg-brand-DEFAULT/20 dark:text-brand-light dark:hover:bg-brand-DEFAULT/40 dark:hover:text-white dark:focus-visible:outline-brand-light"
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
              { year: '1st Year', desc: 'Python, Java, and C++; calculator, payroll, resume, and AISAT website projects.' },
              { year: '2nd Year', desc: 'Visual Basic, algorithms, Linux, PHP, hardware assembly, and Photoshop.' },
              { year: '3rd Year', desc: 'Internet fundamentals, Blender, an MS Access kiosk, VMware, and team web development.' },
              { year: '4th Year / OJT', desc: 'A 500-hour placement covering business systems, networks, Docker, backend APIs, and my thesis.' },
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
    </div>
  );
}