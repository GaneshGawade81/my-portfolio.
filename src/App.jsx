
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import useScrollReveal from "./hooks/useScrollReveal";
import "./App.css";
import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";

function App() {
  useScrollReveal();

  const [theme, setTheme] = useState(() => {
  return localStorage.getItem("portfolio-theme") || "dark";
});

useEffect(() => {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("portfolio-theme", theme);
}, [theme]);

const toggleTheme = () => {
  setTheme((previousTheme) =>
    previousTheme === "dark" ? "light" : "dark"
  );
};
  return (
    <>
    <button
  className="theme-toggle"
  onClick={toggleTheme}
  aria-label="Toggle dark and light mode"
  title="Toggle theme"
>
  {theme === "dark" ? <Sun size={22} /> : <Moon size={22} />}
</button>
      <Navbar />
      <Home />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Experience />
      <Certifications/>

      
    </>
  );
}

export default App;
