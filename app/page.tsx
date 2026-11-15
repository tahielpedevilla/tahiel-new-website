'use client'

import { getCalApi } from '@calcom/embed-react'
import { gsap } from 'gsap'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import ContactForm from './components/ContactForm'

const primaryTools = [
  { name: 'Webflow', icon: '/images/tools/webflow.svg' },
  { name: 'WordPress', icon: '/images/tools/wordpress.svg' },
]

const secondaryTools = [
  { name: 'React', icon: '/images/tools/react.svg' },
  { name: 'Next.js', icon: '/images/tools/nextjs.svg' },
  { name: 'Figma', icon: '/images/tools/figma.svg' },
  { name: 'Tailwind', icon: '/images/tools/tailwind.svg' },
]

type Project = { name: string; type: string; url: string; image: string }

// This list controls which projects appear in Selected work; keep it to six or fewer.
const projects: Project[] = [
  { name: 'Dolfin Partners', type: 'Webflow', url: 'https://www.dolfinpartners.com/', image: '/images/projects/dolphin-partners.webp' },
  { name: 'Purdy + Muroff', type: 'Webflow', url: 'https://www.purdymuroff.com/', image: '/images/projects/purdy-muroff.webp' },
  { name: 'Capital Cars Reading', type: 'Webflow', url: 'https://www.capitalcarsreading.co.uk/', image: '/images/projects/capital-cars.webp' },
  { name: 'Ironcloud', type: 'Webflow', url: 'https://www.ironcloud.co/', image: '/images/projects/ironcloud.webp' },
  { name: 'Varney Inc', type: 'WordPress', url: 'https://www.varneyinc.com/', image: '/images/projects/varney.webp' },
  { name: 'Tuscan Gardens', type: 'WordPress', url: 'https://tuscangardens.com/', image: '/images/projects/tuscan-gardens.webp' },
]

function CalBookingSetup() {
  useEffect(() => {
    void (async () => {
      const cal = await getCalApi({ namespace: 'intro' })
      cal('ui', {
        hideEventTypeDetails: false,
        layout: 'month_view',
        theme: 'dark',
        cssVarsPerTheme: {
          light: { 'cal-brand': '#3478F6' },
          dark: { 'cal-brand': '#3478F6' },
        },
      })
    })()
  }, [])

  return null
}

