import Header from './components/Header';
import Hero from './components/Hero';
import About from './pages/About';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import Contact from './pages/Contact';

const App = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <section id="home">
          <Hero />
        </section>
        <section id="about" className="border-t border-zinc-800/80">
          <About />
        </section>
        <section id="projects" className="border-t border-zinc-800/80">
          <Projects />
        </section>
        <section id="skills" className="border-t border-zinc-800/80">
          <Skills />
        </section>
        <section id="contact" className="border-t border-zinc-800/80">
          <Contact />
        </section>
      </main>

      <footer className="border-t border-zinc-800/80 py-8">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <span>Sarabdeep Singh Bilkhu</span>
          <span>Built with React &amp; Tailwind CSS</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
