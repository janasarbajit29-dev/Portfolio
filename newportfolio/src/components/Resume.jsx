import React from "react";

const Resume = () => {
    return (
        <section id="about" className="py-24 from-black via-indigo-950 to-black bg-gray-800">
            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-cyan-400">
                        Resume Overview
                    </h2>
                    <p className="mt-3 text-gray-400">
                        A comprehensive look at my skills and experience
                    </p>
                </div>

                {/* 🔥 BIG OUTER BORDER CARD */}
                <div className="rounded-3xl bg-black backdrop-blur-xl p-10 md:p-14 border border-white/10 shadow-2xl">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                        {/* LEFT SIDE */}
                        <div className="space-y-10">

                            {/* Technical Skills */}
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400">
                                    <i className="fa-solid fa-code"></i>
                                </div>
                                <div>
                                    <h4 className="text-white font-semibold text-lg">
                                        Technical Skills
                                    </h4>
                                    <p className="text-gray-400 text-sm">
                                        MERN Stack, REST APIs, Git
                                    </p>
                                </div>
                            </div>

                            {/* Experience */}
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400">
                                    <i className="fa-solid fa-briefcase"></i>
                                </div>
                                <div>
                                    <h4 className="text-white font-semibold text-lg">
                                        Experience
                                    </h4>
                                    <p className="text-gray-400 text-sm">
                                        6 Months MERN Internship
                                    </p>
                                </div>
                            </div>

                            {/* Projects */}
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-pink-500/20 text-pink-400">
                                    <i className="fa-solid fa-diagram-project"></i>
                                </div>
                                <div>
                                    <h4 className="text-white font-semibold text-lg">
                                        Projects
                                    </h4>
                                    <p className="text-gray-400 text-sm">
                                        5+ Full-Stack Applications
                                    </p>
                                </div>
                            </div>

                        </div>

                        {/* RIGHT SIDE */}
                        <div className="rounded-2xl bg-white border border-white/10 p-10 flex flex-col items-center justify-center text-center bg-g-200">

                            <div className="w-16 h-16 mb-6 flex items-center justify-center rounded-full bg-cyan-500/20 text-cyan-400 text-2xl">
                                <i className="fa-solid fa-file-lines"></i>
                            </div>

                            <p className="text-gray-600 mb-8 max-w-sm">
                                Professional resume highlighting technical skills,
                                project experience, and academic background.
                            </p>

                            <a
                                href="/cv/Sarbajit_Jana_MERN_Developer_CV.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                download
                                className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-xl shadow-lg"
                            >
                                <i className="fa-solid fa-download"></i>
                                Download Resume (PDF)

                            </a>

                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default Resume;
