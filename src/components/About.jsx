import React from "react";

const About = () => {
  return (
    <div
      name="about"
      className="w-full h-screen bg-hero_pattern bg-cover bg-no-repeat bg-bottom text-gray-900"
    >
      <div className="flex flex-col justify-center items-center w-full h-full">
        <div className="max-w-[1000px] w-full grid grid-cols-2  gap-8 -mt-10 sm:mt-0">
          <div data-aos="zoom-in" className="sm:text-right pb-8 pl-4">
            <p className="text-4xl font-bold inline border-b-4 border-gray-900">
              About
            </p>
          </div>
          <div></div>
        </div>
        <div className="max-w-[1500px] w-full grid sm:grid-cols-2 gap-8 px-4">
          <div data-aos="zoom-in" className="sm:text-right text-4xl font-bold">
            <p>
              Hi, I'm Tahira Nawaz — Frontend Engineer focused on modern UI,
              clean code, and great user experience
            </p>
          </div>
          <div data-aos="zoom-in">
            <ul className="list-disc list-inside space-y-2 font-bold">
              <li>
                Frontend Engineer with 6 years of total experience across
                frontend development, web support, and QA (2020–2026).
              </li>
              <li>
                Core stack: Vue.js, React, JavaScript (ES6+), HTML5, CSS3,
                Tailwind CSS, REST API integration, and cross-browser QA.
              </li>
              <li>
                Experience: Built 20+ end-to-end banking system features at
                TeReSol (Mar 2022 – Sep 2026) after starting in web support and
                QA at AdMill Communications (Aug 2020 – Mar 2022).
              </li>
              <li>
                Current status: Focused on clean, accessible interfaces and
                currently open to remote Frontend Engineer roles.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
