
import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import SkillCards from "./components/Skillcard";
import Skills from "./props/Skills";
import Project from "./props/Project";
import ProjectCard from "./components/ProjectCard";
import Contact from "./components/Contact";

const App = () => {
  return (
    <>
      <Navbar />

      <section id="home">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="skills" className="py-10">
        <h2 className="text-3xl font-bold text-center mb-8">
          My Skills
        </h2>

        <div className="flex flex-wrap gap-10 justify-center">
          {Skills.map((SkillCard) => (
            <SkillCards
              key={SkillCard.id}
              image={SkillCard.image}
              head={SkillCard.head}
              description={SkillCard.description}
              badge={SkillCard.badge}
            />
          ))}
        </div>
      </section>

      <section id="projects" className="py-10">
        <h2 className="text-3xl font-bold text-center mb-8">
          My Projects
        </h2>

        <div className="flex flex-wrap gap-10 justify-center">
          {Project.map((ProjectCard) => (
            <SkillCards
              key={ProjectCard.id}
              image={ProjectCard.image}
              head={ProjectCard.head}
              description={ProjectCard.description}
              badge={ProjectCard.badge}
            />
          ))}
        </div>
      </section>

      <section id="contact" className="py-10">
        <h2 className="text-3xl font-bold text-center mb-8">
          Contact Me
        </h2>

        <Contact />
      </section>
    </>
  );
};

export default App;
