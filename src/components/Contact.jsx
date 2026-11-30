import React, { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail, HiCheck, HiOutlineClipboardCopy } from "react-icons/hi";

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("");
  const email = "tahiranawaz12345@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    const formData = new FormData(e.target);
    formData.append("access_key", "bbb8deef-5fe8-46bb-8541-cbe5133afc17");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        e.target.reset();
        setTimeout(() => setStatus(""), 4000);
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <section
      name="contact"
      className="w-full min-h-screen py-20 bg-[#0d0c19] text-white flex justify-center items-center px-4"
    >
      <div className="max-w-7xl mx-auto px-2 lg:px-8 w-full">
        {/* Section Heading */}
        <div data-aos="fade-up" className="mb-12">
          <p className="text-purple-400 uppercase tracking-[0.3em] text-sm font-semibold mb-4">
            Get In Touch
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            Let's <span className="text-purple-400">Connect</span>
          </h2>

          <div className="w-20 h-1 bg-purple-500 rounded-full mb-6"></div>

          <p className="text-gray-400 text-base md:text-lg max-w-2xl leading-relaxed">
            I'm currently open to remote Software Engineering opportunities
            across frontend and broader software development roles. Feel free to
            reach out directly or send me a message using the form.
          </p>
        </div>

        {/* Two-Column Layout */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Direct Contact */}
          <div data-aos="fade-right" className="flex flex-col gap-5">
            <a
              href="https://www.linkedin.com/in/tahira-nawaz-6a0792130/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between px-6 py-5 rounded-xl bg-[#171528] border border-[#302b49] text-white font-semibold hover:border-purple-500 hover:bg-[#1d1a35] transition duration-300 group"
            >
              <span>Connect on LinkedIn</span>
              <FaLinkedin
                size={26}
                className="text-purple-400 group-hover:scale-110 transition"
              />
            </a>

            <a
              href="https://github.com/tahira17"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between px-6 py-5 rounded-xl bg-[#171528] border border-[#302b49] text-white font-semibold hover:border-purple-500 hover:bg-[#1d1a35] transition duration-300 group"
            >
              <span>Explore My GitHub</span>
              <FaGithub
                size={26}
                className="text-purple-400 group-hover:scale-110 transition"
              />
            </a>

            {/* <a
              href={`mailto:${email}`}
              className="flex items-center justify-between px-6 py-5 rounded-xl bg-[#171528] border border-[#302b49] text-white font-semibold hover:border-purple-500 hover:bg-[#1d1a35] transition duration-300 group"
            >
              <span>Send an Email</span>
              <HiOutlineMail
                size={27}
                className="text-purple-400 group-hover:scale-110 transition"
              /> */}
            {/* </a> */}
            {/*  */}
            {/* Copy Email */}
            <div className="flex items-center justify-between gap-3 px-4 py-4 rounded-xl bg-[#171528] border border-[#302b49]">
              <span className="text-sm sm:text-base text-gray-300 font-medium truncate">
                {email}
              </span>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex items-center gap-2 px-3 py-2 text-sm font-semibold rounded-lg bg-purple-500 text-white hover:bg-purple-600 transition cursor-pointer shrink-0"
              >
                {copied ? (
                  <>
                    <HiCheck size={18} /> Copied
                  </>
                ) : (
                  <>
                    <HiOutlineClipboardCopy size={18} /> Copy
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Direct Message Form */}
          <form
            onSubmit={handleSubmit}
            data-aos="fade-left"
            className="flex flex-col gap-5 bg-[#171528] border border-[#302b49] p-6 md:p-8 rounded-2xl"
          >
            <h3 className="text-2xl font-bold mb-1">
              Send Me a <span className="text-purple-400">Message</span>
            </h3>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="w-full p-4 rounded-lg border border-[#302b49] bg-[#0d0c19] text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="w-full p-4 rounded-lg border border-[#302b49] bg-[#0d0c19] text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition"
            />

            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              required
              className="w-full p-4 rounded-lg border border-[#302b49] bg-[#0d0c19] text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition resize-none"
            ></textarea>

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full px-6 py-3.5 rounded-lg bg-purple-500 text-white font-bold hover:bg-purple-600 transition duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === "sending" ? "Sending..." : "Let's Collaborate"}
            </button>

            {status === "success" && (
              <p className="text-green-400 font-semibold text-sm text-center">
                Thanks! Your message has been sent.
              </p>
            )}

            {status === "error" && (
              <p className="text-red-400 font-semibold text-sm text-center">
                Something went wrong. Please email me directly or check your
                access key.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
