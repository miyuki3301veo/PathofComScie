import { Link } from 'react-router-dom';
import profileImage from '../assets/Images/CSprofile.jpg';

const journey = [
  {
    year: '1st Year',
    detail: 'Python, Java, and C++; calculator, payroll, resume, and AISAT website projects.',
  },
  {
    year: '2nd Year',
    detail: 'Visual Basic, algorithms, Linux, PHP, hardware assembly, and Photoshop.',
  },
  {
    year: '3rd Year',
    detail: 'Internet fundamentals, Blender, an MS Access kiosk, VMware, and team web development.',
  },
  {
    year: '4th Year / OJT',
    detail: 'A 500-hour placement covering business systems, networks, Docker, backend APIs, and my thesis.',
  },
];

const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'TypeScript',
  'React',
  'Tailwind CSS',
  'Python',
  'Java',
  'Git & GitHub',
  'Vercel',
];

export default function About() {
  return (
    <div className="about-page relative">
      <div className="about-parallax" aria-hidden="true">
        <span className="about-parallax__contours" />
        <span className="about-parallax__glow" />
      </div>

      <div className="about-content relative z-10 mx-auto px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
        <header className="about-heading">
          <p className="about-kicker"><span aria-hidden="true" /> A little about me</p>
          <h1>About <span>Me</span></h1>
          <p>The student behind the code — my background, my goals, and why I built this blog.</p>
        </header>

        <section className="about-profile" aria-labelledby="about-profile-title">
          <div className="about-profile__portrait-wrap">
            <img
              src={profileImage}
              alt="Joevpres Jeanor Ordeniza"
              className="about-profile__portrait"
            />
            <div className="about-profile__tags" aria-label="Profile">
              <span>Developer</span>
              <span>Student</span>
              <span>CS</span>
            </div>
          </div>

          <div className="about-profile__bio">
            <p className="about-kicker">The person behind the projects</p>
            <h2 id="about-profile-title">
              Hi, I’m Joevpres Jeanor Ordeniza
              <span className="about-profile__subtitle">Computer Science Student</span>
            </h2>
            <p>
              I&apos;m currently pursuing my Bachelor of Science in Computer Science. This blog is my
              personal journal — from writing my very first <code>&quot;Hello World&quot;</code> in
              1st year, all the way to my On-the-Job Training. It documents the subjects I loved
              (and survived), the projects I built, the bugs that broke me, and the lessons I carry
              forward.
            </p>
            <div className="about-profile__actions">
              <Link to="/contact" className="about-button about-button--primary">
                Get in Touch <span aria-hidden="true">↗</span>
              </Link>
              <a
                href="https://github.com/miyuki3301veo"
                target="_blank"
                rel="noopener noreferrer"
                className="about-button about-button--secondary"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="about-journey" aria-labelledby="about-journey-title">
          <div className="about-section-heading">
            <div>
              <p className="about-kicker">The path so far</p>
              <h2 id="about-journey-title">My Journey at a Glance</h2>
            </div>
            <span className="about-section-count">01 — 04</span>
          </div>

          <ol className="about-journey__list">
            {journey.map((item) => (
              <li key={item.year} className="about-journey__item">
                <span className="about-journey__year">{item.year}</span>
                <span className="about-journey__node" aria-hidden="true" />
                <p>{item.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="about-skills" aria-labelledby="about-skills-title">
          <div className="about-section-heading">
            <div>
              <p className="about-kicker">Tools I’ve explored</p>
              <h2 id="about-skills-title">Tech I&apos;ve Worked With</h2>
            </div>
            <span className="about-section-count">10 technologies</span>
          </div>

          <ul className="about-skills__list">
            {skills.map((skill) => (
              <li key={skill} className="about-skill">
                <span className="about-skill__dot" aria-hidden="true" />
                {skill}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
