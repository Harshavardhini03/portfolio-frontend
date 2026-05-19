import { MapPin, Mail, Award } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const ACHIEVEMENTS = [
  'Claude Code in Action — Anthropic',
  'IEEE Published Research — Dual Band Low Noise Amplifier',
  'HackerRank SQL Gold Badge',
  'Problem Solving Silver Badge',
  '~20% sprint delivery improvement via automation',
]

const STATS = [
  { value: '3+',   label: 'Years Experience'   },
  { value: '60+',  label: 'APIs Built'          },
  { value: '60K+', label: 'Daily Transactions'  },
  { value: '50%',  label: 'Avg Speed Boost'     },
]

export default function About({ data = {} }) {
  const headRef  = useScrollReveal()
  const leftRef  = useScrollReveal()
  const rightRef = useScrollReveal()

  return (
    <section id="about" className="py-28 relative bg-[#0a0a0f] overflow-hidden">
      {/* Grid bg */}
      <div className="absolute inset-0 opacity-5 pointer-events-none"
           style={{ backgroundImage: 'linear-gradient(rgba(0,245,212,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(0,245,212,.5) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div ref={headRef} className="reveal mb-20 text-center">
          <span className="font-mono text-[#00f5d4] text-xs tracking-[0.3em] uppercase">01 // About</span>
          <h2 className="font-display font-bold text-4xl md:text-6xl mt-3">
            The person <span className="gradient-text">behind the code</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div ref={leftRef} className="reveal-left">
            <div className="relative mb-10 inline-block">
              <div className="w-56 h-56 md:w-72 md:h-72 rounded-2xl overflow-hidden relative mx-auto lg:mx-0">
                {data.photo_url ? (
                  <img src={data.photo_url} alt={data.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#0d0d15]">
                    <span className="font-display font-bold text-7xl gradient-text">HV</span>
                  </div>
                )}
                <div className="absolute inset-0 rounded-2xl ring-1 ring-[#00f5d4]/20" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 md:-right-8 glass-card rounded-xl px-4 py-3 border border-[#00f5d4]/20">
                <p className="font-mono text-[#00f5d4] text-xs font-bold">3+ YRS</p>
                <p className="font-body text-white/50 text-[10px] mt-0.5">Experience</p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              {STATS.map(({ value, label }) => (
                <div key={label} className="glass-card rounded-xl p-4 text-center hover:-translate-y-1 transition-transform duration-300">
                  <p className="font-display font-bold text-3xl gradient-text">{value}</p>
                  <p className="font-body text-white/40 text-xs mt-1">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div ref={rightRef} className="reveal-right">
            <p className="font-display text-2xl md:text-3xl font-bold text-white mb-2 leading-tight">
              "{data.tagline || 'I build systems that scale.'}"
            </p>
            <div className="w-16 h-1 rounded-full mb-6"
                 style={{ background: 'linear-gradient(90deg,#00f5d4,#f700ff)' }} />

            <p className="font-body text-white/60 leading-relaxed text-base mb-6">
              {data.bio || 'Software Engineer with 3+ years of experience designing, developing, and maintaining scalable web applications.'}
            </p>

            <div className="flex flex-col gap-2 mb-8">
              <div className="flex items-center gap-2 text-white/40 text-sm font-body">
                <MapPin size={14} className="text-[#00f5d4]" /> {data.location || 'India'}
              </div>
              <div className="flex items-center gap-2 text-white/40 text-sm font-body">
                <Mail size={14} className="text-[#00f5d4]" /> {data.email || 'harsha230302@gmail.com'}
              </div>
            </div>

            {/* Achievements */}
            <div>
              <h3 className="font-display font-bold text-white text-sm tracking-widest uppercase mb-4 flex items-center gap-2">
                <Award size={14} className="text-[#f700ff]" /> Achievements & Certifications
              </h3>
              <ul className="flex flex-col gap-2">
                {ACHIEVEMENTS.map((a) => (
                  <li key={a} className="flex items-start gap-3 text-white/50 text-sm font-body">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#00f5d4] shrink-0" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
