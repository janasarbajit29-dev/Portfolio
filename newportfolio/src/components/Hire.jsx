import React from "react";

const Hire = () => {
  return (
    <section className="py-24 from-black via-indigo-950 to-black bg-teal-400">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-700">
            Why Hire Me?
          </h2>
          <p className="mt-3 text-white">
            What makes me stand out as a developer
          </p>
        </div>

        {/* BIG OUTER CARD */}
        <div className="rounded-3xl bg-gray-600 backdrop-blur-xl p-10 md:p-14 border border-white/10 shadow-2xl">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

            {/* Card 1 */}
            <div className="rounded-2xl bg-red-300 border border-white/10 p-8">
              <div className="w-12 h-12 mb-4 flex items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400">
                <i className="fa-solid fa-bolt"></i>
              </div>
              <h4 className="text-white font-semibold text-lg mb-2">
                Fast Learner
              </h4>
              <p className="text-gray-800 text-sm">
                Quickly adapts to new technologies and frameworks.
                Completed MERN stack internship with excellence.
              </p>
            </div>

            {/* Card 2 */}
            <div className="rounded-2xl bg-red-300 border border-white/10 p-8">
              <div className="w-12 h-12 mb-4 flex items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400">
                <i className="fa-solid fa-code"></i>
              </div>
              <h4 className="text-white font-semibold text-lg mb-2">
                Clean Code
              </h4>
              <p className="text-gray-800 text-sm">
                Writes maintainable, well-documented code following
                industry best practices and design patterns.
              </p>
            </div>

            {/* Card 3 */}
            <div className="rounded-2xl bg-red-300 border border-white/10 p-8">
              <div className="w-12 h-12 mb-4 flex items-center justify-center rounded-xl bg-pink-500/20 text-pink-400">
                <i className="fa-solid fa-lightbulb"></i>
              </div>
              <h4 className="text-white font-semibold text-lg mb-2">
                Problem Solver
              </h4>
              <p className="text-gray-800 text-sm">
                Strong analytical skills with a passion for solving
                complex problems through creative solutions.
              </p>
            </div>

            {/* Card 4 */}
            <div className="rounded-2xl bg-red-300 border-white/10 p-8">
              <div className="w-12 h-12 mb-4 flex items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400">
                <i className="fa-solid fa-rocket"></i>
              </div>
              <h4 className="text-white font-semibold text-lg mb-2">
                Project Experience
              </h4>
              <p className="text-gray-800 text-sm">
                Built multiple full-stack applications from scratch
                with production-ready code and deployment.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hire;
