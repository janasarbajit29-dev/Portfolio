import React from "react";

const FeaturedProjects = () => {
  return (
    <section
      id="projects"
      className="py-24 bg-gray-800 from-[#020617] via-[#0f172a] to-[#020617]"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-cyan-400">
            Featured Projects
          </h2>
          <p className="mt-3 text-gray-400">
            Real-world applications built with modern technologies
          </p>
        </div>

        {/* PROJECT LIST */}
        <div className="space-y-12">

          {/* ===== Project 1 ===== */}
          <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl p-10 md:p-14 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

            {/* Image */}
            <div className="rounded-2xl p-6 bg-blue-100">
              <img
                src="1st-image.png"
                alt="Portfolio Website"
                className="rounded-xl w-full h-56 object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>

            {/* Content */}
            <div>
              <h3 className="text-2xl font-semibold text-white mb-4">
                Portfolio Website
              </h3>

              <p className="text-gray-400 mb-6">
                Designed and developed a modern, fully responsive portfolio website
                using React.js, Vite, and Tailwind CSS.
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                {["React", "Tailwind CSS"].map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-sm border border-cyan-500/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a href="#" className="px-6 py-2 rounded-xl bg-cyan-500 text-white text-sm hover:bg-cyan-600">
                  Live Demo
                </a>
                <a href="https://github.com/janasarbajit29-dev/Portfolio" className="px-6 py-2 rounded-xl bg-white/10 text-white text-sm border border-white/10">
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* ===== Project 2 ===== */}
          <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl p-10 md:p-14 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

            <div className="rounded-2xl p-6 bg-blue-100">
              <img
                src="2nd-image.jpeg"
                alt="ToDo App"
                className="rounded-xl w-full h-56 object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-white mb-4">
                ToDo App
              </h3>

              <p className="text-gray-400 mb-6">
                Built a responsive To-Do application using React.js and Tailwind CSS
                with real-time task updates and local storage.
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                {["React", "Tailwind CSS"].map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-sm border border-cyan-500/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a href="#" className="px-6 py-2 rounded-xl bg-cyan-500 text-white text-sm">
                  Live Demo
                </a>
                <a href="https://github.com/janasarbajit29-dev/Todo_app" className="px-6 py-2 rounded-xl bg-white/10 text-white text-sm border border-white/10">
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* ===== Project 3 ===== */}
          <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl p-10 md:p-14 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

            <div className="rounded-2xl p-6 bg-blue-100">
              <img
                src="3rd-image.jpg"
                alt="Student Management System"
                className="rounded-xl w-full h-56 object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-white mb-4">
                Student Management System
              </h3>

              <p className="text-gray-400 mb-6">
                Developed a full-stack Student Management System using Node.js,
                Express.js, MongoDB with complete CRUD operations.
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                {["HTML", "CSS", "JavaScript", "MongoDB"].map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-sm border border-cyan-500/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a href="#" className="px-6 py-2 rounded-xl bg-cyan-500 text-white text-sm">
                  Live Demo
                </a>
                <a href="https://github.com/janasarbajit29-dev/student_management" className="px-6 py-2 rounded-xl bg-white/10 text-white text-sm border border-white/10">
                  GitHub
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
