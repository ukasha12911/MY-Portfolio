'use client'

import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Database,
  ExternalLink,
  Link2,
  GraduationCap,
  Mail,
  Menu,
  Phone,
  Server,
  Terminal,
  X,
} from 'lucide-react'

const navItems = ['About', 'Skills', 'Projects', 'Education', 'Contact']

const skillGroups = [
  { title: 'Languages', icon: Terminal, items: ['JavaScript', 'C#', 'PHP'] },
  { title: 'Web & Markup', icon: Code2, items: ['HTML', 'CSS', 'XML', 'WordPress', 'Laravel'] },
  { title: 'Databases', icon: Database, items: ['MySQL', 'SQL Server'] },
]

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6 lg:px-8">
          <a href="#home" className="group flex items-center gap-3" onClick={() => setMenuOpen(false)}>
            <span className="grid size-9 place-items-center border border-primary/50 bg-primary/10 font-mono text-sm font-bold text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">MU</span>
            <span className="hidden font-mono text-sm font-semibold tracking-[0.18em] text-muted-foreground sm:inline">M.UKASHA</span>
          </a>
          <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground transition hover:text-primary">{item}</a>
            ))}
          </nav>
          <a href="mailto:ukasha12911@gmail.com" className="hidden items-center gap-2 border border-primary/60 px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-primary transition hover:bg-primary hover:text-primary-foreground sm:flex">Let&apos;s talk <ArrowUpRight size={15} /></a>
          <button className="grid size-10 place-items-center text-muted-foreground md:hidden" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <nav className="flex flex-col gap-5 border-t border-border bg-card px-6 py-6 md:hidden" aria-label="Mobile navigation">{navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="font-mono text-sm uppercase tracking-[0.18em] text-muted-foreground hover:text-primary">{item}</a>)}</nav>}
      </header>

      <section id="home" data-reveal className="hero-section relative mx-auto flex min-h-screen max-w-6xl items-center px-6 pb-20 pt-32 lg:px-8">
        <div className="grid w-full gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
          <div className="relative z-10">
            <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-primary"><span className="mr-3 inline-block size-2 rounded-full bg-primary shadow-[0_0_14px_var(--primary)]" />Available for opportunities</p>
            <h1 className="max-w-4xl text-balance font-mono text-5xl font-bold leading-[1.05] tracking-[-0.06em] text-foreground sm:text-7xl lg:text-8xl">Building ideas<br /><span className="text-primary">into reality.</span></h1>
            <p className="mt-8 max-w-xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg">Junior Software Developer passionate about writing clean code and learning new technologies. Always eager to grow, solve problems, and build meaningful digital experiences.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#projects" className="inline-flex items-center gap-3 bg-primary px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-primary-foreground transition hover:translate-y-[-2px] hover:shadow-[0_8px_30px_color-mix(in_oklab,var(--primary)_25%,transparent)]">View my work <ArrowUpRight size={16} /></a>
              <a href="#contact" className="inline-flex items-center gap-3 border border-border px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-foreground transition hover:border-primary hover:text-primary">Get in touch</a>
            </div>
          </div>
          <div className="relative hidden min-h-[360px] lg:block">
            <div className="absolute right-0 top-1/2 w-full max-w-sm -translate-y-1/2 border border-border bg-card p-5 shadow-2xl shadow-background">
              <div className="flex items-center justify-between border-b border-border pb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground"><span>developer_profile.json</span><span className="text-primary">● online</span></div>
              <div className="flex flex-col gap-4 py-5 font-mono text-sm leading-6"><p><span className="text-primary">const</span> developer = {'{'}</p><p className="pl-5 text-muted-foreground">name: <span className="text-foreground">&quot;Muhammad Ukasha&quot;</span>,</p><p className="pl-5 text-muted-foreground">role: <span className="text-foreground">&quot;Junior Developer&quot;</span>,</p><p className="pl-5 text-muted-foreground">focus: [<span className="text-foreground">&quot;Web Apps&quot;</span>, <span className="text-foreground">&quot;Clean Code&quot;</span>],</p><p className="pl-5 text-muted-foreground">curious: <span className="text-primary">true</span></p><p>{'}'}</p></div>
              <div className="flex items-center gap-2 border-t border-border pt-4 font-mono text-[10px] text-muted-foreground"><span className="text-primary">&gt;</span> ready to build something meaningful<span className="animate-pulse text-primary">_</span></div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" data-reveal className="border-t border-border bg-card/40"><div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 lg:grid-cols-[0.65fr_1.35fr] lg:px-8"><SectionLabel number="01" title="About me" /><div><p className="max-w-3xl text-pretty text-2xl font-medium leading-10 text-foreground sm:text-3xl">Curiosity became a craft — and now I&apos;m turning ideas into useful, thoughtful software.</p><p className="mt-8 max-w-2xl text-pretty leading-7 text-muted-foreground">I&apos;m a Junior Developer who started my coding journey with a strong curiosity for how things work behind the screen. Over time, this curiosity turned into a passion for building web applications and solving real-world problems through code. I enjoy learning new tools and frameworks, and I&apos;m always looking for opportunities to grow as a developer. When I&apos;m not coding, I love exploring tech communities and staying updated with the latest trends.</p></div></div></section>

      <section id="skills" data-reveal className="mx-auto max-w-6xl px-6 py-24 lg:px-8"><SectionLabel number="02" title="Skills & toolkit" /><div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-3">{skillGroups.map(({ title, icon: Icon, items }) => <div key={title} className="bg-background p-7 transition hover:bg-card"><Icon className="mb-10 text-primary" size={24} /><h3 className="font-mono text-sm uppercase tracking-[0.16em] text-foreground">{title}</h3><ul className="mt-6 flex flex-wrap gap-2">{items.map((item) => <li key={item} className="border border-border px-3 py-2 font-mono text-xs text-muted-foreground">{item}</li>)}</ul></div>)}</div></section>

      <section id="projects" data-reveal className="border-y border-border bg-card/40"><div className="mx-auto max-w-6xl px-6 py-24 lg:px-8"><SectionLabel number="03" title="Selected project" /><article className="group mt-12 grid overflow-hidden border border-border bg-background lg:grid-cols-[1.05fr_0.95fr]"><div className="flex min-h-[340px] flex-col justify-between border-b border-border p-7 sm:p-10 lg:border-b-0 lg:border-r"><div><div className="mb-8 flex items-center justify-between"><span className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Featured build / 01</span><BriefcaseBusiness size={20} className="text-muted-foreground" /></div><h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">Movie Booking<br /><span className="text-primary">System</span></h3><p className="mt-6 max-w-lg leading-7 text-muted-foreground">A web-based application built with PHP that allows users to browse movies, select seats, and book tickets online. Includes authentication, an admin dashboard, booking management, and integrated payment processing.</p></div><div className="mt-10 flex items-center gap-4"><span className="border border-primary/50 px-3 py-2 font-mono text-xs text-primary">PHP</span><a href="https://github.com/ukasha12911/mbs_project" target="_blank" rel="noreferrer" className="ml-auto inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground transition hover:text-primary">View on GitHub <ExternalLink size={15} /></a></div></div><div className="grid min-h-[340px] place-items-center bg-card p-8"><div className="w-full max-w-xs border border-border bg-background p-4 font-mono text-xs shadow-xl transition duration-500 group-hover:-translate-y-2 group-hover:rotate-2"><div className="flex gap-1.5 border-b border-border pb-3"><span className="size-2 rounded-full bg-primary" /><span className="size-2 rounded-full bg-muted-foreground/40" /><span className="size-2 rounded-full bg-muted-foreground/40" /></div><div className="flex flex-col gap-3 py-5"><div className="h-2 w-3/4 bg-primary/70" /><div className="h-2 w-full bg-muted" /><div className="h-2 w-5/6 bg-muted" /><div className="mt-4 grid grid-cols-3 gap-2">{[1, 2, 3, 4, 5, 6].map((item) => <span key={item} className="aspect-square border border-border bg-card" />)}</div></div></div></div></article></div></section>

      <section id="education" data-reveal className="mx-auto max-w-6xl px-6 py-24 lg:px-8"><SectionLabel number="04" title="Education" /><div className="mt-12 flex items-start gap-5 border-l border-primary/60 pl-6 sm:pl-8"><div className="grid size-12 shrink-0 place-items-center border border-primary/50 bg-primary/10 text-primary"><GraduationCap size={22} /></div><div><p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">Two-year program</p><h3 className="mt-3 text-2xl font-semibold">Intermediate / ACCP AI</h3><p className="mt-2 text-muted-foreground">Aptech</p></div></div></section>

      <section id="contact" data-reveal className="border-t border-border bg-card/40"><div className="mx-auto max-w-6xl px-6 py-24 lg:px-8"><SectionLabel number="05" title="Contact" /><div className="mt-12 grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end"><div><h2 className="max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-6xl">Let&apos;s build something <span className="text-primary">great.</span></h2><p className="mt-6 max-w-md leading-7 text-muted-foreground">Have an idea, an opportunity, or just want to say hello? My inbox is always open.</p></div><div className="flex flex-col gap-4"><a href="mailto:ukasha12911@gmail.com" className="flex items-center gap-4 border-b border-border py-3 font-mono text-sm text-muted-foreground transition hover:border-primary hover:text-primary"><Mail size={18} />ukasha12911@gmail.com</a><a href="tel:03702990767" className="flex items-center gap-4 border-b border-border py-3 font-mono text-sm text-muted-foreground transition hover:border-primary hover:text-primary"><Phone size={18} />0370-2990767</a><div className="flex gap-5 pt-3"><a aria-label="LinkedIn" href="https://www.linkedin.com/in/muhammad-ukasha-aamir/" target="_blank" rel="noreferrer" className="text-muted-foreground transition hover:text-primary"><Server size={20} /></a><a aria-label="GitHub" href="https://github.com/ukasha12911" target="_blank" rel="noreferrer" className="text-muted-foreground transition hover:text-primary"><Link2 size={20} /></a></div></div></div></div></section>

      <footer className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-8"><span>© {new Date().getFullYear()} Muhammad Ukasha</span><span>Designed & built with curiosity.</span></footer>
    </main>
  )
}

function SectionLabel({ number, title }: { number: string; title: string }) { return <div className="flex items-center gap-4"><span className="font-mono text-xs text-primary">{number}</span><span className="h-px w-10 bg-primary/60" /><h2 className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">{title}</h2></div> }
