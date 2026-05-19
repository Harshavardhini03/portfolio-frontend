import { useEffect, useRef, useState } from 'react'
import { Github, Linkedin, Mail, ArrowDown, Download } from 'lucide-react'

const ROLES = [
  'Software Engineer',
  'Full-Stack Developer',
  'Laravel Architect',
  'API Designer',
  'AI Enthusiast',
]

/* ── Particle Canvas ─────────────────────────────────────────── */
function ParticleCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx    = canvas.getContext('2d')
    let   animId
    const COLORS = ['#00f5d4', '#f700ff', '#00b4d8', '#ffe74c']

    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const COUNT    = Math.min(Math.floor(window.innerWidth / 10), 120)
    const particles = Array.from({ length: COUNT }, () => ({
      x:     Math.random() * canvas.width,
      y:     Math.random() * canvas.height,
      r:     Math.random() * 1.5 + 0.3,
      vx:    (Math.random() - 0.5) * 0.3,
      vy:    (Math.random() - 0.5) * 0.3,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * 0.5 + 0.1,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx   = particles[i].x - particles[j].x
          const dy   = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.strokeStyle = `rgba(0,245,212,${0.08 * (1 - dist / 120)})`
            ctx.lineWidth   = 0.5
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }

      // dots
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0)              p.x = canvas.width
        if (p.x > canvas.width)  p.x = 0
        if (p.y < 0)              p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.color + Math.floor(p.alpha * 255).toString(16).padStart(2, '0')
        ctx.fill()
      })

      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animId)
    }
  }, [])

  return <canvas ref={ref} className="absolute inset-0 pointer-events-none opacity-70" />
}

/* ── Typewriter ──────────────────────────────────────────────── */
function TypeWriter({ texts }) {
  const [display,  setDisplay]  = useState('')
  const [roleIdx,  setRoleIdx]  = useState(0)
  const [charIdx,  setCharIdx]  = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = texts[roleIdx]
    const speed   = deleting ? 40 : 80
    const PAUSE   = 1800

    const t = setTimeout(() => {
      if (!deleting && charIdx === current.length) {
        setTimeout(() => setDeleting(true), PAUSE)
        return
      }
      if (deleting && charIdx === 0) {
        setDeleting(false)
        setRoleIdx((p) => (p + 1) % texts.length)
        return
      }
      setDisplay(current.slice(0, deleting ? charIdx - 1 : charIdx + 1))
      setCharIdx((p) => p + (deleting ? -1 : 1))
    }, speed)

    return () => clearTimeout(t)
  }, [charIdx, deleting, roleIdx, texts])

  return (
    <span className="text-[#00f5d4] text-glow-cyan">
      {display}
      <span className="animate-[cursor-blink_1s_step-end_infinite] text-[#00f5d4]">|</span>
    </span>
  )
}

/* ── Hero ────────────────────────────────────────────────────── */
export default function Hero() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setTimeout(() => setMounted(true), 100) }, [])

  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#050507]">
      <ParticleCanvas />

      {/* Radial blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none opacity-10"
           style={{ background: 'radial-gradient(circle, #00f5d4 0%, #f700ff 50%, transparent 70%)' }} />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">

        {/* Available badge */}
        <div className={`inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border border-[#00f5d4]/20 bg-[#00f5d4]/5 text-[#00f5d4] font-mono text-xs tracking-widest transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
             style={{ transitionDelay: '0.1s' }}>
          <span className="w-2 h-2 rounded-full bg-[#00f5d4] animate-pulse" />
          AVAILABLE FOR OPPORTUNITIES
        </div>

        {/* Name */}
        <h1 className={`font-display font-bold leading-none tracking-tight mb-4 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            style={{ transitionDelay: '0.2s', fontSize: 'clamp(2rem,6vw,5rem)' }}>
          <span className="gradient-text">Harshavardhini B</span><br />
        </h1>

        {/* Typewriter */}
        <p className={`font-display text-xl md:text-3xl mb-6 h-10 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
           style={{ transitionDelay: '0.35s' }}>
          <TypeWriter texts={ROLES} />
        </p>

        {/* Tagline */}
        <p className={`font-body text-white/50 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
           style={{ transitionDelay: '0.5s' }}>
          3+ years building scalable web apps & backend systems. Expert in{' '}
          <span className="text-[#00f5d4]">PHP/Laravel</span>,{' '}
          <span className="text-[#f700ff]">React/Vue</span>, and{' '}
          <span className="text-[#00b4d8]">REST APIs</span>.
          Actively exploring <span className="text-[#ffe74c]">AI & LLMs</span>.
        </p>

        {/* CTA buttons */}
        <div className={`flex flex-wrap items-center justify-center gap-4 mb-12 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
             style={{ transitionDelay: '0.65s' }}>
          <button onClick={() => scrollTo('#projects')} className="btn-primary px-8 py-3.5 rounded-full text-sm">
            View Projects
          </button>
          <button onClick={() => scrollTo('#contact')} className="btn-ghost px-8 py-3.5 rounded-full text-sm">
            Get In Touch
          </button>
          <a href="/resume-harshavardhini.pdf" download
             className="flex items-center gap-2 text-white/40 hover:text-white/80 font-body text-sm transition-colors">
            <Download size={15} /> Resume
          </a>
        </div>

        {/* Social links */}
        <div className={`flex items-center justify-center gap-5 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
             style={{ transitionDelay: '0.8s' }}>
          {[
            { href: 'https://github.com/harshavardhini-b',                       Icon: Github,   label: 'GitHub'   },
            { href: 'https://linkedin.com/in/harshavardhini-b-b52630217',        Icon: Linkedin, label: 'LinkedIn' },
            { href: 'mailto:harsha230302@gmail.com',                             Icon: Mail,     label: 'Email'    },
          ].map(({ href, Icon, label }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
               className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-[#00f5d4] hover:border-[#00f5d4]/40 hover:bg-[#00f5d4]/5 transition-all duration-300">
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <button onClick={() => scrollTo('#about')}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20 hover:text-[#00f5d4]/60 transition-colors animate-bounce">
        <span className="font-mono text-xs tracking-widest">SCROLL</span>
        <ArrowDown size={14} />
      </button>
    </section>
  )
}
