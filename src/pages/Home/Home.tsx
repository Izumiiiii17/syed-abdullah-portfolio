import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../../components/Hero/Hero';
import { About } from '../../components/About/About';
import { Skills } from '../../components/Skills/Skills';
import { Projects } from '../../components/Projects/Projects';
import { GithubSection } from '../../components/Github/GithubSection';
import { Experience } from '../../components/Experience/Experience';
import { Education } from '../../components/Education/Education';
import { Contact } from '../../components/Contact/Contact';

export function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 80);
      }
    }
  }, [hash]);

  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <GithubSection />
      <Experience />
      <Education />
      <Contact />
    </main>
  );
}
