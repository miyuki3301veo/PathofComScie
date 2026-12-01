export interface Post {
  id: string;
  title: string;
  category: 'Year 1' | 'Year 2' | 'Year 3' | 'Year 4' | 'OJT' | 'Reflection';
  date: string;
  excerpt: string;
  content: string; // You can expand this later
}

export const posts: Post[] = [
  {
    id: 'year-1',
    title: 'Year 1: The Foundations',
    category: 'Year 1',
    date: 'September 17, 2023',
    excerpt: 'Learning the basics of programming, surviving my first flowchart, and building a simple calculator.',
    content: 'Full content goes here...'
  },
  {
    id: 'year-2',
    title: 'Year 2: Object-Oriented Thinking',
    category: 'Year 2',
    date: 'March 7, 2024',
    excerpt: 'Diving into Java, understanding data structures, and that one time I spent 5 hours fixing a semicolon bug.',
    content: 'Full content goes here...'
  },
  {
    id: 'year-3',
    title: 'Year 3: Software Development',
    category: 'Year 3',
    date: 'September 9, 2025',
    excerpt: 'Diving into software development, testing and debugging projects',
    content: 'Full content goes here...'
  },
  {
    id: 'year-4',
    title: 'Year 4: OJT & Thesis',
    category: 'Year 4',
    date: 'September 14, 2026',
    excerpt: 'Embarking on my On-the-Job Training while facing real-world challenges, and culminating in my thesis project.',
    content: 'Full content goes here...'
  }
];