import React, { useState, useEffect } from "react";
const LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(() => {
    try {
      const id = typeof window !== 'undefined' && window.location.hash ? window.location.hash.replace('#', '') : 'home';
      return LINKS.some((l) => l.id === id) ? id : 'home';
    } catch {
      return 'home';
    }
  });

  const handleLinkClick = (id) => {
    setOpen(false);
    setActive(id);
  };

  useEffect(() => {
    const sections = LINKS
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "0px 0px -50% 0px",
        threshold: 0.25,
      }
    );

    sections.forEach((sec) => observer.observe(sec));



    return () => observer.disconnect();
  // LINKS is a static constant — safe to exclude from deps
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-xl font-bold text-cyan-400">website</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => handleLinkClick(l.id)}
                className={`${active === l.id ? "text-white font-semibold border-b-2 border-cyan-400 pb-1" : "text-gray-300"} hover:text-white cursor-pointer`}
                aria-current={active === l.id ? "true" : undefined}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul> 

        {/* Mobile toggle */}
        <button
          className="md:hidden text-gray-300"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((s) => !s)}
        >
          <i className={`fa-solid ${open ? "fa-xmark" : "fa-bars"}`}></i>
        </button>

        {/* Desktop Button */}
        <button className="hidden md:inline-block bg-cyan-500 hover:bg-cyan-600 text-white px-5 py-2 rounded-lg text-sm">
          Hire Me
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-black border-t border-white/10">
          <ul className="flex flex-col gap-4 px-6 py-6">
            {LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={() => handleLinkClick(l.id)}
                  className={`${active === l.id ? "text-white font-semibold border-b-2 border-cyan-400 pb-1" : "text-gray-300"} block hover:text-white`}
                  aria-current={active === l.id ? "true" : undefined}
                >
                  {l.label}
                </a>
              </li>
            ))}

            <li>
              <button onClick={() => setOpen(false)} className="w-full bg-cyan-500 hover:bg-cyan-600 text-white px-5 py-2 rounded-lg text-sm">
                Hire Me
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
