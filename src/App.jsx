import { useEffect, useRef, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar     from './components/Navbar'
import Hero       from './components/Hero'
import About      from './components/About'
import Skills     from './components/Skills'
import Projects   from './components/Projects'
import Experience from './components/Experience'
import Education  from './components/Education'
import Contact    from './components/Contact'
import Footer     from './components/Footer'
import { staticData } from './utils/staticData'
import { getAbout, getSkills, getProjects, getExperience, getEducation } from './utils/api'

/* ── Custom Cursor ───────────────────────────────────────────── */
function CustomCursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const dot  = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mx = 0, my = 0, rx = 0, ry = 0, raf

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      dot.style.transform = `translate(${mx - 4}px,${my - 4}px)`
    }

    const lerp = (a, b, t) => a + (b - a) * t
    const tick = () => {
      rx = lerp(rx, mx, 0.14)
      ry = lerp(ry, my, 0.14)
      ring.style.transform = `translate(${rx - 18}px,${ry - 18}px)`
      raf = requestAnimationFrame(tick)
    }
    tick()

    const onEnter = () => ring.classList.add('hovering')
    const onLeave = () => ring.classList.remove('hovering')

    document.addEventListener('mousemove', onMove)
    document.querySelectorAll('a,button').forEach((el) => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <>
      <div ref={dotRef}  className="cursor-dot"  />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}

/* ── Portfolio Page ──────────────────────────────────────────── */
function Portfolio() {
  const [data, setData] = useState({
    about:      staticData.about,
    skills:     staticData.skills,
    projects:   staticData.projects,
    experience: staticData.experience,
    education:  staticData.education,
  })

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL
    // Skip fetch if still pointing at localhost default (no real API set up yet)
    if (!apiUrl || apiUrl.includes('localhost')) return

    Promise.allSettled([
      getAbout(),
      getSkills(),
      getProjects(),
      getExperience(),
      getEducation(),
    ]).then(([about, skills, projects, experience, education]) => {
      setData({
        about:      about.status      === 'fulfilled' ? about.value?.data      : staticData.about,
        skills:     skills.status     === 'fulfilled' ? skills.value?.data     : staticData.skills,
        projects:   projects.status   === 'fulfilled' ? projects.value?.data   : staticData.projects,
        experience: experience.status === 'fulfilled' ? experience.value?.data : staticData.experience,
        education:  education.status  === 'fulfilled' ? education.value?.data  : staticData.education,
      })
    })
  }, [])

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About      data={data.about}      />
        <div className="section-divider" />
        <Skills     data={data.skills}     />
        <div className="section-divider" />
        <Projects   data={data.projects}   />
        <div className="section-divider" />
        <Experience data={data.experience} />
        <div className="section-divider" />
        <Education  data={data.education}  />
        <div className="section-divider" />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="*" element={<Portfolio />} />
    </Routes>
  )
}
