import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="min-h-screen px-6 py-20 bg-bg text-text">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-accent text-center mb-12">
          Contact Me
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <form
            action="mailto:kanavpreetsingh2005@gmail.com"
            method="POST"
            encType="text/plain"
            className="bg-[#0F1E35] p-6 rounded-xl shadow-md space-y-4"
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="w-full px-4 py-2 bg-bg text-text border border-accent rounded focus:outline-none"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="w-full px-4 py-2 bg-bg text-text border border-accent rounded focus:outline-none"
            />
            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              required
              className="w-full px-4 py-2 bg-bg text-text border border-accent rounded focus:outline-none"
            ></textarea>
            <button
              type="submit"
              className="w-full px-4 py-2 border border-accent text-accent hover:bg-accent hover:text-bg rounded transition"
            >
              Send Email
            </button>
          </form>

          <div className="bg-[#0F1E35] p-6 rounded-xl shadow-md space-y-6 text-center md:text-left">
            <div>
              <h3 className="text-lg font-semibold text-accent mb-2">
                WhatsApp
              </h3>
              <a
                href="https://wa.me/918699201868"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text hover:text-accent underline"
              >
                Message me on WhatsApp
              </a>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-accent mb-2">
                LinkedIn
              </h3>
              <a
                href="https://www.linkedin.com/in/kanavpreet-singh-khurana-b1544b316/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text hover:text-accent underline"
              >
                View my LinkedIn Profile
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
