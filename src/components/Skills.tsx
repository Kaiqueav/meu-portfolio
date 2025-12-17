interface SkillCategoryProps {
  title: string;
  skills: string[];
}
const SkillCategory: React.FC<SkillCategoryProps> = ({ title, skills }) => (
  <div className="skill-category">
    <h3>{title}</h3>
    <ul>
      {skills.map(skill => <li key={skill}>{skill}</li>)}
    </ul>
  </div>
);

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <h2>Habilidades & Tecnologias</h2>
      <div className="skills-grid">
        <SkillCategory title="Linguagens" skills={['TypeScript', 'JavaScript']} />
        {/* ...outras categorias... */}
      </div>
    </section>
  );
};
export default Skills;