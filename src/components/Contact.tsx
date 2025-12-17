import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="text-center py-16 mt-16 border-t border-gray-700">
      <h2 className="text-3xl font-bold mb-4">Contato</h2>
      <p className="text-gray-400 mb-8">Sinta-se à vontade para entrar em contato comigo!</p>
      <div className="flex justify-center space-x-8">
        <a href="https://www.linkedin.com/in/kaique-cerqueira-bb3016272/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-cyan-400 transition-colors">
          <FaLinkedin size={32} />
        </a>
        <a href="https://github.com/Kaiqueav" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-cyan-400 transition-colors">
          <FaGithub size={32} />
        </a>
        <a href="kaiquedev23l@outlook.com" className="text-gray-300 hover:text-cyan-400 transition-colors">
          <FaEnvelope size={32} />
        </a>
      </div>
    </section>
  );
};

export default Contact;