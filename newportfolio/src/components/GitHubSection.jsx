import React from "react";

const repos = [
  {
    name: "ToDo App",
    desc: "Created a responsive To-Do app using React.js and Tailwind CSS with real-time task management and local storage.",
    lang: "React and Tailwind CSS",
    stars: 12,
  },
  {
    name: "Student-Management",
    desc: "Developed a full-stack Student Management System with Node.js, Express.js, and MongoDB, implementing complete CRUD operations.",
    lang: " Frontend- Html, CSS, JavaScript & Backend- MongoDB",
    stars: 18,
  },
  {
    name: "Portfolio-Website",
    desc: "Created a responsive To-Do app using React.js and Tailwind CSS with real-time task management and local storage.",
    lang: "React and Tailwind CSS",
    stars: 8,
  },
];

const GitHubSection = () => {
  return (
    <section className="py-24 from-black via-indigo-950 to-black bg-teal-400">
      <div className="max-w-6xl mx-auto px-6">

        {/* ===== GitHub Profile Heading ===== */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-shadow-gray-600">
            GitHub Profile
          </h2>
          <p className="mt-3 text-white">
            Explore my open-source contributions and projects
          </p>
        </div>

        {/* ===== Stats Cards ===== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">

          <div className="rounded-3xl bg-yellow-100 backdrop-blur-xl border border-white/10 
          p-8 text-center shadow-xl">
            <i className="fa-brands fa-github text-3xl text-cyan-400 mb-4"></i>
            <h3 className="text-3xl font-bold text-yellow-300">15+</h3>
            <p className="text-gray-600">Public Repos</p>
          </div>

          <div className="rounded-3xl bg-yellow-100 backdrop-blur-xl border border-white/10 
          p-8 text-center shadow-xl">
            <i className="fa-regular fa-star text-3xl text-cyan-400 mb-4"></i>
            <h3 className="text-3xl font-bold text-yellow-300">50+</h3>
            <p className="text-gray-600">Stars Earned</p>
          </div>

          <div className="rounded-3xl bg-yellow-100 backdrop-blur-xl border border-white/10 
          p-8 text-center shadow-xl">
            <i className="fa-solid fa-code-branch text-3xl text-cyan-400 mb-4"></i>
            <h3 className="text-3xl font-bold text-yellow-300">500+</h3>
            <p className="text-gray-600">Contributions</p>
          </div>

        </div>

        {/* ===== Recent Repositories ===== */}
        <h3 className="text-2xl font-semibold text-white mb-8">
          Recent Repositories
        </h3>

        <div className="space-y-6">
          {repos.map((repo, i) => (
            <div
              key={i}
              className="flex justify-between items-start gap-6 p-6 rounded-2xl 
              bg-gray-700 backdrop-blur-xl border border-white/10 shadow-lg"
            >
              <div>
                <h4 className="text-lg font-semibold text-cyan-400">
                  {repo.name}
                </h4>
                <p className="text-gray-400 mt-1">
                  {repo.desc}
                </p>

                <div className="flex items-center gap-2 mt-3 text-sm text-gray-400">
                  <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                  {repo.lang}
                </div>
              </div>

              <div className="flex items-center gap-1 text-gray-400 text-sm">
                <i className="fa-regular fa-star"></i>
                {repo.stars}
              </div>
            </div>
          ))}
        </div>

        {/* Button */}
        <div className="mt-10">
          <a
            href="https://github.com/janasarbajit29-dev"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl 
            bg-cyan-500 hover:bg-cyan-600 text-white shadow-lg"
          >
            <i className="fa-brands fa-github"></i>
            View Full Profile
            <i className="fa-solid fa-arrow-up-right-from-square text-sm"></i>
          </a>
        </div>

      </div>
    </section>
  );
};

export default GitHubSection;
