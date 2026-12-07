import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import profileImage from '../assets/logo&iconimages/CSprofile.jpg';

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
  const backgroundRef = useRef<HTMLDivElement>(null);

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
        background.style.setProperty('--about-grid-y', `${scrollY * 0.06}px`);
        background.style.setProperty('--about-code-x', `${pointerX * -18}px`);
        background.style.setProperty('--about-code-y', `${scrollY * 0.12 + pointerY * -12}px`);
        background.style.setProperty('--about-panel-x', `${pointerX * 24}px`);
        background.style.setProperty('--about-panel-y', `${scrollY * 0.2 + pointerY * 14}px`);
        background.style.setProperty('--about-circuit-x', `${pointerX * 14}px`);
        background.style.setProperty('--about-circuit-y', `${scrollY * 0.28}px`);
        background.style.setProperty('--about-glow-x', `${pointerX * -12}px`);
        background.style.setProperty('--about-glow-y', `${scrollY * 0.08 + pointerY * -10}px`);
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

  return (
    <div className="about-page relative">
      <div ref={backgroundRef} className="about-parallax" aria-hidden="true">
        <span className="about-parallax__contours" />
        <span className="about-parallax__glow" />
        <pre className="about-parallax__code about-parallax__code--left">{`<main className="journey">
  <h1>About me</h1>
  <section>
    <code>keep learning</code>
  </section>
</main>`}</pre>
        <div className="about-parallax__window">
          <div className="about-parallax__window-bar">
            <span />
            <span />
            <span />
          </div>
          <div className="about-parallax__window-content">
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
        <svg className="about-parallax__circuit" viewBox="0 0 1440 760" preserveAspectRatio="xMidYMax slice">
          <g fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M650 760V630h110v-70h180v-92h120v-88h195" />
            <path d="M790 760V680h165v-74h130v-96h170V390h185" />
            <path d="M980 760v-56h100v-72h170v-95h190" />
            <path d="M1060 760v-32h120v-70h160v-86h140" />
          </g>
          <g fill="currentColor">
            <circle cx="760" cy="630" r="4" />
            <circle cx="940" cy="468" r="4" />
            <circle cx="1130" cy="510" r="4" />
            <circle cx="1220" cy="632" r="4" />
            <circle cx="1310" cy="562" r="4" />
          </g>
        </svg>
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
