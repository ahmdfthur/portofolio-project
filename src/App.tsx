import Navbar from "./components/Navbar";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";

function App() {
  return (
    <main className="bg-black text-white">
      <Navbar />

      <Hero />

      <About />

      <Experience />
    </main>
  );
}

export default App;