
import React from "react";

function About() {
  return (
    <div 
  className="hero min-h-screen"
  style={{
    backgroundImage:
      "url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8gNeuwuD7hpz73vCh8ZbKPuUuwVSytWUQgvru1Hp0vQ&s=10)",
  }}
>
  <div className="hero-overlay"></div>
  <div className="hero-content text-neutral-content text-center">
    <div className="max-w-md">
      <h1 className="mb-5 text-5xl font-bold">Hello there</h1>
      <p className="mb-5">
       I'm a passionate Computer Science & Engineering student who loves coding,
        creating websites, and exploring new technologies. I enjoy learning new skills,
         solving problems, and turning creative ideas into reality. My goal is to become
          a skilled software developer and build innovative solutions.
      </p>
      <button className="btn btn-primary">Contact Me</button>
    </div>
  </div>
</div>
  );
}

export default About;