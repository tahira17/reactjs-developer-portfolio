import React from "react";

import HTML from "../assets/html.png";
// import CSS from "../assets/css.png";
import JavaScript from "../assets/javascript.png";
import ReactImg from "../assets/react.png";
import VueJs from "../assets/VuejsLogo.png";
import GitHub from "../assets/github.png";
import Tailwind from "../assets/tailwind.png";
import postman from "../assets/Postman.png";
import gitlab from "../assets/gitlab.png";
import dbeaver from "../assets/dbeaver.png";
import xstate from "../assets/xstate.svg";
const Skills = () => {
  const skills = [
    { name: "React.js", image: ReactImg },
    { name: "Vue.js", image: VueJs },
    { name: "JavaScript", image: JavaScript },
    { name: "HTML5", image: HTML },
    { name: "Tailwind CSS", image: Tailwind },
    { name: "GitHub", image: GitHub },
    { name: "GitLab", image: gitlab },
    { name: "Postman", image: postman },
    { name: "DBeaver", image: dbeaver },
    { name: "XState", image: xstate },
  ];

  return (
    <section
      name="skills"
      className="relative z-0 w-full min-h-screen bg-[#0d0c19] text-white flex items-center py-20"
    >
      <div className="max-w-7xl w-full mx-auto px-6 lg:px-10">
        {/* Heading */}
        <div data-aos="fade-up" className="mb-12">
          <p className="text-purple-400 uppercase tracking-[0.3em] text-sm font-semibold mb-4">
            Beyond Frontend Development
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            Technical Skills <span className="text-purple-400">& Tools</span>
          </h2>

          <div className="w-20 h-1 bg-purple-500 rounded-full mb-6"></div>

          <p className="text-gray-400 text-base md:text-lg max-w-2xl leading-relaxed">
            My experience extends beyond frontend development to state
            management, API integration and testing, database tools, and version
            control, giving me a broader perspective on the software development
            process.
          </p>
        </div>

        {/* Skills Grid */}
        <div
          data-aos="fade-up"
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
        >
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="min-h-[145px] flex flex-col items-center justify-center gap-4 bg-slate-900 border border-slate-700 rounded-2xl p-5 hover:border-purple-500 hover:-translate-y-1 transition duration-300"
            >
              {skill.image ? (
                <img
                  src={skill.image}
                  alt={`${skill.name} logo`}
                  className="w-12 h-12 object-contain"
                />
              ) : (
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                  <span className="text-xl font-bold">
                    {skill.name.charAt(0)}
                  </span>
                </div>
              )}

              <span className="text-gray-300 text-sm font-medium text-center">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
