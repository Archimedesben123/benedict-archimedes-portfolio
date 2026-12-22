"use client";
import Image from "next/image";
import type { ReactNode } from "react";
import { FormEvent, useState } from "react";

const navigation = ["About", "Skills", "Projects", "Education", "Contact"];
const skills = [
  { name: "HTML", group: "Frontend", mark: "5" },
  { name: "CSS", group: "Frontend", mark: "✳" },
  { name: "JavaScript", group: "Frontend", mark: "JS" },
  { name: "TypeScript", group: "Frontend", mark: "TS" },
  { name: "React", group: "Frontend", mark: "⚛" },
  { name: "Next.js", group: "Frontend", mark: "N" },
  { name: "Node.js", group: "Backend", mark: "⬡" },
  { name: "C++", group: "Programming", mark: "C+" },
  { name: "Git", group: "Tools", mark: "⌘" },
  { name: "GitHub", group: "Tools", mark: "◉" },
];
const projects = [
  {
    number: "01",
    icon: "⌘",
    title: "Point of Sale System",
    description: "A POS system project focused on supporting sales and recording transactions.",
    note: "Project details to add",
  },
  {
    number: "02",
    icon: "✳",
    title: "Transaction App",
    description: "A group project exploring how an app can help people manage transactions.",
    note: "Collaborative group project",
  },
  {
    number: "03",
    icon: "◈",
    title: "Website Development",
    description: "Website work focused on creating polished, powerful digital experiences.",
    note: "Selected website work",
  },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Benedict Archimedes, home">
        <span className="brand-mark">AB<span>.</span></span>
        <span className="brand-name">Adu-Twum Benedict</span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span /><span />
      </button>
      <nav id="site-navigation" className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
        {navigation.map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>
        ))}
        <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let’s talk <Arrow diagonal /></a>
      </nav>
    </header>
  );
}

function SectionHeading({ eyebrow, title, detail }: { eyebrow: string; title: ReactNode; detail?: string }) {
  return (
    <div className="section-heading">
      <div><p className="eyebrow"><span />{eyebrow}</p><h2>{title}</h2></div>
      {detail && <p className="heading-detail">{detail}</p>}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow"><span />AVAILABLE FOR LEARNING & COLLABORATION</p>
        <h1>Hi, I’m Adu-Twum<br /><span>Benedict.</span></h1>
        <p className="hero-role">Aspiring Full-Stack Developer <i>✳</i></p>
        <p className="hero-intro">I’m learning to build thoughtful digital experiences, bringing clean interfaces and reliable technology together one project at a time.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">View my projects <Arrow diagonal /></a>
          <a className="button button-secondary" href="#contact">Contact me <Arrow /></a>
        </div>
        <div className="hero-meta"><span><i className="status-dot" /> Based in Accra, Ghana</span><span> Computer Science · ATU</span></div>
      </div>
      <div className="hero-visual" aria-label="Profile photograph area">
        <div className="portrait-frame">
          <div className="portrait-grid" />
          <div className="portrait-halo" />
          <Image className="portrait-image" src="/images/profile.jpg" alt="Portrait of Benedict Archimedes" width={560} height={680} priority unoptimized />
          <div className="portrait-initials" aria-hidden="true">AB<span>.</span></div>
          <div className="portrait-caption"><span>THE DEVELOPER</span><span>01 / 01</span></div>
        </div>
        <div className="float-card"><span className="float-icon">✳</span><span>Curious by nature<br /><b>Building every day</b></span></div>
        <span className="hero-index">PORTFOLIO <b>2025 — 26</b></span>
      </div>
      <a className="scroll-cue" href="#about"><span />SCROLL TO EXPLORE</a>
    </section>
  );
}

function About() {
  return (
    <section className="about-section section-wrap" id="about">
      <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>The person behind<br />the <span className="gradient-text">pixels.</span></>} detail="Curious mind. Student of the craft. Future builder of things that matter." />
      <div className="about-grid">
        <div className="about-image-wrap">
          <div className="about-image-placeholder">
            <Image className="about-photo" src="/images/about.jpeg" alt="Benedict Archimedes" width={777} height={1012} />
          </div>
          <span className="image-note">A little more about the person behind the code.</span>
        </div>
        <div className="about-copy">
          <p className="about-lead">I’m a Computer Science student at Accra Technical University, on a journey to become a professional software developer.</p>
          <p>My interest in technology keeps growing with every concept I explore and every challenge I get to work through. I enjoy understanding how the pieces of an application fit together, from the first interface detail to the logic behind it.</p>
          <p>Right now, I’m building my foundation across frontend and backend development while sharpening my programming skills. I’m here to learn, make useful things, and keep getting better at the craft.</p>
          <div className="about-facts"><div><span>01</span><b>Frontend development</b></div><div><span>02</span><b>Backend development</b></div><div><span>03</span><b>Programming & problem solving</b></div></div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="skills-section section-wrap" id="skills">
      <SectionHeading eyebrow="WHAT I’M LEARNING" title={<>Tools of the <span className="gradient-text">trade.</span></>} detail="A growing toolkit for taking ideas from first sketch to working software." />
      <div className="skills-grid">{skills.map((skill, index) => <article className="skill-card" key={skill.name}><div className="skill-top"><span className="skill-mark">{skill.mark}</span><span className="skill-number">{String(index + 1).padStart(2, "0")}</span></div><h3>{skill.name}</h3><p>{skill.group}</p></article>)}</div>
      <p className="skills-note"><span>✳</span> These are technologies I’m studying and practising as I grow my skills.</p>
    </section>
  );
}

