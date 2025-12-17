export interface Project {
  name: string;
  image: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string; 
  docsUrl?: string;  
}