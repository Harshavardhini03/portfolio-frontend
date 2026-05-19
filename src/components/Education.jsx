import { useRef, useEffect, useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const COLORS = ['#00f5d4', '#f700ff', '#00b4d8']

function EduCard({ edu, index }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const color = COLORS[index % COLORS.length]

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => setVisible(true), index * 150); obs.unobserve(el) }
    }, { threshold: 0.2 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [index])

  return (
    <div ref={ref}
         className={`glass-card rounded-2xl p-6 group hover:-translate-y-2 transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      {/* Top accent */}
      <div className="h-px -mx-6 mb-6" style={{ background: `linear-gradient(90deg,${color}80,transparent)` }} />

      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
           style={{ background: `${color}15`, border: `1px solid ${color}30` }}>
        {edu.icon || '🎓'}
      </div>

      <h3 className="font-display font-bold text-white text-lg mb-1 group-hover:text-[#00f5d4] transition-colors leading-snug">
        {edu.degree}
      </h3>
      <p className="font-body text-white/50 text-sm mb-4">{edu.institution}</p>

      <div className="flex items-center justify-between pt-4 border-t border-white/5">
        <span className="font-mono text-xs" style={{ color }}>{edu.cgpa}</span>
        <span className="font-mono text-white/30 text-xs">{edu.year}</span>
      </div>
    </div>
  )
}

export default function Education({ data = [] }) {
  const headRef = useScrollReveal()

  return (
    <section id="education" className="py-28 bg-[#0a0a0f] relative overflow-hidden">
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-96 h-96 opacity-5 pointer-events-none rounded-full"
           style={{ background: 'radial-gradient(circle,#00b4d8,transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={headRef} className="reveal text-center mb-16">
          <span className="font-mono text-[#00f5d4] text-xs tracking-[0.3em] uppercase">05 // Education</span>
          <h2 className="font-display font-bold text-4xl md:text-6xl mt-3">
            My <span className="gradient-text">academic roots</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {data.map((edu, i) => <EduCard key={edu.id} edu={edu} index={i} />)}
        </div>
      </div>
    </section>
  )
}
