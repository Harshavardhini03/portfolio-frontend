import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import { Send, Mail, Linkedin, Github, CheckCircle, AlertCircle } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal'

// ── EmailJS credentials ────────────────────────────────────────
const EMAILJS_SERVICE_ID  = 'service_p15kxvj'   // Email Services → your service ID
const EMAILJS_TEMPLATE_ID = 'template_pem02id'  // Email Templates → your template ID
const EMAILJS_PUBLIC_KEY  = 'audEKugEJLB19CqY0'   // Account → General → Public Key

const CONTACT_LINKS = [
  {
    icon: Mail,
    label: 'Email',
    value: 'harsha230302@gmail.com',
    href:  'mailto:harsha230302@gmail.com',
    color: '#00f5d4',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'harshavardhini-b',
    href:  'https://linkedin.com/in/harshavardhini-b-b52630217',
    color: '#0077b5',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'harshavardhini-b',
    href:  'https://github.com/harshavardhini-b',
    color: '#ffffff',
  },
]

export default function Contact() {
  const headRef  = useScrollReveal()
  const leftRef  = useScrollReveal()
  const rightRef = useScrollReveal()
  const formRef  = useRef(null)

  const [form,   setForm]   = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)  // null | 'loading' | 'success' | 'error'
  const [errMsg, setErrMsg] = useState('')

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErrMsg('Please fill in all fields.')
      return
    }

    setErrMsg('')
    setStatus('loading')

    try {
      // EmailJS sends email directly from browser — no backend needed
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:  form.name,
          from_email: form.email,
          message:    form.message,
          reply_to:   form.email,
        },
        EMAILJS_PUBLIC_KEY
      )

      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
      setErrMsg('Failed to send message. Please try again or email me directly.')
    }
  }

  return (
    <section id="contact" className="py-28 bg-[#050507] relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] pointer-events-none rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle,#00f5d420 0%,transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div ref={headRef} className="reveal text-center mb-16">
          <span className="font-mono text-[#00f5d4] text-xs tracking-[0.3em] uppercase">
            06 // Contact
          </span>
          <h2 className="font-display font-bold text-4xl md:text-6xl mt-3">
            Let's <span className="gradient-text">collaborate</span>
          </h2>
          <p className="font-body text-white/40 mt-4 text-sm max-w-lg mx-auto">
            Open to full-time roles, freelance projects, and interesting conversations.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 max-w-5xl mx-auto">

          {/* ── Left: contact info ──────────────────────────── */}
          <div ref={leftRef} className="reveal-left lg:col-span-2 flex flex-col gap-6">
            <div>
              <h3 className="font-display font-bold text-white text-xl mb-2">Get in touch</h3>
              <p className="font-body text-white/40 text-sm leading-relaxed">
                I'm always open to discussing new projects, creative ideas, or opportunities.
              </p>
            </div>

            {CONTACT_LINKS.map(({ icon: Icon, label, value, href, color }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card rounded-xl p-4 flex items-center gap-4 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: `${color}15`, border: `1px solid ${color}25` }}
                >
                  <Icon size={16} style={{ color }} />
                </div>
                <div>
                  <p className="font-mono text-white/30 text-[10px] uppercase tracking-wider">{label}</p>
                  <p className="font-body text-white/60 text-sm group-hover:text-white transition-colors">{value}</p>
                </div>
              </a>
            ))}

            {/* Availability badge */}
            <div className="glass-card rounded-xl p-4 border border-[#00f5d4]/15">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#00f5d4] animate-pulse" />
                <span className="font-mono text-[#00f5d4] text-xs">AVAILABLE NOW</span>
              </div>
              <p className="font-body text-white/40 text-xs">
                Open to full-time SWE roles, contract work, and collaboration.
              </p>
            </div>
          </div>

          {/* ── Right: form ─────────────────────────────────── */}
          <div ref={rightRef} className="reveal-right lg:col-span-3">

            {status === 'success' ? (
              /* ── Success state ── */
              <div className="glass-card rounded-2xl p-10 flex flex-col items-center justify-center text-center gap-4 min-h-80">
                <div className="w-16 h-16 rounded-full bg-[#00f5d4]/10 border border-[#00f5d4]/30 flex items-center justify-center mb-2">
                  <CheckCircle size={36} className="text-[#00f5d4]" />
                </div>
                <h3 className="font-display font-bold text-white text-2xl">Message sent!</h3>
                <p className="font-body text-white/50 text-sm max-w-xs leading-relaxed">
                  Thanks for reaching out. I'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => { setStatus(null); setErrMsg('') }}
                  className="btn-ghost px-6 py-2.5 rounded-full text-sm mt-2"
                >
                  Send another →
                </button>
              </div>
            ) : (
              /* ── Contact form ── */
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="glass-card rounded-2xl p-8 flex flex-col gap-5"
              >
                {/* Name + Email */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-mono text-[10px] text-white/30 tracking-widest uppercase block mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Jane Smith"
                      className="form-input rounded-xl px-4 py-3.5 text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] text-white/30 tracking-widest uppercase block mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="jane@company.com"
                      className="form-input rounded-xl px-4 py-3.5 text-sm"
                      required
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="font-mono text-[10px] text-white/30 tracking-widest uppercase block mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or opportunity..."
                    className="form-input rounded-xl px-4 py-3.5 text-sm resize-none"
                    required
                  />
                </div>

                {/* Error */}
                {(errMsg || status === 'error') && (
                  <div className="flex items-start gap-2 text-red-400 text-sm font-body p-3 rounded-lg bg-red-400/10 border border-red-400/20">
                    <AlertCircle size={15} className="shrink-0 mt-0.5" />
                    <span>{errMsg || 'Something went wrong. Please try again.'}</span>
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-primary px-8 py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <>
                      <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={14} />
                      Send Message
                    </>
                  )}
                </button>

                <p className="text-center font-mono text-white/20 text-[10px]">
                  Powered by EmailJS · Delivered directly to inbox
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
