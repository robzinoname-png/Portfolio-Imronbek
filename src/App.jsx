
import React from "react";
import "./App.css";

const skills = [
  {
    icon: "▣",
    name: "HTML",
    description:
      "Semantic document structure, accessible landmarks, and clean SEO-ready markup.",
    footer: "Semantic Markup",
  },
  {
    icon: "▤",
    name: "CSS",
    description:
      "Flexbox, CSS Grid, glassmorphism, custom properties, and smooth keyframe animations.",
    footer: "Grid & Motion",
  },
  {
    icon: "⚛",
    name: "React",
    description:
      "Reusable UI components, hooks-based state management, and dynamic single-page flows.",
    footer: "Component UI",
  },
  {
    icon: "≋",
    name: "Tailwind CSS",
    description:
      "Utility-first styling, responsive breakpoints, dark mode tokens, and rapid UI iteration.",
    footer: "Design Tokens",
  },
];

const projects = [
  {
    name: "Nexus Analytics UI",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900",
    description:
      "Interactive SaaS telemetry dashboard with responsive KPI cards, dark glassmorphic panels, and filterable metric views.",
    tags: ["React", "Tailwind CSS", "HTML"],
    demo: "#",
    github: "#",
  },
  {
    name: "Vortex Storefront",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=900",
    description:
      "Minimalist tech hardware e-commerce storefront featuring category filtering, slide-out cart state, and responsive product grids.",
    tags: ["React", "CSS", "Tailwind CSS"],
    demo: "#",
    github: "#",
  },
  {
    name: "Pulse Sprint Board",
    image:
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=900",
    description:
      "Developer task tracker with status columns, priority badges, and keyboard-friendly quick task creation.",
    tags: ["HTML", "Tailwind CSS", "React"],
    demo: "#",
    github: "#",
  },
];

function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        <span className="logo-icon">I</span>
        <span>IMRONBEK</span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      <a href="#contact" className="download-btn">
        ↓ &nbsp; Download CV
      </a>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="tag">
          <span className="dot" />
          Frontend Developer · Mars IT School
        </div>

        <h1>Hi, I'm Imronbek</h1>

        <p>
          I'm a dedicated Frontend Developer and student at
          Mars IT School building fast, responsive, and
          visually refined web interfaces with React,
          Tailwind CSS, and modern web standards.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View My Projects <span>→</span>
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>
      </div>

      <div className="hero-image-card">
        <img
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200"
          alt="Developer workspace"
        />

        <div className="image-footer">
          <span>〈〉 React · Tailwind CSS</span>
          <span>@Just_Imron</span>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about section" id="about">
      <div className="about-text">
        <span className="section-label">About Me</span>

        <h2>
          Crafting clean, modern web
          <br />
          experiences with precision
        </h2>

        <p>
          I'm Imronbek, a frontend developer focused on
          turning ideas into responsive, accessible, and
          smooth web applications. Every interface I build
          starts with semantic structure, thoughtful spacing,
          and clean component architecture.
        </p>

        <p>
          Currently sharpening my engineering skills as a
          student at Mars IT School, I spend my time mastering
          React state patterns, Tailwind CSS design systems,
          and interactive UI craftsmanship.
        </p>
      </div>

      <div className="about-card">
        <div className="school-header">
          <div className="school-icon">⌂</div>

          <div>
            <h3>Mars IT School</h3>
            <span>Frontend Development Student</span>
          </div>
        </div>

        <div className="info-row">
          <span>Core Stack</span>
          <span>HTML, CSS, React, Tailwind</span>
        </div>

        <div className="info-row">
          <span>Focus</span>
          <span>Responsive UI & SPA</span>
        </div>

        <div className="info-row">
          <span>Telegram</span>
          <span>@Just_Imron</span>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <span className="section-label">My Skills</span>

      <h2>Core technologies I build with</h2>

      <p className="section-description">
        A focused frontend toolkit for structuring semantic
        markup, styling fluid layouts, and shipping interactive
        React applications.
      </p>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <div className="skill-icon">{skill.icon}</div>
            <h3>{skill.name}</h3>
            <p>{skill.description}</p>
            <span>{skill.footer}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <span className="section-label">My Projects</span>

      <h2>Selected frontend work</h2>

      <p className="section-description">
        Practical web applications built with clean component
        architecture, responsive grids, and refined dark-mode
        interfaces.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.name}>
            <img
              src={project.image}
              alt={project.name}
            />

            <div className="project-content">
              <h3>{project.name}</h3>

              <p>{project.description}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="project-buttons">
                <a href={project.demo}>
                  ↗ Live Demo
                </a>

                <a href={project.github}>
                  〈〉 GitHub
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const name = form.name.value;
    const email = form.email.value;
    const message = form.message.value;

    const subject = encodeURIComponent(
      `Portfolio message from ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href =
      `mailto:robinzononame@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-info">
        <span className="section-label">Contact</span>

        <h2>
          Let's build
          <br />
          something together
        </h2>

        <p className="contact-description">
          Have a frontend project, collaboration idea, or
          internship opportunity? Reach out directly via
          Telegram, email, or the contact form.
        </p>

        <a
          href="https://t.me/Just_Imron"
          target="_blank"
          rel="noreferrer"
          className="contact-link"
        >
          <span className="contact-icon">➤</span>
          <span>
            Telegram
            <strong>@Just_Imron</strong>
          </span>
          <span className="external-arrow">↗</span>
        </a>

        <a
          href="mailto:robinzononame@gmail.com"
          className="contact-link"
        >
          <span className="contact-icon">✉</span>
          <span>
            Email
            <strong>robinzononame@gmail.com</strong>
          </span>
          <span className="external-arrow">↗</span>
        </a>

        <div className="social-links">
          <span className="section-label">Social Links</span>

          <div>
            <a
              href="https://t.me/Just_Imron"
              target="_blank"
              rel="noreferrer"
            >
              Telegram
            </a>

            <a href="#" target="_blank" rel="noreferrer">
              GitHub
            </a>

            <a href="#" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Alex Morgan"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="✉  you@example.com"
              required
            />
          </div>
        </div>

        <div className="form-group message-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            placeholder="Tell me about your project or idea..."
            rows="5"
            required
          />
        </div>

        <button type="submit" className="primary-btn send-btn">
          Send Message <span>➤</span>
        </button>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="logo">
        <span className="logo-icon">I</span>
        <span>IMRONBEK</span>
      </a>

      <div className="footer-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      <p>© 2026 Imronbek. All rights reserved.</p>
    </footer>
  );
}

function App() {
  return (
    <div className="portfolio">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