function CalBookingButton({ children }: { children: React.ReactNode }) {
  return (
    <button
      type="button"
      className="button button-primary"
      data-cal-namespace="intro"
      data-cal-link="tahielpedevilla/intro"
      data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
    >
      {children}
    </button>
  )
}
function SectionLabel({ children }: { children: React.ReactNode }) { return <p className="section-label">{children}</p> }

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const mobileMenuRef = useRef<HTMLElement>(null)
  const menuTimelineRef = useRef<gsap.core.Timeline | null>(null)
  const restoreFocusRef = useRef(false)

  const closeMenu = (restoreFocus = false) => {
    restoreFocusRef.current = restoreFocus
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setMenuOpen(false)
      if (restoreFocus) menuButtonRef.current?.focus({ preventScroll: true })
      return
    }
    menuTimelineRef.current?.reverse()
  }

  useLayoutEffect(() => {
    const menu = mobileMenuRef.current
    if (!menuOpen || !menu) return

    const links = gsap.utils.toArray<HTMLElement>('.mobile-menu-link, .mobile-menu-cta', menu)
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timeline = gsap.timeline({
      paused: true,
      onComplete: () => links[0]?.focus({ preventScroll: true }),
      onReverseComplete: () => {
        setMenuOpen(false)
        if (restoreFocusRef.current) menuButtonRef.current?.focus({ preventScroll: true })
        restoreFocusRef.current = false
      },
    })

    if (reducedMotion) {
      gsap.set([menu, ...links], { clearProps: 'all' })
      links[0]?.focus({ preventScroll: true })
    } else {
      timeline
        .fromTo(menu, { yPercent: -100 }, { yPercent: 0, duration: 0.48, ease: 'power3.out' })
        .fromTo(links, { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.34, stagger: 0.06, ease: 'power2.out' }, '-=0.2')
    }
    menuTimelineRef.current = timeline
    timeline.play()
    timeline.play()

    return () => {
      timeline.kill()
      gsap.set([menu, ...links], { clearProps: 'all' })
      menuTimelineRef.current = null
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return
    const previousOverflow = document.body.style.overflow
    const pageContent = Array.from(document.querySelectorAll<HTMLElement>('main > section, main > footer'))
    const previousInert = pageContent.map(element => element.inert)
    document.body.style.overflow = 'hidden'
    pageContent.forEach(element => {
      element.inert = true
    })
    return () => {
      document.body.style.overflow = previousOverflow
      pageContent.forEach((element, index) => {
        element.inert = previousInert[index]
      })
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return
    const desktopBreakpoint = window.matchMedia('(min-width: 801px)')
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false)
    }
    desktopBreakpoint.addEventListener('change', closeOnDesktop)
    return () => desktopBreakpoint.removeEventListener('change', closeOnDesktop)
  }, [menuOpen])

  const handleMenuKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      closeMenu(true)
      return
    }

    if (event.key !== 'Tab' || !mobileMenuRef.current) return
    const focusable = mobileMenuRef.current.querySelectorAll<HTMLElement>('a')
    const first = focusable[0]
    const last = focusable[focusable.length - 1]

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last?.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first?.focus()
    }
  }

  return (
    <header className="site-header">
      <a href="#top" className="brand" aria-label="Tahiel Pedevilla home">Tahiel Pedevilla</a>
      <nav className="desktop-navigation" aria-label="Primary navigation">
        <a href="#work">Work</a>
        <a href="#stack">About</a>
        <a href="#process">Process</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="header-actions">
        <a className="header-cta" href="#contact">Let&apos;s talk</a>
        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => menuOpen ? closeMenu() : setMenuOpen(true)}
        >
          <span />
          <span />
        </button>
      </div>
      <nav
        ref={mobileMenuRef}
        id="mobile-navigation"
        className={`mobile-menu${menuOpen ? ' open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        onKeyDown={handleMenuKeyDown}
      >
        <a className="mobile-menu-link" href="#work" onClick={() => closeMenu(true)}>Work</a>
        <a className="mobile-menu-link" href="#stack" onClick={() => closeMenu(true)}>About</a>
        <a className="mobile-menu-link" href="#process" onClick={() => closeMenu(true)}>Process</a>
        <a className="mobile-menu-link" href="#contact" onClick={() => closeMenu(true)}>Contact</a>
        <a className="mobile-menu-cta" href="#contact" onClick={() => closeMenu(true)}>Let&apos;s talk</a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero section-wrap" id="top">
      <div className="hero-copy" data-reveal-stagger>
        <h1>Need an extra dev for your <em>web projects?</em> I&apos;ve got you.</h1>
        <p className="hero-lede">I help agencies and marketing teams build, fix, and launch websites. Your stack, your process, your client — I fit right in.</p>
        <div className="hero-white-label">
          <span>White-label development</span>
          <p>Your brand, your client, your process.</p>
        </div>
        <div className="hero-actions">
          <CalBookingButton>Book a quick call</CalBookingButton>
          <a className="text-link" href="#featured">See my work <span>↓</span></a>
        </div>
      </div>
      <div className="tool-strip" data-reveal-stagger aria-label="Tools and platforms">
        <span className="tool-intro">I work with</span>
        <div className="tool-list">
          {[...primaryTools, ...secondaryTools].map(tool => (
            <span className="tool" key={tool.name}>
              <img src={tool.icon} alt="" aria-hidden="true" onError={event => { event.currentTarget.hidden = true }} />
              {tool.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function WhyMe() {
  const reasons = [['I adapt to your stack', 'I use the tools that make sense for the project.'], ['Fast and clean', 'Clear structure, maintainable builds, and no surprises at handoff.'], ['Easy to work with', 'Quick updates, straightforward communication, and a reliable handoff.']]
  return <section className="section-wrap why-section" aria-labelledby="why-title"><div className="why-intro" data-reveal><h2 id="why-title">A dev who makes<br /><span>your job easier.</span></h2></div><div className="reason-list" data-reveal-stagger>{reasons.map(([title, body]) => <div className="reason" key={title}><div><h3>{title}</h3><p>{body}</p></div></div>)}</div></section>
}

function Stack() {
  const services = [['Build', 'Turn a brief, design, or Figma into a working website.'], ['Fix', 'Take care of updates and issues on a site that’s already live.'], ['Support', 'Join your team for development tasks as projects come up.']]
  return <section className="section-wrap stack-section" id="stack"><div data-reveal><SectionLabel>Where I can step in</SectionLabel><h2 className="capability-heading">Build, fix, or<br /><span>keep things moving.</span></h2></div><ul className="capability-list" data-reveal-stagger>{services.map(([title, description]) => <li className="capability-item" key={title}><h3>{title}</h3><p>{description}</p></li>)}</ul></section>
}

function ProjectCard({ project }: { project: Project }) {
  const [imageFailed, setImageFailed] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const imageRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const image = imageRef.current
    if (!image) return

    const handleLoad = () => setImageLoaded(true)
    const handleError = () => setImageFailed(true)

    if (image.complete) {
      if (image.naturalWidth > 0) handleLoad()
      else handleError()
      return
    }

    image.addEventListener('load', handleLoad, { once: true })
    image.addEventListener('error', handleError, { once: true })
    return () => {
      image.removeEventListener('load', handleLoad)
      image.removeEventListener('error', handleError)
    }
  }, [])

  return <a className="project-card" href={project.url} target="_blank" rel="noreferrer" aria-label={`View ${project.name} project`} key={project.name}>
    <div className="project-art">
      {!imageFailed && <img ref={imageRef} src={project.image} alt="" className={imageLoaded ? 'is-loaded' : ''} loading="lazy" decoding="async" />}
      {imageFailed && <span className="art-word">{project.name.split(' ')[0]}</span>}
      <span className="project-type">{project.type}</span>
      <div className="project-info"><h3>{project.name}</h3></div>
    </div>
  </a>
}

function Projects() {
  return <section className="section-wrap work-section" id="work" aria-labelledby="work-title"><div className="work-top" data-reveal><div><SectionLabel>Selected work</SectionLabel><h2 id="work-title">A few things I&apos;ve<br /><span>helped build.</span></h2></div><p>A selection of projects built with agency and marketing teams.</p></div><div className="project-grid" data-reveal-stagger>{projects.slice(0, 6).map(project => <ProjectCard project={project} key={project.name} />)}</div></section>
}

function FeaturedWork() {
  const featured = [
    {
      project: projects[0],
      headline: 'From HTML to Webflow in 7 days.',
      problem: 'A partner agency needed a 9-page HTML build turned into a production Webflow site in record time.',
      work: 'Rebuilt all 9 pages in Webflow with a reusable class system, CMS-connected components and subtle animations. Built a component for live business data; the client\'s team handled the integration.',
      result: 'Live in 7 days. Clean, easy to edit, and all content updatable from the CMS.',
    },
    {
      project: projects[3],
      headline: 'From a single landing page to a full site.',
      problem: 'A partner agency\'s client had a landing page and needed it expanded with new pages (Solutions, Work with us, Company).',
      work: 'Translated the new designs into Webflow pages, built reusable CMS-connected components, cleaned up the existing build, improved the class system, added simple animations and ran SEO checks.',
      result: 'A scalable, better-organized site the team can keep extending.',
    },
  ]
  return <section className="section-wrap featured-section" id="featured" aria-labelledby="featured-title"><div className="featured-head" data-reveal><SectionLabel>Featured projects</SectionLabel><h2 id="featured-title">A few projects,<br /><span>up close.</span></h2><p>Selected case studies with the challenge, the work, and the outcome.</p></div><div className="case-grid" data-reveal-stagger>{featured.map(({ project, headline, problem, work, result }) => <article className="case-card" key={project.name}>
    <div className="case-meta"><span>WEBFLOW</span></div>
    <p className="case-project-name">{project.name}</p>
    <h3 className="case-headline">{headline}</h3>
    <dl className="case-fields"><div><dt>Problem</dt><dd>{problem}</dd></div><div><dt>What I did</dt><dd>{work}</dd></div><div><dt>Result</dt><dd>{result}</dd></div></dl>
    <a className="text-link" href={project.url} target="_blank" rel="noreferrer">View live project</a>
  </article>)}</div></section>
}

function Offer() {
  return <section className="section-wrap offer-section" aria-labelledby="offer-title"><div data-reveal><SectionLabel>A low-risk first step</SectionLabel><h2 id="offer-title">Start with one<br /><span>well-scoped task.</span></h2></div><div className="offer-content" data-reveal><p>We&apos;ll agree on the scope, timeline, and price before I start. If it&apos;s a good fit, we can plan the next step together.</p></div></section>
}

function Process() {
  const steps = [['Tell me what you need', 'Send me the brief, the Figma, or just a voice note.'], ['Get a clear plan', 'I give you a timeline and a price. No surprises.'], ['I build and update you', 'You always know what is happening and what comes next.'], ['Review and launch', 'We polish it together, then get it out into the world.']]
  return <section className="section-wrap process-section" id="process"><div className="process-head" data-reveal><SectionLabel>How we work</SectionLabel><h2>Simple from<br /><span>start to launch.</span></h2></div><div className="steps" data-reveal-stagger>{steps.map(([title, body]) => <div className="step" key={title}><h3>{title}</h3><p>{body}</p></div>)}</div></section>
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-inner" data-reveal>
        <div className="contact-top">
          <div className="contact-copy">
            <SectionLabel>Contact</SectionLabel>
            <h2>Let&apos;s get your project <em>moving.</em></h2>
            <p className="contact-lede">Need help building, fixing, or launching a site? Tell me what you&apos;re working on and I&apos;ll get back to you.</p>
          </div>
          <div className="contact-call">
            <p>Want to talk it through?</p>
            <CalBookingButton>Book a quick call</CalBookingButton>
          </div>
        </div>
        <div className="contact-form-heading">
          <h3>Or send a message</h3>
          <p>Share a few details and I&apos;ll get back to you.</p>
        </div>
        <ContactForm />
        <div className="contact-details">
          <a href="mailto:tahielpeed@gmail.com">tahielpeed@gmail.com</a>
          <span>+54 9 11 2464-7227</span>
        </div>
        <p className="location">Based in Argentina, working with teams in the US and Europe.</p>
      </div>
    </section>
  )
}

function Footer() { return <footer className="site-footer" data-reveal-stagger><span>© {new Date().getFullYear()} Tahiel Pedevilla</span><span>Made with ❤️ from Argentina</span><div><a href="https://www.linkedin.com/in/tahiel-pedevilla/" target="_blank" rel="noreferrer">LinkedIn</a><a href="mailto:tahielpeed@gmail.com">Email</a></div></footer> }

export default function Page() {
  const mainRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const main = mainRef.current
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!main || reduceMotion.matches) return

    const heroTargets = gsap.utils.toArray<HTMLElement>('[data-reveal-stagger]', main).filter(
      target => target.closest('.hero'),
    )
    const getChildren = (element: HTMLElement) => Array.from(element.children).filter(
      (child): child is HTMLElement => child instanceof HTMLElement,
    )
    const heroItems = heroTargets.flatMap(getChildren)
    const heroAnimation = gsap.fromTo(
      heroItems,
      { y: 12, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.65, stagger: 0.08, ease: 'power2.out', clearProps: 'all' },
    )

    const revealTargets = gsap.utils.toArray<HTMLElement>('[data-reveal], [data-reveal-stagger]', main)
      .filter(target => !target.closest('.hero'))
    const animatedTargets = new Set<HTMLElement>(heroItems)

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        currentObserver.unobserve(entry.target)
        if (reduceMotion.matches) return

        const element = entry.target as HTMLElement
        const targets = element.hasAttribute('data-reveal-stagger')
          ? getChildren(element)
          : [element]
        targets.forEach(target => animatedTargets.add(target))
        gsap.fromTo(
          targets,
          { y: 14, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.65, stagger: 0.07, ease: 'power2.out', clearProps: 'all' },
        )
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })

    revealTargets.forEach(target => observer.observe(target))

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (!event.matches) return
      observer.disconnect()
      const targets = Array.from(animatedTargets)
      gsap.killTweensOf(targets)
      gsap.set(targets, { clearProps: 'all' })
    }

    reduceMotion.addEventListener('change', handleMotionChange)

    return () => {
      observer.disconnect()
      reduceMotion.removeEventListener('change', handleMotionChange)
      heroAnimation.kill()
      const targets = Array.from(animatedTargets)
      gsap.killTweensOf(targets)
      gsap.set(targets, { clearProps: 'all' })
    }
  }, [])

  return <main ref={mainRef}><CalBookingSetup /><Header /><Hero /><FeaturedWork /><Projects /><Stack /><WhyMe /><Process /><Offer /><Contact /><Footer /></main>
}
