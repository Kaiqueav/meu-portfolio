import type { JSX } from 'react';
import type { Project } from '../types/Project';
import { SiTypescript, SiNestjs, SiPostgresql, SiRedis, SiDocker, SiMongodb, SiReact, SiNodedotjs, SiStripe, SiSocketdotio } from 'react-icons/si';


const techIcons: { [key: string]: JSX.Element } = {
  'Nest.js': <SiNestjs title="Nest.js" />,
  'TypeScript': <SiTypescript title="TypeScript" />,
  'PostgreSQL': <SiPostgresql title="PostgreSQL" />,
  'Docker': <SiDocker title="Docker" />,
  'React': <SiReact title="React" />,
  'JWT': <span className="tech-icon-text">JWT</span>,
  'MongoDB': <SiMongodb title="MongoDB" />,
  'Redis': <SiRedis title="Redis" />,
  'WebSocket': <SiSocketdotio title="WebSocket" />,
  'Node.js': <SiNodedotjs title="Node.js" />,
  'Telegraf.js': <span className="tech-icon-text">Telegraf</span>,
  'Stripe API': <SiStripe title="Stripe" />
};

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="project-card">
      <img src={project.image} alt={`Visual do projeto ${project.name}`} className="project-image" />
      <div className="project-content">
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="project-tech">
          {project.technologies.map(tech => (
            <span key={tech}>
      
              {techIcons[tech] || tech}
            </span>
          ))}
        </div>
        <div className="project-links">
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn">Ver no GitHub</a>
          {project.docsUrl && <a href={project.docsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Documentação</a>}
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Ver Aplicação</a>}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;