import React, { useRef } from "react";
import { FolderGit2, ArrowRight, ExternalLink, Code2 } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const container = useRef();
  const cardsRef = useRef([]);

  const projects = [
    {
      id: 1,
      title: "FinTrack Dashboard",
      badge: "Full Stack",
      description: "A modern finance dashboard for tracking expenses, budgets and analytics.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Chart.js"],
      demoUrl: "https://github.com",
      githubUrl: "https://github.com",
    },
    {
      id: 2,
      title: "ShopVista E-commerce",
      badge: "Full Stack",
      description: "Feature-rich e-commerce platform with secure payments and admin panel.",
      image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=800&auto=format&fit=crop",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
      demoUrl: "https://github.com",
      githubUrl: "https://github.com",
    },
    {
      id: 3,
      title: "Taskify AI",
      badge: "Web App",
      description: "AI-powered productivity app to manage tasks, deadlines and team collaboration.",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop",
      tags: ["Next.js", "OpenAI API", "Prisma", "PostgreSQL"],
      demoUrl: "https://github.com",
      githubUrl: "https://github.com",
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
              <h2 className="text-3xl font-serif font-bold text-white tracking-tight">Selected Work</h2>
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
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
                  <p className="text-slate-300 text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>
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

                  {/* Bottom Action Arrow */}
                  <div className="pt-4 border-t border-slate-700 flex items-center justify-between">
                    <span className="text-xs text-slate-400 font-medium group-hover:text-emerald-400 transition-colors">Explore Project</span>
                    <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-400 group-hover:bg-emerald-400 group-hover:text-slate-950 transition-all duration-300 shadow-lg">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
