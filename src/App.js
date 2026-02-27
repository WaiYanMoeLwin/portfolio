import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';

function App() {
  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <section id="home" className="site-section hero-section">
          <div className="section-inner">
            <Home />
          </div>
        </section>

        <section id="projects" className="site-section">
          <div className="section-inner">
            <Projects />
          </div>
        </section>

        <section id="skills" className="site-section section-alt">
          <div className="section-inner">
            <Skills />
          </div>
        </section>

        <section id="education" className="site-section">
          <div className="section-inner">
            <Education />
          </div>
        </section>

        <section id="contact" className="site-section section-alt">
          <div className="section-inner">
            <Contact />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
