import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import suaFoto from '../assets/sua-foto.jpg';

const About = () => {
  return (
    <section id="about" className="about-section">
      <img src={suaFoto} alt="Sua Foto Profissional" className="profile-photo" />
      <h1>Kaique Cerqueira</h1>
      <h2>Desenvolvedor Fullstack Nest.js e React.js</h2>
      <p className="elevator-pitch">
        Desenvolvedor backend focado em construir APIs robustas e escaláveis com Nest.js e TypeScript...
      </p>
      <div className="social-links">
        <a href="https://www.linkedin.com/in/kaique-cerqueira-bb3016272/" target="_blank" rel="noopener noreferrer"><FaLinkedin size={30} /></a>
        <a href="https://github.com/kaiqueav" target="_blank" rel="noopener noreferrer"><FaGithub size={30} /></a>
        <a href="mailto:seu-email@example.com"><FaEnvelope size={30} /></a>
      </div>
    </section>
  );
};
export default About;