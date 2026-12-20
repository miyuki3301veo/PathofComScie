import type { GalleryId } from './viewsection';

export type JourneyMilestone = {
  period: string;
  title: string;
  detail: string;
  highlights: string[];
  icon: string;
  postId: string;
  galleryId?: GalleryId;
};

export const journeyTimeline: JourneyMilestone[] = [
  {
    period: '1st Year · 2023–2024',
    title: 'Learning to think in code',
    detail: 'Started with Python, then created Java calculator, login, and cashier applications in BlueJ before exploring C++, CSS, and the AISAT website.',
    highlights: ['Python', 'Java', 'BlueJ', 'C++', 'First website'],
    icon: '</>',
    postId: 'year-1',
  },
  {
    period: '2nd Year · 2024–2025',
    title: 'Exploring systems and hardware',
    detail: 'Studied algorithms, Visual Basic, PHP, and Linux, then moved from software into hardware assembly and visual design.',
    highlights: ['Algorithms', 'Visual Basic', 'PHP', 'Hardware', 'Photoshop'],
    icon: '▦',
    postId: 'year-2',
  },
  {
    period: '3rd Year · 2025–2026',
    title: 'Connecting the web and its infrastructure',
    detail: 'Worked with internet fundamentals, modeled a 3D monitor in Blender, used MS Access and VMware, and built a team website as a frontend developer.',
    highlights: ['Networking', 'VMware', 'MS Access', 'Frontend', 'Blender'],
    icon: '⌘',
    postId: 'year-3',
  },
  {
    period: '4th Year · 2026–2027',
    title: 'Bringing classroom learning into practice',
    detail: 'Began a 500-hour OJT at Melanars Lending Corporation while developing a thesis on heritage artifact monitoring.',
    highlights: ['500-hour OJT', 'Thesis'],
    icon: '✳',
    galleryId: 'year-4',
    postId: 'year-4',
  },
  {
    period: 'OJT Post 1 · August 2026',
    title: 'Welcome to the corporate world',
    detail: 'Learned about Melanars Lending Corporation’s (MLC) infrastructure and business context, and adjusted to the pace and responsibilities of a professional environment.',
    highlights: ['MLC', 'System infrastructure', 'Business context'],
    icon: '↗',
    galleryId: 'ojt-1',
    postId: 'ojt-1',
  },
  {
    period: 'OJT Post 2 · September 2026',
    title: 'Preparing computers for the team',
    detail: 'Assembled computer parts, configured hardware, repaired system units for other interns, and helped fix LAN and internet connections.',
    highlights: ['Hardware setup', 'System unit repairs', 'LAN and internet'],
    icon: '⌘',
    galleryId: 'ojt-2',
    postId: 'ojt-2',
  },
  {
    period: 'OJT Post 3 · October 2026',
    title: 'Developing a backend API',
    detail: 'Contributed to a hardware monitoring API and learned to consider reliability, security, testing, and frontend integration.',
    highlights: ['Backend API', 'Microservices', 'Integration'],
    icon: '</>',
    galleryId: 'ojt-3',
    postId: 'ojt-3',
  },
  {
    period: 'Final reflection',
    title: 'From student to engineer',
    detail: 'Connected lessons from coursework, OJT, and thesis work, and grew more confident about contributing as an IT professional.',
    highlights: ['Growth', 'Reflection', 'Next steps'],
    icon: '✦',
    postId: 'reflection',
  },
];

export function getJourneyPath(postId: string) {
  return `/journey/${encodeURIComponent(postId)}`;
}
