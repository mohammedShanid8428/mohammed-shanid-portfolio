import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { personal } from '../data'
import { MapPin, Mail, Download, ArrowDown, Code2, Link, Cpu, Globe, Zap } from 'lucide-react'

/* ── typewriter hook ── */
function useTypewriter(words, speed = 80, pause = 1800) {
  const [display,  setDisplay]  = useState('')
  const [wordIdx,  setWordIdx]  = useState(0)
  const [charIdx,  setCharIdx]  = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIdx]
    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplay(current.slice(0, charIdx + 1))
        if (charIdx + 1 === current.length) setTimeout(() => setDeleting(true), pause)
        else setCharIdx(c => c + 1)
      } else {
        setDisplay(current.slice(0, charIdx - 1))
        if (charIdx - 1 === 0) {
          setDeleting(false)
          setWordIdx(w => (w + 1) % words.length)
          setCharIdx(0)
        } else {
          setCharIdx(c => c - 1)
        }
      }
    }, deleting ? speed / 2 : speed)
    return () => clearTimeout(timeout)
  }, [charIdx, deleting, wordIdx, words, speed, pause])

  return display
}

/* ── animation variants ── */
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
}

const itemVariants = {
  hidden:  { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] } },
}

const cardVariants = {
  hidden:  { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0,  transition: { duration: 0.7, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
}

export default function Hero() {
  const role = useTypewriter([
    'MERN Stack Developer',
    'Backend Engineer',
    'API Architect',
    'Full-Stack Builder',
  ])

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center relative overflow-hidden px-6 pt-24 pb-20"
      style={{ background: 'var(--navy)' }}
    >
      <style>{`
        .orb { position:absolute; border-radius:50%; pointer-events:none; filter:blur(100px); }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        .float-card { animation: float 5s ease-in-out infinite; }
        .btn-primary { transition: box-shadow .25s ease, transform .2s ease; }
        .btn-primary:hover { box-shadow: 0 0 28px rgba(100,255,218,0.35); transform: translateY(-1px); }
        .btn-outline { transition: border-color .2s ease, color .2s ease, transform .2s ease; }
        .btn-outline:hover { border-color: var(--teal-border) !important; color: var(--white-ish) !important; transform: translateY(-1px); }
        .hero-social { transition: color .2s ease, transform .2s ease; }
        .hero-social:hover { color: var(--teal) !important; transform: translateY(-3px); }
        .hero-stat { transition: border-color .2s ease; }
        .hero-stat:hover { border-color: var(--teal-border) !important; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        .tw-cursor { display:inline-block; width:2px; height:1em; background:var(--teal); margin-left:2px; vertical-align:middle; animation:blink 1s step-end infinite; }
        .t-kw  { color:#c792ea; } .t-var { color:var(--teal); } .t-key { color:#82aaff; }
        .t-str { color:#c3e88d; } .t-bool{ color:#f78c6c;   } .t-dim { color:var(--slate-dark); }
        .t-arr { color:var(--slate-light); }
      `}</style>

      {/* Ambient orbs */}
      <div className="orb" style={{ top:'10%', left:'60%', width:500, height:500, background:'rgba(100,255,218,0.05)' }} />
      <div className="orb" style={{ top:'60%', left:'10%', width:350, height:350, background:'rgba(130,170,255,0.04)' }} />

      {/* Grid texture */}
      <div className="absolute inset-0 pointer-events-none" style={{
        opacity: 0.022,
        backgroundImage: `linear-gradient(#64ffda 1px,transparent 1px),linear-gradient(90deg,#64ffda 1px,transparent 1px)`,
        backgroundSize: '56px 56px',
      }} />

      <div className="max-w-screen-xl mx-auto w-full relative z-10 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* ── LEFT — stagger children ── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Open to work chip */}
            {personal.openToWork && (
              <motion.div
                variants={itemVariants}
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-7 text-xs font-mono border"
                style={{ background:'var(--teal-dim)', borderColor:'var(--teal-border)', color:'var(--teal)' }}
              >
                <span className="w-2 h-2 rounded-full dot-pulse" style={{ background:'var(--teal)' }} />
                Open to Work · Available Now
              </motion.div>
            )}

            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl font-bold leading-[1.05] tracking-tight mb-4"
              style={{ color:'var(--white-ish)' }}
            >
              {personal.firstName}
              <br />
              <span style={{ color:'var(--teal)' }}>{personal.lastName}</span>
            </motion.h1>

            {/* Typewriter */}
            <motion.p
              variants={itemVariants}
              className="font-mono text-base mb-5 h-6"
              style={{ color:'var(--teal)' }}
            >
              {role}<span className="tw-cursor" />
            </motion.p>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="text-base leading-relaxed max-w-sm mb-4"
              style={{ color:'var(--slate)' }}
            >
              Building production-ready APIs, real-time systems, and full-stack web apps.
            </motion.p>

            {/* Location */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-2 text-xs mb-7"
              style={{ color:'var(--slate-dark)' }}
            >
              <MapPin size={12} style={{ color:'var(--teal)' }} />
              <span>{personal.location}</span>
              <span style={{ color:'rgba(255,255,255,0.12)' }}>·</span>
              <span style={{ color:'var(--teal)' }}>Open to Dubai 🇦🇪</span>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="flex gap-4 mb-8 pb-7"
              style={{ borderBottom:'1px solid rgba(255,255,255,0.06)' }}
            >
              {[
                { value:'1+', label:'Yrs Exp',    icon:<Cpu size={12} />  },
                { value:'5+', label:'Projects',    icon:<Zap size={12} />  },
                { value:'🇦🇪', label:'Dubai Ready', icon:<Globe size={12} /> },
              ].map(({ value, label, icon }, i) => (
                <motion.div
                  key={label}
                  whileHover={{ scale: 1.04, borderColor: 'var(--teal-border)' }}
                  transition={{ type:'spring', stiffness:300, damping:20 }}
                  className="hero-stat flex-1 rounded-xl p-3 text-center border"
                  style={{ background:'var(--navy-light)', borderColor:'rgba(255,255,255,0.07)' }}
                >
                  <p className="text-xl font-bold mb-0.5" style={{ color:'var(--teal)' }}>{value}</p>
                  <p className="text-xs font-mono flex items-center justify-center gap-1" style={{ color:'var(--slate-dark)' }}>
                    <span style={{ color:'var(--teal)' }}>{icon}</span>
                    {label}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3 mb-8">
              <motion.a
                href={`mailto:${personal.email}`}
                className="btn-primary px-6 py-2.5 rounded-lg text-sm font-semibold"
                style={{ background:'var(--teal)', color:'var(--navy)' }}
                whileTap={{ scale: 0.97 }}
              >
                Get In Touch
              </motion.a>
              <motion.button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior:'smooth' })}
                className="btn-outline px-6 py-2.5 rounded-lg border text-sm"
                style={{ borderColor:'rgba(255,255,255,0.12)', color:'var(--slate-light)' }}
                whileTap={{ scale: 0.97 }}
              >
                View Projects
              </motion.button>
              <a
                href="/Mohammed_Shanid_T_FlowCV_Resume_2026-06-11.pdf"
                download
                className="flex items-center gap-1.5 text-sm font-mono hero-social"
                style={{ color:'var(--slate)' }}
              >
                <Download size={13} />
                Resume
              </a>
            </motion.div>

            {/* Socials */}
            <motion.div variants={itemVariants} className="flex items-center gap-5">
              {[
                { href: personal.github,           icon:<Code2 size={18} />, label:'GitHub'   },
                { href: personal.linkedin,          icon:<Link  size={18} />, label:'LinkedIn' },
                { href:`mailto:${personal.email}`,  icon:<Mail  size={18} />, label:'Email'    },
              ].map(({ href, icon, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noreferrer"
                  aria-label={label}
                  className="hero-social"
                  style={{ color:'var(--slate)' }}
                  whileHover={{ y: -3 }}
                  transition={{ type:'spring', stiffness:400, damping:17 }}
                >
                  {icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* ── RIGHT — code card ── */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="hidden lg:flex items-center justify-center"
          >
            <div className="float-card w-full max-w-md">
              <CodeCard />
            </div>
          </motion.div>

        </div>

        {/* Scroll cue */}
        <motion.button
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior:'smooth' })}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-xs font-mono hero-social"
          style={{ color:'var(--slate-dark)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
        >
          <span>scroll</span>
          <ArrowDown size={14} className="animate-bounce" />
        </motion.button>
      </div>
    </section>
  )
}

/* ── Code card with line-by-line reveal ── */
function CodeCard() {
  const [visibleLines, setVisibleLines] = useState(0)

  const lines = [
    <><span className="t-kw">const</span> <span className="t-var">developer</span> <span className="t-dim">=</span> {'{'}</>,
    <><span className="t-dim">&nbsp;&nbsp;name</span><span className="t-dim">:&nbsp;</span><span className="t-str">"Mohammed Shanid T"</span><span className="t-dim">,</span></>,
    <><span className="t-dim">&nbsp;&nbsp;role</span><span className="t-dim">:&nbsp;</span><span className="t-str">"MERN Stack Developer"</span><span className="t-dim">,</span></>,
    <><span className="t-dim">&nbsp;&nbsp;experience</span><span className="t-dim">:&nbsp;</span><span className="t-str">"1+ year"</span><span className="t-dim">,</span></>,
    <><span className="t-dim">&nbsp;&nbsp;location</span><span className="t-dim">:&nbsp;</span><span className="t-str">"India → Dubai 🇦🇪"</span><span className="t-dim">,</span></>,
    <><span className="t-dim">&nbsp;&nbsp;stack</span><span className="t-dim">:&nbsp;</span><span className="t-arr">["React", "Node.js", "MongoDB"]</span><span className="t-dim">,</span></>,
    <><span className="t-dim">&nbsp;&nbsp;realtime</span><span className="t-dim">:&nbsp;</span><span className="t-arr">["Socket.io", "AWS"]</span><span className="t-dim">,</span></>,
    <><span className="t-dim">&nbsp;&nbsp;openToWork</span><span className="t-dim">:&nbsp;</span><span className="t-bool">true</span><span className="t-dim">,</span></>,
    <><span className="t-dim">{'}'}</span><span className="t-dim">;</span></>,
  ]

  useEffect(() => {
    let i = 0
    const iv = setInterval(() => {
      i++; setVisibleLines(i)
      if (i >= lines.length) clearInterval(iv)
    }, 120)
    return () => clearInterval(iv)
  }, [])

  return (
    <div className="rounded-2xl overflow-hidden" style={{
      background: 'var(--navy-light)',
      border: '1px solid rgba(255,255,255,0.08)',
      boxShadow: '0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(100,255,218,0.06)',
    }}>
      {/* Title bar */}
      <div className="px-5 py-3.5 flex items-center gap-2" style={{ background:'rgba(255,255,255,0.03)', borderBottom:'1px solid rgba(255,255,255,0.06)' }}>
        <span className="w-3 h-3 rounded-full" style={{ background:'rgba(255,95,86,0.75)' }} />
        <span className="w-3 h-3 rounded-full" style={{ background:'rgba(255,189,46,0.75)' }} />
        <span className="w-3 h-3 rounded-full" style={{ background:'rgba(39,201,63,0.75)'  }} />
        <span className="ml-auto text-xs font-mono" style={{ color:'var(--slate-dark)' }}>developer.js</span>
      </div>

      {/* Code lines */}
      <div className="p-6 font-mono text-sm leading-7">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            className="flex gap-4"
            initial={{ opacity: 0, x: -8 }}
            animate={i < visibleLines ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <span className="select-none w-4 text-right flex-shrink-0" style={{ color:'rgba(255,255,255,0.15)' }}>{i + 1}</span>
            <span>{line}</span>
          </motion.div>
        ))}
        {visibleLines >= lines.length && (
          <div className="flex gap-4 mt-1">
            <span className="select-none w-4" style={{ color:'rgba(255,255,255,0.15)' }}>{lines.length + 1}</span>
            <span className="inline-block w-2 h-4 rounded-sm" style={{ background:'var(--teal)', animation:'blink 1s step-end infinite' }} />
          </div>
        )}
      </div>

      {/* Status bar */}
      <div className="px-5 py-2 flex items-center justify-between text-xs font-mono" style={{ background:'rgba(255,255,255,0.02)', borderTop:'1px solid rgba(255,255,255,0.05)', color:'var(--slate-dark)' }}>
        <span>JavaScript</span>
        <span style={{ color:'var(--teal)' }}>● Open to Work</span>
        <span>UTF-8</span>
      </div>
    </div>
  )
}