
const projects = [
  {
    title: 'Fake News Reporting Web Application',
    period: 'Aug 2025 - Nov 2025',
    description:
      'Developed and deployed a crowd-sourced post verification web application using Vue.js, MySQL, Tailwind CSS, and AWS.',
    stack: 'Vue.js, MySQL, Tailwind CSS, AWS',
    links: [
      {
        href: 'https://github.com/chartchai-class/project-01-the-anti-fake-news-system-fakenono',
        label: 'Phase I Repository'
      },
      {
        href: 'https://github.com/chartchai-class/the-social-anti-fake-news-system-phase-ii-fakenono',
        label: 'Phase II Repository'
      }
    ]
  },
  {
    title: 'BookStore Web Application',
    period: 'Jan 2025 - Mar 2025',
    description:
      'Built and deployed a bookstore website using HTML, CSS, JavaScript, and AWS EC2 for cloud hosting.',
    stack: 'HTML, CSS, JavaScript, AWS EC2',
    links: [
      {
        href: 'https://github.com/WaiYanMoeLwin/term-project-section-702-ninja-turtles',
        label: 'Open Repository'
      }
    ]
  },
  {
    title: 'Asteroid Game',
    period: 'Oct 2024 - Nov 2024',
    description:
      'Developed a classic Asteroids-style arcade game using Java and JavaFX.',
    stack: 'Java, JavaFX',
    links: [
      {
        href: 'https://github.com/PhoneMyatKoKo/se233Project2',
        label: 'Open Repository'
      }
    ]
  },
  {
    title: 'Image Crop and Edge Detection',
    period: 'Aug 2024 - Sep 2024',
    description:
      'Created a Java/JavaFX image editing application with crop tools and multiple edge detection algorithms.',
    stack: 'Java, JavaFX, Maven',
    links: [
      {
        href: 'https://github.com/WaiYanMoeLwin/SE233Project1',
        label: 'Open Repository'
      }
    ]
  }
];

function Projects() {
  return (
    <div>
      <p className="eyebrow">Project Experience</p>
      <h2 className="section-title">Projects</h2>
      <div className="project-grid project-grid-wide">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-body">
              <p className="timeline-period">{project.period}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p className="project-stack">{project.stack}</p>
              {project.links && project.links.length > 0 ? (
                <>
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="text-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                    </a>
                  ))}
                </>
              ) : (
                <p className="project-note">Repository not publicly listed.</p>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Projects;
