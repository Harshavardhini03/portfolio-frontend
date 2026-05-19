import { useRef, useEffect, useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const EXTRA_TAGS = [
  'Postman', 'JIRA', 'Cursor AI IDE', 'Microservices',
  'Redis', 'GitHub Actions', 'Supabase', 'Blade Templates', 'Sanctum',
]

function SkillBar({ name, level, color, visible }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="font-body text-sm text-white/70">{name}</span>
        <span className="font-mono text-xs" style={{ color }}>{level}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all duration-1000 ease-out"
             style={{
               width:          visible ? `${level}%` : '0%',
               background:     `linear-gradient(90deg, ${color}, ${color}88)`,
               boxShadow:      visible ? `0 0 10px ${color}66` : 'none',
               transitionDelay: visible ? '0.3s' : '0s',
             }} />
      </div>
    </div>
  )
}

function CategoryCard({ category, color, items, index }) {
  const ref     = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => setVisible(true), index * 120); obs.unobserve(el) }
    }, { threshold: 0.2 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [index])

  return (
    <div ref={ref}
         className={`glass-card rounded-2xl p-6 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
         style={{ transitionDelay: `${index * 0.08}s` }}>
      <div className="flex items-center gap-3 mb-5">
        <div className="w-2 h-6 rounded-full" style={{ background: color }} />
        <h3 className="font-display font-bold text-white text-sm tracking-wide uppercase">{category}</h3>
      </div>
      {items.map((s) => <SkillBar key={s.name} {...s} color={color} visible={visible} />)}
    </div>
  )
}

export default function Skills({ data = [] }) {
  const headRef = useScrollReveal()

  return (
    <section id="skills" className="py-28 bg-[#050507] relative overflow-hidden">
      <div className="absolute right-0 top-0 w-96 h-96 opacity-5 pointer-events-none rounded-full"
           style={{ background: 'radial-gradient(circle,#f700ff,transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={headRef} className="reveal text-center mb-16">
          <span className="font-mono text-[#00f5d4] text-xs tracking-[0.3em] uppercase">02 // Skills</span>
          <h2 className="font-display font-bold text-4xl md:text-6xl mt-3">
            My <span className="gradient-text">tech stack</span>
          </h2>
          <p className="font-body text-white/40 mt-4 text-sm max-w-lg mx-auto">
            Full-spectrum toolkit — from scalable backends to polished frontends, databases, and cloud deployments.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {data.map((cat, i) => <CategoryCard key={cat.category} {...cat} index={i} />)}
        </div>

        {/* Tag cloud */}
        <div className="mt-16 text-center">
          <p className="font-mono text-white/20 text-xs tracking-widest mb-6 uppercase">Also familiar with</p>
          <div className="flex flex-wrap justify-center gap-2">
            {EXTRA_TAGS.map((tag) => (
              <span key={tag}
                    className="px-3 py-1.5 rounded-full font-mono text-xs font-medium border border-white/10 text-white/30 hover:border-white/30 hover:text-white/60 transition-all duration-300 hover:scale-105">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
