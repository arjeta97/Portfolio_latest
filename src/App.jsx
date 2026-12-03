import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Herobanner";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import CvSection from "./components/CvSection";
import Contact from "./components/Contact";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-[#080d18] dark:text-white">
      <Navbar
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode((current) => !current)}
      />
      <main>
        <Hero darkMode={darkMode} />
        <About darkMode={darkMode} />
        <Skills darkMode={darkMode} />
        <Projects darkMode={darkMode} />
        <CvSection darkMode={darkMode} />
        <Contact darkMode={darkMode} />
      </main>
    </div>
  );
}

export default App;
