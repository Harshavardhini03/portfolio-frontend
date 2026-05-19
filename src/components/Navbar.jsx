import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { href: '#about',      label: 'About'      },
  { href: '#skills',     label: 'Skills'     },
  { href: '#projects',   label: 'Projects'   },
  { href: '#experience', label: 'Experience' },
  { href: '#education',  label: 'Education'  },
  { href: '#contact',    label: 'Contact'    },
]

function scrollTo(id) {
  document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open,     setOpen]     = useState(false)
  const [active,   setActive]   = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href) => {
    setOpen(false)
    setActive(href)
    scrollTo(href)
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-[#050507]/90 backdrop-blur-xl border-b border-[#00f5d4]/10 py-3' : 'py-6'
    }`}>
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <button onClick={() => scrollTo('#hero')} className="font-display font-bold text-xl tracking-tight">
          <span className="gradient-text font-display font-bold text-2xl">HV</span>
          <span className="text-white/20 mx-1 font-mono text-sm">/</span>
          <span className="text-white/60 font-display text-sm font-normal">harsha</span>
        </button>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <button
                onClick={() => handleNav(href)}
                className={`font-body text-sm font-medium tracking-wide transition-all duration-300 relative group ${
                  active === href ? 'text-[#00f5d4]' : 'text-white/50 hover:text-white'
                }`}
              >
                {label}
                <span className={`absolute -bottom-1 left-0 h-px bg-gradient-to-r from-[#00f5d4] to-[#f700ff] transition-all duration-300 ${
                  active === href ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)}
                className="md:hidden text-white/60 hover:text-[#00f5d4] transition-colors">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${
        open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <ul className="flex flex-col gap-1 px-6 pb-6 pt-2 bg-[#050507]/95 border-t border-[#00f5d4]/10">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <button onClick={() => handleNav(href)}
                      className="w-full text-left py-3 px-4 rounded-lg text-white/60 hover:text-[#00f5d4] hover:bg-[#00f5d4]/5 transition-all font-body text-sm">
                {label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