function Projects() {
  return (
    <section className="projects-section section-wrap" id="projects">
      <SectionHeading eyebrow="SELECTED WORK" title={<>Projects &<br /><span className="gradient-text">experiments.</span></>} detail="A few things I’ve worked on while learning to build useful software and websites." />
      <div className="project-grid">{projects.map((project, index) => <article className="project-card" key={project.number}>
        <div className={`project-art art-${index + 1}`}><div className="art-lines" /><span className="project-count">PROJECT / {project.number}</span><div className="project-placeholder-icon">{project.icon}</div><span className="art-caption">BENEDICT<br />ARCHIMEDES</span></div>
        <div className="project-content"><div className="project-status"><span />{project.note}</div><h3>{project.title}</h3><p>{project.description}</p><div className="project-tags"><span>Technologies to add</span></div><div className="project-links"><span>GitHub <b>Link to add</b></span><span>Live demo <b>Link to add</b></span></div></div>
      </article>)}</div>
      <p className="projects-footnote">Project technology details and links can be added when available.</p>
    </section>
  );
}

function Education() {
  return (
    <section className="education-section section-wrap" id="education">
      <SectionHeading eyebrow="THE LEARNING PATH" title={<>Grounded in <span className="gradient-text">curiosity.</span></>} detail="Every new skill starts with a willingness to learn." />
      <article className="education-card"><div className="education-icon">ATU<span>↗</span></div><div className="education-info"><p className="education-label"> COMPUTER SCIENCE</p><h3>Accra Technical University</h3><p className="education-place">Accra, Ghana <span>·</span> Currently studying</p><p className="education-description">Building a strong foundation in computing, programming, and the principles that power modern software.</p><div className="education-tags"><span>Computer Science</span><span>Software Development</span><span>Learning in progress</span></div></div><div className="education-dates"><span></span><b></b><small></small></div></article>
    </section>
  );
}


function Contact() {
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity()) {
      return;
    }

    const formData = new FormData(form);

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    setIsSubmitting(true);
    setStatus("Sending your message...");

    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const result = await response.json();

      if (!response.ok) {
        setStatus(result.error || "Sorry, your message could not be sent. Please try again.");
        return;
      }

      setStatus("Your message has been sent successfully!");
      form.reset();
    } catch {
      setStatus("Could not reach the message service. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="contact-section section-wrap" id="contact">
      <div className="contact-panel">
        <div className="contact-copy">
          <p className="eyebrow">
            <span />LET’S CONNECT
          </p>

          <h2>
            Have an idea?
            <br />
            <span className="gradient-text">Let’s talk.</span>
          </h2>

          <p>
            I’m always glad to connect with people who care about
            building useful things and learning along the way.
          </p>

          <a href="mailto:adutwumofosu2@gmail.com" className="email-link">
            Email me <Arrow diagonal />
          </a>

          <div className="contact-decoration">✳</div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Your name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="What should I call you?"
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
          />

          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
            maxLength={254}
          />

          <label htmlFor="message">Your message</label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Tell me a little about it…"
            required
            minLength={10}
            maxLength={5000}
          />

          <button
            className="button button-primary form-submit"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Sending..." : "Send message"}
            <Arrow diagonal />
          </button>

          <p className="form-note" aria-live="polite">
            {status || "I'd love to hear from you. Send me a message!"}
          </p>
        </form>
      </div>
    </section>
  );
}


function Footer() {
  return <footer className="site-footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">AB<span>.</span></span><span className="brand-name">Benedict Archimedes</span></a><p>Thoughtfully built, one line at a time.</p><div className="footer-links"><span>GitHub <small>Profile link coming soon</small></span><span>LinkedIn <small>Profile link coming soon</small></span></div><span className="copyright">© Adu-Twum Benedict</span></footer>;
}

export default function Portfolio() {
  return <><Header /><main><Hero /><About /><Skills /><Projects /><Education /><Contact /></main><Footer /></>;
}
