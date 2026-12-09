import { GitHubIcon } from "./Icons";

function Projects() {
  const projects = [
    {
      id: 1,
      name: "Bennie Accessories",
      description:
        "A full-stack jewelry store with real payment processing. Built with React and Supabase — features product management, Paystack checkout with server-side payment verification, and a custom admin dashboard. Live and taking real orders.",
      tech: "React.TailwindCSS . Supabase . Paystack . Vercel",
      image: "/images/bennie-accessories.png",
      link: "https://bennieaccessories.vercel.app",
    },
    {
      id: 2,
      name: "BMW-GM",
      description:
        "BMW-GM is a web-based membership management system built with React, Tailwind CSS, and Supabase. It streamlines member registration, administrative record management, digital membership card generation, and QR-code verification. The platform combines a responsive interface with backend integration, authentication, and secure data management to deliver an organized and efficient membership experience.",
      tech: "React. Supabase. TailwindCSS",
      image: "/images/bmwgm.png",
      link: "https://www.bmwgm.com",
    },
    {
      id: 3,
      name: "AA-Zaura",
      description:
        "A sophisticated, fully responsive biography and legacy website for a prominent Nigerian businessman and political figure. Built with modern web technologies to deliver an editorial-quality digital presence.",
      tech: "React . TailwindCSS . Framer Motion . React Router, ReactHelmet Asyn(SEO metadata)",
      image: "/images/aa-zaura.png",
      link: "https://www.aa-zaura.com",
    },
    {
      id: 4,
      name: "LuxProperty",
      description:
        "A full-stack real estate platform built for a client, designed to showcase premium property listings and streamline client inquiries.",
      tech: "React .TailwindCSS. Supabase",
      image: "/images/luxproperty.png",
      link: "https://luxproperty.vercel.app",
    },
    {
      id: 5,
      name: "Ember & Ash",
      description:
        "Ember & Ash is a modern e-commerce restaurant website that enables customers to explore an interactive food menu, view meal details and prices, add items to a shopping cart, and proceed to checkout. Designed with a focus on visual appeal, usability, and responsive layouts, the platform delivers a convenient online food-ordering experience across devices.",
      tech: "HTML. CSS. Supabase . JAVASCRIPT",
      image: "/images/ember&ash.png",
      link: "https://restaurant-frontend-plum-beta.vercel.app",
    },
    {
      id: 6,
      name: "Swivo",
      description:
        "Swivo is a web-based logistics management platform designed to help logistics companies streamline their delivery operations, manage riders, track shipments, and monitor delivery activities from a centralized dashboard.",
      tech: "React . TailwindCSS . Supabase . Framer Motion . React Router",
      image: "/images/swivo-img.png",
      link: "https://swivo-logistics.vercel.app",
    },
  ];

  return (
    <section className="projects scroll-reveal" id="projects">
      <div className="section-header">
        <h2>Featured Work</h2>
        <p>
          From simple ideas to fully built experiences — here’s a look at what
          I’ve been creating.
        </p>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-image">
              <img src={project.image} alt={project.name} />
            </div>
            <div className="project-info">
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <p className="tech-stack">{project.tech}</p>
              <div className="project-links">
                <a href={project.link} className="project-link">
                  View Project →
                </a>
                <a
                  href="https://github.com/bennie84"
                  className="project-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitHubIcon />
                  View Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="projects-github">
        <p>
          Want to see more of my work? Explore the rest of my projects on
          GitHub.
        </p>
        <a
          href="https://github.com/bennie84"
          className="github-button"
          target="_blank"
          rel="noopener noreferrer"
        >
          <GitHubIcon />
          View More on GitHub
        </a>
      </div>
    </section>
  );
}

export default Projects;
