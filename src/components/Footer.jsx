import { Github, Linkedin, Mail, Heart } from 'lucide-react'

const SOCIALS = [
  { href: 'https://github.com/Harshavardhini03',                    Icon: Github   },
  { href: 'https://linkedin.com/in/harshavardhini-b-b52630217',     Icon: Linkedin },
  { href: 'mailto:harsha230302@gmail.com',                          Icon: Mail     },
]

const NAV = ['#about', '#skills', '#projects', '#experience', '#contact']

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0f] border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Logo */}
          <div className="font-display font-bold text-xl">
            <span className="gradient-text">HV</span>
            <span className="text-white/20 mx-1 font-mono text-sm">/</span>
            <span className="text-white/30 font-display text-sm font-normal">harshavardhini</span>
          </div>

          {/* Nav */}
          <nav className="flex gap-6">
            {NAV.map((href) => (
              <button key={href}
                      onClick={() => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })}
                      className="font-body text-white/30 hover:text-[#00f5d4] text-xs transition-colors capitalize">
                {href.slice(1)}
              </button>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex gap-3">
            {SOCIALS.map(({ href, Icon }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer"
                 className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/30 hover:text-[#00f5d4] hover:border-[#00f5d4]/40 transition-all">
                <Icon size={13} />
              </a>
            ))}
          </div>
        </div>

        <div className="section-divider my-8" />

        <p className="text-center font-body text-white/20 text-xs flex items-center justify-center gap-1.5">
          Built with <Heart size={11} className="text-[#f700ff] fill-[#f700ff]" /> by Harshavardhini B · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
