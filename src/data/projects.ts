export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  image: string;
  context: string;
  process: { step: string; detail: string }[];
  mockups: { src: string; alt: string }[];
  learnings: string[];
}
