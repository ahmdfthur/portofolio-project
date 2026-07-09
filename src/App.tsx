import Navbar from "./components/Navbar";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";

function App() {
  return (
    <main className="bg-black text-white">
      <Navbar />

      <Hero />

      <About />

      <Experience />

      <Skills />

      <Projects />

      <Contact />
    </main>
  );
}

export default App;