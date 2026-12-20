# Daang-Comscie: My Computer Science Journey

Daang-Comscie is a personal portfolio and reflective blog documenting my progress as a Bachelor of Science in Computer Science student. It presents my story from freshman programming exercises through university projects, on-the-job training (OJT), and thesis work.

The site combines written reflections, a year-by-year timeline, project media, and an image viewer. It also includes an academic profile and contact page.

## Website sections

- **Home (`/`)** — Shows a centered, single-column journey timeline with a fixed stepper. Stepper buttons scroll to each chapter, and the active step updates as you scroll. Full stories open in a modal with themed tabs.
- **Journey (`/journey/:postId`)** — Direct route for a full story, with its matching chapter highlighted in the shared timeline and stepper.
- **About (`/about`)** — Presents my profile, academic background, and technologies, with a link to the canonical journey timeline.
- **Contact (`/contact`)** — Displays contact details and a validated contact form. The form currently demonstrates client-side validation and a simulated success message; it is not connected to an email service or backend.
- **Navigation and theme** — Shared navigation links the pages and includes a dark/light theme toggle. The selected theme is stored in `localStorage`.

The home background uses decorative parallax movement and respects the browser's reduced-motion preference.

## Academic journey featured

### Year 1: The "Hello World" Phase

- Java projects created in BlueJ: a calculator, working Login UI, and cashier application.
- The Eye Chart HTML/CSS project, presented with a copyable source-code panel.
- Python, Java AWT/frames, C++, CSS, a resume, payroll system, and AISAT website.

### Year 2: Algorithms, Visual Basic, Hardware, and Design

- A Visual Basic **Guess the Number** game using random values, variables, conditions, and user feedback.
- Operating-system and PHP work with Linux, Debian, Ubuntu, functions, and flowcharts.
- Hardware assembly and Photoshop projects, including **M5 - ORDENIZA** and **GV - M4 - ORDENIZA**.

### Year 3: Virtualization and the Web

- Internet, IP address, MAC address, and DNS fundamentals.
- A 3D computer monitor modeled in Blender.
- A Visual Basic kiosk-order interface using MS Access.
- VMware operating-system installation practice.
- Frontend development for a team website.

### Year 4: OJT and Thesis

- 500-hour OJT at Melanars Lending Corporation.
- RAVEN thesis work on AI-based heritage artifact damage monitoring using computer vision and RF technology.
- The Modified Waterfall methodology and ISO/IEC 25010:2023 quality characteristics.

The final reflection summarizes the complete learning journey from student to engineer.

## Project structure

```text
src/
├── assets/
│   ├── logo&iconimages/     # Profile and contact logos
│   ├── postimages/          # Full-post project and thesis images
│   ├── viewimages/          # OJT and thesis gallery images
│   ├── react.svg
│   └── vite.svg
├── components/
│   ├── JourneyStory.tsx     # Full story content for journey routes
│   ├── JourneyTimeline.tsx  # Shared timeline and active-route highlight
│   └── navbar.tsx           # Shared navigation and theme control
├── data/
│   ├── journey.ts           # Timeline milestones and journey route helper
│   ├── posts.ts             # Posts, inline project sections, code panels, and metadata
│   └── viewsection.tsx      # Timeline galleries and full-screen image viewer
├── pages/
│   ├── home.tsx             # Home page and shared timeline
│   ├── JourneyPage.tsx      # Route-backed story page
│   ├── About.tsx            # Student profile and academic overview
│   └── Contact.tsx          # Contact information and form
├── App.tsx                  # Shared layout and page routes
├── index.css                # Tailwind directives and global/custom styles
└── main.tsx                 # React application entry point
```

Blog content is maintained in [src/data/posts.ts](src/data/posts.ts), while milestone details and route generation are centralized in [src/data/journey.ts](src/data/journey.ts). Inline and gallery assets are stored in `src/assets/` and imported through the relevant TypeScript modules. The application is client-side and does not currently use a server-side API or database.

## Tools and technologies

| Tool | Purpose |
| --- | --- |
| React | Builds the interface from reusable components and manages interactive UI state. |
| TypeScript | Adds static types to components, page data, and form state. |
| React Router | Provides client-side navigation between Home, About, and Contact. |
| Vite | Runs the local development server with hot module replacement and creates production builds. |
| Tailwind CSS | Provides utility-based responsive styling, including the site's custom brand colors and class-based dark mode. |
| CSS | Provides additional custom modal, gallery, code-panel, and post styles. |
| ESLint | Checks the code, using the TypeScript, React Hooks, and React Refresh configurations. |
| npm | Installs project dependencies and runs the development, build, preview, and lint scripts. |

### Plugins and editor extensions

The Vite configuration uses `@vitejs/plugin-react` to support React and its development workflow. Vite DevTools are enabled for development/serve mode. ESLint is configured with the React Hooks and React Refresh plugins.

These are project plugins and development tools, not VS Code editor extensions.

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
