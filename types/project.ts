export interface Project {
  slug: string;
  category: string;
  name: string;
  description: string;
  technologies: readonly string[];
  featured: boolean;
  repositoryUrl?: string;
  demoUrl?: string;
}
