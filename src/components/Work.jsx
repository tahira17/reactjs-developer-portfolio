import React from "react";
import { data } from "../data/data.js";

const Work = () => {
  const project = data;

  return (
    <section
      name="projects"
      className="w-full min-h-screen bg-[#0d0c19] text-white py-20"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Heading */}
        <div data-aos="fade-up" className="mb-12">
          <p className="text-purple-400 uppercase tracking-[0.3em] text-sm font-semibold mb-4">
            My Portfolio
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            Featured <span className="text-purple-400">Projects</span>
          </h2>

          <div className="w-20 h-1 bg-purple-500 rounded-full mb-6"></div>

          <p className="text-gray-400 text-base md:text-lg max-w-2xl leading-relaxed">
            A selection of projects showcasing my frontend development skills,
            UI implementation, and experience building interactive web
            applications.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {project.map((item, index) => (
            <div
              key={item.name || index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="group relative h-64 md:h-72 overflow-hidden rounded-2xl border border-[#302b49] bg-[#171528]"
            >
              {/* Project Image */}
              <div
                style={{ backgroundImage: `url(${item.image})` }}
                className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-[#0d0c19]/80 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col items-center justify-center p-5 text-center">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-6">
                  {item.name}
                </h3>

                <div className="flex flex-wrap justify-center gap-3">
                  {item.github && (
                    <a
                      href={item.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-lg bg-white text-[#7162d0] font-semibold hover:bg-purple-100 transition"
                    >
                      Code
                    </a>
                  )}

                  {item.live && (
                    <a
                      href={item.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-lg bg-purple-500 text-white font-semibold hover:bg-purple-600 transition"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </div>

              {/* Always-visible project name on mobile */}
              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-[#0d0c19] to-transparent md:opacity-0 md:group-hover:opacity-0">
                <h3 className="text-white font-semibold text-lg">
                  {item.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
