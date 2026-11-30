import React from "react";
import CodeWave from "./CodeWave";
import "../assets/Home.css";
import { Link } from "react-scroll";
const Home = () => {
  return (
    <section className="hero" name="Home">
      {/* Full-section animated background */}
      <div className="hero-animation">
        <CodeWave />
      </div>

      {/* Hero content */}
      <div className="hero-content">
        <div className="hero-text">
          <p className="hero-greeting">Hello, I'm</p>

          <h1>Tahira Nawaz</h1>

          <h2>
            Software Engineer
            <span> | Frontend Focused</span>
          </h2>

          <p className="hero-description">
            I build scalable, responsive, and user-focused web applications with
            modern frontend technologies. Passionate about clean architecture,
            intuitive UI, and creating meaningful digital experiences.
          </p>

          <div className="hero-buttons">
            <Link
              to="projects"
              smooth={true}
              duration={600}
              offset={-20}
              className="btn btn-primary cursor-pointer"
            >
              Explore My Work
            </Link>
            <Link
              to="contact"
              smooth={true}
              duration={600}
              offset={-20}
              className="btn btn-outline cursor-pointer"
            >
              Let's Connect
            </Link>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/tahira17"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
