import {
  Suspense,
  lazy,
} from "react";

import Hero from "./sections/Hero";

const About = lazy(
  () => import("./sections/About")
);

const Experience = lazy(
  () => import("./sections/Experience")
);

const Skills = lazy(
  () => import("./sections/Skills")
);

const Projects = lazy(
  () => import("./sections/Projects")
);

const Contact = lazy(
  () => import("./sections/Contact")
);

const Footer = lazy(
  () => import("./sections/Footer")
);

export default function App() {
  return (
    <>
      <Hero />

      <Suspense fallback={null}>
        <About />

        <Experience />

        <Skills />

        <Projects />

        <Contact />

        <Footer />
      </Suspense>
    </>
  );
}