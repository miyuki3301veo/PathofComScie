# Daang-Comscie: My Computer Science Journey

Daang-Comscie is a personal portfolio and reflective blog created as part of my final project. It documents my progress as a Bachelor of Science in Computer Science student, from my first programming exercises through university projects, on-the-job training (OJT), and thesis work.

The site presents this journey as a combination of written reflections, a year-by-year timeline, and project photos. It also introduces me, summarizes my experience, and provides ways to get in touch.

## Website sections

- **Home (`/`)** — Shows blog post summaries and a chronological journey timeline. Posts open in a dialog, and timeline milestones can include image galleries. Gallery thumbnails open in a full-screen image viewer.
- **About (`/about`)** — Presents my profile, academic background, milestones, and technologies I have worked with.
- **Contact (`/contact`)** — Displays contact details, social links, and a validated contact form. The form currently demonstrates client-side validation and a simulated success message; it is not connected to an email service or backend.
- **Navigation and theme** — The shared navigation links the pages and includes a dark-mode toggle. The selected theme is stored in `localStorage`; on first visit, the site checks the operating system's color-scheme preference.

The home background uses decorative parallax movement for the sun, birds, and clouds, while the mountain shapes remain stationary. The animations respect the browser's reduced-motion preference.

## Project structure

```text
src/
├── assets/
│   ├── Images/              # Profile, contact, OJT, and thesis images
│   └── timelineimages/      # Year 2 project images
├── components/
│   └── navbar.tsx           # Shared navigation and theme control
├── data/
│   ├── posts.ts             # Blog post content and metadata
│   └── viewsection.tsx      # Timeline image galleries and image viewer
├── pages/
│   ├── home.tsx             # Blog landing page and journey timeline
│   ├── About.tsx            # Student profile and academic overview
│   └── Contact.tsx          # Contact information and form
├── App.tsx                  # Shared layout and page routes
├── index.css                # Tailwind directives and global/background styles
└── main.tsx                 # React application entry point
```

Blog content and timeline information are maintained in TypeScript files under `src/data/`. Images are stored locally in `src/assets/` and imported by the relevant pages or galleries. The application is a client-side website; it does not currently use a server-side API or database.

## Tools and technologies

| Tool | Purpose |
| --- | --- |
| React | Builds the interface from reusable components and manages interactive UI state. |
| TypeScript | Adds static types to components, page data, and form state. |
| React Router | Provides client-side navigation between Home, About, and Contact. |
| Vite | Runs the local development server with hot module replacement and creates production builds. |
| Tailwind CSS | Provides utility-based responsive styling, including the site's custom brand colors and class-based dark mode. |
| PostCSS and Autoprefixer | Process Tailwind CSS and add browser-compatible CSS prefixes. |
| ESLint | Checks the code, using the TypeScript, React Hooks, and React Refresh configurations. |
| npm | Installs project dependencies and runs the development, build, preview, and lint scripts. |

### Plugins and editor extensions

The Vite configuration uses `@vitejs/plugin-react` to support React and its development workflow. Vite DevTools are enabled for development/serve mode. ESLint is configured with the React Hooks and React Refresh plugins.

These are project plugins and development tools, not VS Code editor extensions. This repository does not currently include a VS Code extension recommendation file, so it does not specify which editor extensions contributors must install.

## Run the project locally

Install the dependencies, then start the development server:

```bash
npm install
npm run dev
```

Useful project scripts:

```bash
npm run build    # Type-check and create the production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## Final-project context

This website is both a personal portfolio and a record of what I learned during my Computer Science studies. Its timeline connects coursework and projects with my OJT experience, including learning about business infrastructure, networks, deployment tools, and backend API work. It also references my thesis on monitoring heritage artifact damage using computer vision and RF technology. The site gives these experiences a single place where they can be viewed in context and shared.
