import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { projects, sideProjects, personalInfo } from '../data/portfolio'
import { gsap } from '../lib/gsap'
import './Projects.css'

const ExternalLink = ({ url, children }) => (
  <a href={url} target="_blank" rel="noopener noreferrer" className="project-link">
    {children}
  </a>
)

const TechList = ({ items }) => (
  <div className="project-tech">
    {items.map((tag) => (
      <span key={tag} className="tech-tag">
        {tag}
      </span>
    ))}
  </div>
)

const Projects = () => {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      const blocks = gsap.utils.toArray('.projects-reveal', sectionRef.current)

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        blocks.forEach((block) => {
          gsap.from(block, {
            autoAlpha: 0,
            y: 20,
            duration: 0.5,
            immediateRender: false,
            scrollTrigger: { trigger: block, start: 'top 90%', once: true },
          })
        })
      })

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(blocks, { autoAlpha: 1, y: 0 })
      })
    },
    { scope: sectionRef }
  )

  return (
    <section id="projects" className="projects" ref={sectionRef}>
      <div className="projects-header projects-reveal">
        <h2 className="section-title">Selected Work</h2>
        <a
          href={personalInfo.social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="view-all"
        >
          GitHub
        </a>
      </div>

      <div className="projects-grid projects-reveal">
        {projects.map((project) => (
          <article key={project.title} className="project-card">
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <ul className="project-points">
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <TechList items={project.tech} />
          </article>
        ))}
      </div>

      <p className="projects-cta projects-reveal">
        Have a similar problem to solve? <a href="#contact" className="project-link">Let&apos;s talk</a>
      </p>

      <div className="side-projects projects-reveal">
        <h3 className="side-projects-title">More work &amp; skills</h3>
        <ul>
          {sideProjects.map((item) => (
            <li key={item.title}>
              {item.url ? (
                <ExternalLink url={item.url}>{item.title}</ExternalLink>
              ) : (
                <span className="side-project-name">{item.title}</span>
              )}
              <span className="tech-tag">{item.skills}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Projects
