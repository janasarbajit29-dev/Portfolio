import React, { useRef, useState } from "react";
import { FolderGit2, ArrowRight, ExternalLink, Code2, ChevronDown, ChevronUp } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const container = useRef();
  const cardsRef = useRef([]);
  const [expandedCards, setExpandedCards] = useState({});

  const toggleExpand = (id) => {
    setExpandedCards((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      // Refresh ScrollTrigger calculations after DOM layout change
      setTimeout(() => ScrollTrigger.refresh(), 350);
      return next;
    });
  };

  const projects = [
    {
      id: 1,
      title: "Jewelry E-commerce Website",
      badge: "Full Stack",
      shortDescription:
        "An elegant jewelry e-commerce platform designed to deliver a premium online shopping experience, with a focus on beautiful product presentation, intuitive navigation, and a refined visual identity.",
      extendedDescription:
        "Features a luxury jewelry-focused storefront built with React and Tailwind CSS, including interactive 'Watch & Buy' reels showcase, hover-zoom product image gallery, customer reviews, and responsive mobile navigation. Provides live debounced search, category filtering, and price sliders. Includes full shopping workflows with persistent cart management, wishlists, and multi-step checkout. Powered by an Express.js and MongoDB backend featuring JWT authentication, Google OAuth, Zod validation, and Cloudinary media handling.",
      image: "/projects/jewelry.png",
      tags: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT"],
      demoUrl: "https://julears.vercel.app",
      githubUrl: "https://github.com/Rakesh20052022/julears",
    },
    {
      id: 2,
      title: "AURA AI Chatbot",
      badge: "AI Web App",
      shortDescription:
        "A personal AI chatbot designed with a modern interface and a Python-powered backend, combining a friendly user experience with a modular authentication and database architecture.",
      extendedDescription:
        "Completed Implementation: Features a responsive dark-themed AI workspace built in React and Tailwind CSS, complete with conversation navigation and dynamic composers. Implemented end-to-end user authentication with signup/login forms, client validation (React Hook Form, Zod), and centralized Zustand store. Backed by a modular FastAPI Python architecture connected to PostgreSQL via SQLAlchemy ORM and Alembic migrations. Employs secure user data handling with salted bcrypt password hashing and stateless JWT bearer authentication.\n\nArchitecture In-Progress: Backend RAG pipeline with pgvector semantic retrieval, streaming AI responses, and browser speech synthesis greetings are in active development.",
      image: "/projects/aura.jpg",
      tags: ["FastAPI", "Python", "PostgreSQL", "SQLAlchemy", "React", "Tailwind CSS", "JWT"],
      demoUrl: "https://ai-chatbot-lime-rho.vercel.app",
      githubUrl: "https://github.com/janasarbajit29-dev/Ai-chatbot",
    },
  ];

  useGSAP(() => {
    // Staggered card entry
    gsap.fromTo(cardsRef.current, 
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container.current,
          start: "top 85%",
        }
      }
    );
  }, { scope: container });

  return (
    <section id="projects" ref={container} className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-emerald-400">
              <FolderGit2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-3xl font-serif font-bold text-white tracking-tight">Portfolio Projects</h2>
            </div>
          </div>

          {/* View All Projects Link */}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-emerald-400 hover:text-white font-semibold text-sm transition-all group"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>

        </div>

        {/* PROJECTS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => {
            const isExpanded = Boolean(expandedCards[project.id]);

            return (
              <div
                key={project.id}
                ref={(el) => (cardsRef.current[index] = el)}
                className="bg-slate-800 rounded-3xl overflow-hidden border border-slate-700 flex flex-col group hover:-translate-y-2 hover:rotate-1 hover:shadow-2xl hover:shadow-emerald-400/20 transition-all duration-300"
              >
                {/* IMAGE PREVIEW & BADGE */}
                <div className="relative h-52 overflow-hidden bg-slate-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop";
                    }}
                  />
                  
                  {/* Dark Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-800 via-slate-800/20 to-transparent" />

                  {/* Category Badge Top Right */}
                  <div className="absolute top-4 right-4 z-10">
                    <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-emerald-400 text-xs font-semibold backdrop-blur-md flex items-center gap-1.5 shadow-lg">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      {project.badge}
                    </span>
                  </div>

                  {/* Hover Quick Actions */}
                  <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-11 h-11 rounded-full bg-emerald-400 text-slate-950 flex items-center justify-center font-bold hover:scale-110 transition-transform shadow-[0_0_15px_rgba(251,176,45,0.6)]"
                      title="Live Preview"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-11 h-11 rounded-full bg-slate-800 text-white border border-slate-600 flex items-center justify-center font-bold hover:scale-110 transition-transform shadow-lg"
                      title="View Source Code"
                    >
                      <Code2 className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                {/* CARD BODY */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                      {project.title}
                    </h3>

                    {/* Short Description & Expandable Details */}
                    <div className="mb-5">
                      <p
                        className={`text-slate-300 text-sm leading-relaxed ${
                          isExpanded ? "" : "line-clamp-2"
                        }`}
                        style={
                          !isExpanded
                            ? {
                                display: "-webkit-box",
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                              }
                            : {}
                        }
                      >
                        {project.shortDescription}
                      </p>

                      {/* Smooth Collapsible Extended Description */}
                      <div
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${
                          isExpanded
                            ? "max-h-[600px] opacity-100 mt-3 pt-3 border-t border-slate-700/60"
                            : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="space-y-2.5">
                          {project.extendedDescription.split("\n\n").map((para, pIdx) => (
                            <p key={pIdx} className="text-slate-300 text-xs leading-relaxed">
                              {para}
                            </p>
                          ))}
                        </div>
                      </div>

                      {/* Subtle See More / See Less Link */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleExpand(project.id);
                        }}
                        className="inline-flex items-center gap-1.5 mt-2.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer focus:outline-none"
                        aria-expanded={isExpanded}
                      >
                        <span>{isExpanded ? "See Less" : "See More"}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    {/* Tech Tags Pills */}
                    <div className="flex flex-wrap items-center gap-2 mb-6">
                      {project.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Bottom Action Area */}
                    <div className="pt-4 border-t border-slate-700 flex items-center justify-between">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-white transition-colors group/demo"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover/demo:-translate-y-0.5 group-hover/demo:translate-x-0.5" />
                        </a>
                      )}
                      <a
                        href={project.demoUrl || project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 group/link ml-auto"
                      >
                        <span className="text-xs text-slate-400 font-medium group-hover/link:text-emerald-400 transition-colors">
                          Explore Project
                        </span>
                        <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-400 group-hover/link:bg-emerald-400 group-hover/link:text-slate-950 transition-all duration-300 shadow-lg">
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </a>
                    </div>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Projects;
