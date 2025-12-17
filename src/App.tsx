import About from './components/About';
import Project from './components/Project';
import Skills from './components/Skills';
import Contact from './components/Contact';
import './App.css'; // Importação do nosso CSS

function App() {
  return (
    <div className="portfolio-app"> {/* Classe principal para o fundo e fonte */}
      <div className="container">
        <header>
          <About />
        </header>
        <main>
          <Project />
          <Skills />
        </main>
        <footer>
          <Contact />
        </footer>
      </div>
    </div>
  );
}
export default App;