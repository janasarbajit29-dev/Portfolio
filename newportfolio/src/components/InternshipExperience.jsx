import React from "react";

const InternshipExperience = () => {
  return (
    <section className="py-24 from-black via-indigo-950 to-black bg-teal-400">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-700">
            Internship Experience
          </h2>
          <p className="mt-3 text-white">
            Real-world experience building production applications
          </p>
        </div>

        {/* Main Card */}
        <div className="rounded-3xl bg-gray-800 backdrop-blur-xl border border-white/10 shadow-2xl p-10 md:p-14">

          {/* Role Header */}
          <div className="flex items-start gap-4 mb-8">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 text-xl">
              <i className="fa-solid fa-briefcase"></i>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-white">
                MERN Stack Developer Intern
              </h3>
              <p className="text-gray-400">Institute for Advanced Learning and Skill Development</p>

              <div className="flex flex-wrap gap-6 mt-2 text-sm text-gray-400">
                <span className="flex items-center gap-2">
                  <i className="fa-regular fa-calendar"></i>
                  6 Months (2025)
                </span>
                <span className="flex items-center gap-2">
                  <i className="fa-solid fa-location-dot"></i>
                  Onsite
                </span>
              </div>
            </div>
          </div>

          {/* Responsibilities */}
          <h4 className="text-lg font-semibold text-white mb-6">
            Key Responsibilities & Achievements
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">

            <div className="rounded-2xl bg-white/5 border border-white/10 p-5 flex gap-4">
              <i className="fa-solid fa-laptop-code text-cyan-400 text-xl mt-1"></i>
              <p className="text-gray-300">
                Built responsive web applications using React and Tailwind CSS
              </p>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-5 flex gap-4">
              <i className="fa-solid fa-screwdriver-wrench text-cyan-400 text-xl mt-1"></i>
              <p className="text-gray-300">
                Developed RESTful APIs with Node.js and Express
              </p>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-5 flex gap-4">
              <i className="fa-solid fa-database text-cyan-400 text-xl mt-1"></i>
              <p className="text-gray-300">
                Implemented database schemas and queries using MongoDB
              </p>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-5 flex gap-4">
              <i className="fa-solid fa-users text-cyan-400 text-xl mt-1"></i>
              <p className="text-gray-300">
                Collaborated with team using Git and Agile methodologies
              </p>
            </div>

          </div>

          {/* Technologies */}
          <h4 className="text-lg font-semibold text-white mb-4">
            Technologies Used
          </h4>

          <div className="flex flex-wrap gap-3">
            {["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Git"].map(
              (tech) => (
                <span
                  key={tech}
                  className="px-4 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-sm border border-cyan-500/20"
                >
                  {tech}
                </span>
              )
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default InternshipExperience;
