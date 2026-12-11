import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import About from '@/components/About';
import Capabilities from '@/components/Capabilities';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Page() {
  return (
    <>
      <a className="skip" href="#work">
        Skip to projects
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Projects />
        <About />
        <Capabilities />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <noscript>
        <style>{'.reveal{opacity:1!important;transform:none!important}.rise{opacity:1!important;transform:none!important}'}</style>
      </noscript>
    </>
  );
}
