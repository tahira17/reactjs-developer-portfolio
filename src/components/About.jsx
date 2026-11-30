import React from "react";

const About = () => {
  const experiences = [
    {
      company: "TeReSol",
      role: "Frontend Engineer",
      duration: "Mar 2022 – Sep 2026",
      points: [
        "Developed 25+ end-to-end use cases for an enterprise banking application.",
        "Built reusable UI components using Vue.js and integrated REST APIs.",
        "Worked with FSM and XState to design complex workflows and improve application reliability.",
        "Contributed to legacy system modernization and frontend performance optimization.",
      ],
    },
    {
      company: "AdMill Communications",
      role: "Web Support & QA Associate",
      duration: "Aug 2020 – Mar 2022",
      points: [
        "Maintained websites and implemented UI updates.",
        "Performed cross-browser and cross-device testing.",
        "Identified, documented, and reported bugs to development teams.",
        "Collaborated with design and development teams to improve website quality.",
      ],
    },
  ];

  const skills = [
    "Vue.js",
    "React.js",
    "JavaScript (ES6+)",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "REST APIs",
    "XState / FSM",
  ];

  return (
    <section
      name="about"
      className="w-full min-h-screen bg-[#0d0c19] text-white flex items-center py-20"
    >
      <div className="max-w-7xl w-full mx-auto px-6 lg:px-10">
        {/* Main content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Introduction */}
          <div data-aos="fade-right" className="flex flex-col justify-center">
            <p className="text-purple-400 uppercase tracking-[0.3em] text-sm font-semibold mb-4">
              Get to know me
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-purple-400">Me</span>
            </h2>

            <div className="w-20 h-1 bg-purple-500 rounded-full mb-8"></div>

            <h3 className="text-2xl md:text-3xl font-semibold leading-snug mb-6">
              Hi, I'm Tahira Nawaz.
              <span className="text-purple-400"> Frontend Engineer</span>{" "}
              focused on modern UI, clean code, and great user experience.
            </h3>

            <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-5">
              I have 6 years of total experience across Frontend Engineering,
              Web Support, and Quality Assurance (2020–2026).
            </p>

            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              I enjoy turning complex requirements into scalable, maintainable
              interfaces and building applications that deliver meaningful user
              experiences.
            </p>
          </div>

          {/* Experience */}
          <div className="flex flex-col gap-6">
            {experiences.map((experience, index) => (
              <div
                key={experience.company}
                data-aos="fade-left"
                data-aos-delay={index * 150}
                className="bg-slate-900 border border-slate-700 rounded-2xl p-6 md:p-7 hover:border-purple-500/70 transition duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-5">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-white">
                      {experience.company}
                    </h3>
                    <p className="text-purple-400 font-medium mt-1">
                      {experience.role}
                    </p>
                  </div>

                  <span className="text-gray-500 text-sm whitespace-nowrap">
                    {experience.duration}
                  </span>
                </div>

                <ul className="space-y-3">
                  {experience.points.map((point, pointIndex) => (
                    <li
                      key={pointIndex}
                      className="flex gap-3 text-gray-400 text-sm md:text-base leading-relaxed"
                    >
                      <span className="text-purple-400 mt-1">▹</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Tech stack */}
        <div data-aos="fade-up" className="mt-14 lg:mt-16">
          <h3 className="text-sm uppercase tracking-[0.25em] text-gray-500 font-semibold mb-5">
            Technologies I work with
          </h3>

          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 text-gray-300 text-sm hover:border-purple-500 hover:text-purple-400 transition duration-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
