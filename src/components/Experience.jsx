import { useRef, useEffect, useState } from 'react'
import { Briefcase, MapPin, Calendar } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal'

function ExpCard({ exp, index }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => setVisible(true), index * 180); obs.unobserve(el) }
    }, { threshold: 0.15 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [index])

  const bullets = Array.isArray(exp.description) ? exp.description : [exp.description]

  return (
    <div ref={ref}
         className={`relative pl-12 md:pl-16 transition-all duration-700 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>

      {/* Dot */}
      <div className={`absolute left-0 top-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-500 ${
        exp.is_current
          ? 'border-[#00f5d4] bg-[#00f5d4]/20 shadow-[0_0_12px_rgba(0,245,212,0.5)]'
          : 'border-[#f700ff]/60 bg-[#f700ff]/10'
      }`}>
        <div className={`w-2 h-2 rounded-full ${exp.is_current ? 'bg-[#00f5d4] animate-pulse' : 'bg-[#f700ff]/60'}`} />
      </div>

      {/* Vertical line */}
      <div className="absolute left-[9px] top-5 bottom-0 w-px timeline-line" />

      {/* Card */}
      <div className="glass-card rounded-2xl p-6 mb-8 hover:-translate-y-1 transition-transform duration-300 group">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
          <div>
            <h3 className="font-display font-bold text-white text-xl group-hover:text-[#00f5d4] transition-colors">
              {exp.role}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <Briefcase size={13} className="text-[#00f5d4]" />
              <span className="font-body text-[#00f5d4] text-sm font-medium">{exp.company}</span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            {exp.is_current && (
              <span className="px-2.5 py-0.5 rounded-full bg-[#00f5d4]/10 border border-[#00f5d4]/30 font-mono text-[10px] text-[#00f5d4] tracking-wide">
                CURRENT
              </span>
            )}
            <div className="flex items-center gap-1.5 text-white/30 text-xs font-mono">
              <Calendar size={11} /> {exp.start_date} — {exp.end_date}
            </div>
            {exp.location && (
              <div className="flex items-center gap-1.5 text-white/30 text-xs font-mono">
                <MapPin size={11} /> {exp.location}
              </div>
            )}
          </div>
        </div>

        <ul className="flex flex-col gap-2">
          {bullets.map((point, i) => (
            <li key={i} className="flex items-start gap-3 text-white/50 text-sm font-body leading-relaxed">
              <span className="mt-2 w-1 h-1 rounded-full bg-[#00f5d4] shrink-0" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function Experience({ data = [] }) {
  const headRef = useScrollReveal()

  return (
    <section id="experience" className="py-28 bg-[#050507] relative overflow-hidden">
      <div className="absolute right-0 top-1/2 w-96 h-96 opacity-5 pointer-events-none rounded-full"
           style={{ background: 'radial-gradient(circle,#f700ff,transparent 70%)' }} />

      <div className="max-w-4xl mx-auto px-6">
        <div ref={headRef} className="reveal text-center mb-16">
          <span className="font-mono text-[#00f5d4] text-xs tracking-[0.3em] uppercase">04 // Experience</span>
          <h2 className="font-display font-bold text-4xl md:text-6xl mt-3">
            Where I've <span className="gradient-text">worked</span>
          </h2>
        </div>

        <div className="relative">
          {data.map((exp, i) => <ExpCard key={exp.id} exp={exp} index={i} />)}
        </div>

        {data.length === 0 && (
          <p className="text-center text-white/20 font-mono text-sm py-12">Loading experience...</p>
        )}
      </div>
    </section>
  )
}
