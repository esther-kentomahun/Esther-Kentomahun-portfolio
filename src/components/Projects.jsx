import { FaGithub } from "react-icons/fa"
import projects from "../data/projects"
function Projects () {
   
    return (
        <section id="projects" className="py-2">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-brand mb-4">
                    My Projects
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {projects.map((project) => (
                        <div key={project.id} 
                            className="bg-cream h-full flex flex-col rounded-xl overflow-hidden border border-brand/20 shadow-sm hover:shadow-md transition-all duration-300">
                            <img src={project.image} alt={project.title} className="w-full h-48 object-contain bg-white"/>
                            <div className="p-6 flex flex-col flex-1">
                                <h3 className="text-xl font-bold text-brand">{project.title}</h3>
                                <p className="text-dark text-sm leading-relaxed mt-3">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2 mt-4">
                                    {project.technologies.map((technology) => (
                                        <span key={technology}
                                            className="bg-background text-brand text-xs font-semibold px-3 py-1 rounded-full">
                                            {technology}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex items-center justify-between mt-auto pt-5">
                                    <a href={project.liveLink}
                                       target="_blank"
                                       rel="noopener noreferrer"
                                       className="inline-block mt-5 bg-brand text-white px-5 py-2 rounded-lg font-semibold text-sm hover:opacity-90 transition">
                                       Live Demo
                                    </a>
                                    <a href={project.githubLink}
                                       target="_blank"
                                       rel="noopener noreferrer"
                                       aria-label={`View ${project.title} GitHub repository`}
                                       className="text-dark">
                                       <FaGithub size={26} />
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
export default Projects;