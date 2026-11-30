import React, { useEffect, useState } from "react";

const sections = [
  { id: "Home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const SideNavigator = () => {
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const updateProgress = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const currentProgress =
        scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;

      setProgress(Math.min(100, Math.max(0, currentProgress)));

      const marker = window.innerHeight * 0.45;

      let current = sections[0].id;

      sections.forEach(({ id }) => {
        const element = document.querySelector(`[name="${id}"]`);

        if (element && element.getBoundingClientRect().top <= marker) {
          current = id;
        }
      });

      setActiveSection(current);
    };

    updateProgress();

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const scrollToSection = (id) => {
    const element = document.querySelector(`[name="${id}"]`);

    element?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="fixed right-6 md:right-10 top-1/2 -translate-y-1/2 z-[100] hidden md:flex flex-col items-end">
      {/* Navigation Line */}
      <div className="relative h-64 w-[2px] bg-white/15 rounded-full">
        {/* Progress Fill */}
        <div
          className="absolute top-0 left-0 w-full bg-purple-400 rounded-full shadow-[0_0_12px_rgba(168,85,247,0.8)] transition-all duration-200"
          style={{ height: `${progress}%` }}
        />

        {/* Section Markers */}
        {sections.map((section, index) => {
          const position = (index / (sections.length - 1)) * 100;
          const isActive = activeSection === section.id;

          return (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              aria-label={`Go to ${section.label}`}
              className="group absolute left-1/2 -translate-x-1/2 flex items-center justify-center"
              style={{ top: `${position}%` }}
            >
              {/* Section Label */}
              <span
                className={`absolute right-7 whitespace-nowrap text-xs tracking-wider transition-all duration-300 ${
                  isActive
                    ? "opacity-100 text-purple-300"
                    : "opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 text-gray-300"
                }`}
              >
                {section.label}
              </span>

              {/* Marker */}
              <span
                className={`rounded-full border transition-all duration-300 ${
                  isActive
                    ? "w-3 h-3 bg-purple-400 border-purple-300 shadow-[0_0_12px_4px_rgba(168,85,247,0.5)]"
                    : "w-2 h-2 bg-[#0d0c19] border-purple-400 group-hover:bg-purple-400"
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SideNavigator;
