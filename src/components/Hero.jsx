
import React from "react";
import myimg from './images/myimg.jpg'

function Hero() {
  return (
    <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <img
      alt="Tailwind CSS hero component"
      src={myimg}
      className="max-w-sm rounded-lg shadow-2x1"
    />
    
    <div>
      <h1 className="text-4xl font-bold">Prasad Lagad</h1>
      <h2 className="text-2xl font-bold">Computer Scinece And Engineering Student</h2>
      <p className="py-6">
       I am passionate about web development and love learning  new technologies to bulid useful projects.
      </p>
      <button className="btn btn-primary">View My Projects</button>
    </div>
  </div>
</div>
  );
}

export default Hero;
