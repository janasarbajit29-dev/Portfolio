import React from "react";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center  bg-teal-400 px-6 md:px-16 text-white">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* LEFT SIDE */}
        <div className="text-left ml-24">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500 text-black text-sm mb-6">
            <i className="fa-solid fa-star"></i>
            6-Month MERN Internship Completed
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white">
            Hi I'm Sarbajit
          </h1>

          <h2 className="mt-4 text-xl md:text-2xl text-gray-900">
            MERN Stack Developer
          </h2>

          <p className="mt-6 text-black leading-relaxed max-w-xl">
            Hi, I'm Jana 👋 <br />
            MERN Stack Developer with hands-on experience in React, Node.js,
            Express, and MongoDB.
          </p>

          <div className="mt-10 flex gap-6 flex-wrap">
            <a
              href="/cv/Sarbajit_Jana_MERN_Developer_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download
              className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-xl shadow-lg"
            >
              <i className="fa-solid fa-download"></i>
              Download CV
            </a>

            <button className="flex items-center gap-2 border border-gray-600 hover:border-cyan-400 text-white px-6 py-3 rounded-xl">
              <i className="fa-solid fa-diagram-project"></i>
              View Projects
            </button>
          </div>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className=' w-90 h-90 mb-0 ml-40 rounded-full overflow-hidden shadow-lg'>
          <img src='profile.jpeg' alt='Portfolio'
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;
