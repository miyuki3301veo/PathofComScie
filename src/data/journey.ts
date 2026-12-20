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

export type JourneyStepId =
  | 'intro'
  | 'year-1'
  | 'year-2'
  | 'year-3'
  | 'year-4'
  | 'ojt'
  | 'reflection';

export const journeySteps: { id: JourneyStepId; label: string; targetId: string }[] = [
  { id: 'intro', label: 'Intro', targetId: 'journey-intro' },
  { id: 'year-1', label: '1st Yr', targetId: 'journey-year-1' },
  { id: 'year-2', label: '2nd Yr', targetId: 'journey-year-2' },
  { id: 'year-3', label: '3rd Yr', targetId: 'journey-year-3' },
  { id: 'ojt', label: 'OJT', targetId: 'journey-ojt-1' },
  { id: 'year-4', label: '4th Yr', targetId: 'journey-year-4' },
  { id: 'reflection', label: 'Reflection', targetId: 'journey-reflection' },
];

export function getJourneyStepId(postId: string): JourneyStepId {
  if (postId.startsWith('ojt-')) return 'ojt';
  return journeySteps.find((step) => step.id === postId)?.id ?? 'intro';
}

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
    period: '4th Year · 2026–2027',
    title: 'Bringing classroom learning into practice',
    detail: 'Began a 500-hour OJT at Melanars Lending Corporation while developing a thesis on heritage artifact monitoring.',
    highlights: ['500-hour OJT', 'Thesis'],
    icon: '✳',
    galleryId: 'year-4',
    postId: 'year-4',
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
