import { projects } from '../data/portfolioData'
import SectionHeading from './SectionHeading'
import ProjectCard from './ProjectCard'

export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-5 sm:px-8 py-24 sm:py-32">
      <SectionHeading eyebrow="~/projects" title="Projects" />

      <div className="mt-10 grid sm:grid-cols-2 gap-6">
        {projects.map((project, idx) => (
          <ProjectCard key={project.id} project={project} index={idx} />
        ))}
      </div>
    </section>
  )
}
