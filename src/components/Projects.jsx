import { useState } from 'react'
import { ExternalLink, Github, Star } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const COLORS = ['#00f5d4', '#f700ff', '#00b4d8', '#ffe74c', '#ff6b6b']

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false)
  const color = COLORS[index % COLORS.length]

  return (
    <div className={`glass-card rounded-2xl overflow-hidden transition-all duration-300 group ${hovered ? '-translate-y-2' : ''}`}
         onMouseEnter={() => setHovered(true)}
         onMouseLeave={() => setHovered(false)}>

      {/* Image / placeholder */}
      <div className="h-48 relative overflow-hidden"
           style={{ background: `linear-gradient(135deg,${color}15,${color}05,#0d0d15)` }}>
        {project.image_url ? (
          <img src={project.image_url} alt={project.title}
               className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display font-bold text-6xl opacity-10" style={{ color }}>
              {project.title.slice(0, 2).toUpperCase()}
            </span>
            <div className="absolute inset-0 opacity-20"
                 style={{ backgroundImage: `linear-gradient(${color}20 1px,transparent 1px),linear-gradient(90deg,${color}20 1px,transparent 1px)`, backgroundSize: '24px 24px' }} />
          </div>
        )}
        {project.featured && (
          <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-full bg-black/60 backdrop-blur-sm border border-[#ffe74c]/30">
            <Star size={10} className="text-[#ffe74c] fill-[#ffe74c]" />
            <span className="font-mono text-[#ffe74c] text-[10px]">FEATURED</span>
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 h-0.5" style={{ background: color }} />
      </div>

      <div className="p-6">
        <h3 className="font-display font-bold text-white text-lg mb-1 group-hover:text-[#00f5d4] transition-colors">
          {project.title}
        </h3>
        {project.subtitle && (
          <p className="font-mono text-white/30 text-xs mb-3 tracking-wide">{project.subtitle}</p>
        )}
        <p className="font-body text-white/50 text-sm leading-relaxed mb-5">{project.description}</p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech?.map((tag) => (
            <span key={tag} className="px-2.5 py-1 rounded-md font-mono text-[11px] border"
                  style={{ borderColor: `${color}30`, color: `${color}cc`, background: `${color}0d` }}>
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3 pt-4 border-t border-white/5">
          {project.github_url && project.github_url !== '#' && (
            <a href={project.github_url} target="_blank" rel="noopener noreferrer"
               className="flex items-center gap-1.5 text-white/40 hover:text-white text-xs font-body transition-colors">
              <Github size={14} /> GitHub
            </a>
          )}
          {project.live_url && (
            <a href={project.live_url} target="_blank" rel="noopener noreferrer"
               className="flex items-center gap-1.5 text-white/40 hover:text-[#00f5d4] text-xs font-body transition-colors ml-auto">
              <ExternalLink size={14} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Projects({ data = [] }) {
  const headRef = useScrollReveal()

  return (
    <section id="projects" className="py-28 bg-[#0a0a0f] relative overflow-hidden">
      <div className="absolute left-0 bottom-0 w-96 h-96 opacity-5 pointer-events-none rounded-full"
           style={{ background: 'radial-gradient(circle,#00f5d4,transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={headRef} className="reveal text-center mb-16">
          <span className="font-mono text-[#00f5d4] text-xs tracking-[0.3em] uppercase">03 // Projects</span>
          <h2 className="font-display font-bold text-4xl md:text-6xl mt-3">
            Things I've <span className="gradient-text">built</span>
          </h2>
          <p className="font-body text-white/40 mt-4 text-sm max-w-lg mx-auto">
            A selection of projects spanning full-stack development, API design, and system architecture.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {data.map((project, i) => <ProjectCard key={project.id} project={project} index={i} />)}
        </div>

        {data.length === 0 && (
          <p className="text-center text-white/20 font-mono text-sm py-12">Loading projects...</p>
        )}
      </div>
    </section>
  )
}
