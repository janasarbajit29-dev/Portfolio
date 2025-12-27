import React from "react";

const TechnicalSkills = () => {
  return (
    <section id="skills" className="py-24 from-black via-indigo-950 to-black bg-gray-800">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-cyan-400">
            Technical Skills
          </h2>
          <p className="mt-3 text-gray-400">
            Technologies and tools I work with
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Frontend */}
          <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 shadow-xl">
            <h3 className="text-xl font-semibold text-white mb-6">
              Frontend
            </h3>

            <div className="flex flex-wrap gap-3">
              {[
                "React",
                "JavaScript",
                "HTML5",
                "CSS3",
                "Tailwind CSS",
                "Redux",
                "Responsive Design",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-sm border border-cyan-500/20"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Backend */}
          <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 shadow-xl">
            <h3 className="text-xl font-semibold text-white mb-6">
              Backend
            </h3>

            <div className="flex flex-wrap gap-3">
              {[
                "Node.js",
                "Express",
                "REST APIs",
                "MongoDB",
                "Authentication",
                "JWT",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-sm border border-cyan-500/20"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Tools & Others */}
          <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 shadow-xl">
            <h3 className="text-xl font-semibold text-white mb-6">
              Tools & Others
            </h3>

            <div className="flex flex-wrap gap-3">
              {[
                "Git",
                "GitHub",
                "VS Code",
                "Postman",
                "npm",
                "Agile",
                "Problem Solving",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-sm border border-cyan-500/20"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TechnicalSkills;
