'use client'

import { useEffect, useMemo, useState } from 'react'

const tools = ['Webflow', 'WordPress', 'Framer', 'React', 'Next.js', 'Figma', 'Tailwind']
const bookingUrl = 'https://cal.com/tahielpedevilla/intro'

type Project = { name: string; type: string; description: string; url: string }

const projects: Project[] = [
  { name: 'Dolfin Partners', type: 'Webflow', description: 'A clear, confident site for a finance team.', url: 'https://dolfinpartners.com' },
  { name: 'Purdy + Muroff', type: 'Webflow', description: 'A polished home for a real estate group.', url: 'https://purdymuroff.com' },
  { name: 'Capital Cars Reading', type: 'Webflow', description: 'A site that helps people find their next car.', url: 'https://capitalcarsreading.co.uk' },
  { name: 'Ironcloud', type: 'Webflow', description: 'A sharper digital presence for a cloud partner.', url: 'https://ironcloud.co.uk' },
  { name: 'Flamingo Homes', type: 'Webflow', description: 'Friendly, simple, and made to convert.', url: 'https://flamingohomes.co.uk' },
  { name: 'We Are Posta', type: 'Webflow', description: 'A bold studio site built from a Figma file.', url: 'https://weareposta.com' },
  { name: 'Datavant', type: 'Webflow', description: 'A focused microsite for health data.', url: 'https://datavant.com' },
  { name: 'Future of Health Data', type: 'Webflow', description: 'A clear platform for the future of health data.', url: 'https://www.futureofhealthdata.org/' },
  { name: 'Varney Inc', type: 'WordPress', description: 'A flexible marketing site, easy to update.', url: 'https://varneyinc.com' },
  { name: 'Tuscan Gardens', type: 'WordPress', description: 'A warm digital home for senior living.', url: 'https://tuscangardens.com' },
  { name: 'Latte Agency', type: 'React', description: 'A fast and playful agency experience.', url: 'https://latteagency.com' },
  { name: 'Errepar', type: 'HTML / CSS / JS', description: 'A clean landing page with a lot of detail.', url: 'https://errepar.com' },
  { name: 'Jemersoft', type: 'HTML / CSS / JS', description: 'A crisp digital home for a technology team.', url: 'https://www.jemersoft.com/' },
]

function ArrowUpRight() { return <span aria-hidden="true" className="arrow" /> }

function CalBookingSetup() {
  useEffect(() => {
    const calWindow = window as typeof window & {
      Cal?: ((...args: unknown[]) => void) & { q?: unknown[]; ns?: Record<string, (...args: unknown[]) => void>; loaded?: boolean }
    }
    const documentRef = document
    const existingCal = calWindow.Cal

    if (existingCal?.loaded) return

    const cal = existingCal || Object.assign((...args: unknown[]) => {
      const [first, second, ...rest] = args
      if (first === 'init' && typeof second === 'string') {
        cal.ns = cal.ns || {}
        const api = Object.assign((...namespaceArgs: unknown[]) => {
          api.q?.push(namespaceArgs)
        }, { q: [] as unknown[] })
        cal.ns[second] = api
        cal.q?.push(['initNamespace', second])
        api.q?.push(['init', second, ...rest])
        return
      }
      cal.q?.push(args)
    }, { q: [] as unknown[] })
    calWindow.Cal = cal

    if (!cal.loaded) {
      const script = documentRef.createElement('script')
      script.src = 'https://app.cal.com/embed/embed.js'
      script.async = true
      documentRef.head.appendChild(script)
      cal.loaded = true
    }

    cal('init', 'intro', { origin: 'https://app.cal.com' })
    cal.ns = cal.ns || {}
    cal.ns.intro = cal.ns.intro || Object.assign((...args: unknown[]) => {
      cal.ns?.intro?.q?.push(args)
    }, { q: [] as unknown[] })
    cal.ns.intro('ui', {
      theme: 'dark',
      cssVarsPerTheme: { light: { 'cal-brand': '#D4F36A' }, dark: { 'cal-brand': '#D4F36A' } },
      hideEventTypeDetails: true,
      layout: 'month_view',
      useSlotsViewOnSmallScreen: true,
    })

    return () => {
      const script = documentRef.querySelector('script[src="https://app.cal.com/embed/embed.js"]')
      if (script && !documentRef.querySelector('[data-cal-cleanup]')) script.setAttribute('data-cal-cleanup', 'true')
    }
  }, [])

  return null
}
function SectionLabel({ children }: { children: React.ReactNode }) { return <p className="section-label"><span />{children}</p> }

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  return <header className="site-header"><a href="#top" className="brand" aria-label="Tahiel Pedevilla home">TP<span>.</span></a><nav id="primary-navigation" className={menuOpen ? 'open' : ''} aria-label="Primary navigation"><a href="#work" onClick={closeMenu}>Work</a><a href="#process" onClick={closeMenu}>Process</a><a href="#contact" onClick={closeMenu}>Contact</a></nav><div className="header-actions"><a className="header-cta" href="#contact">Let&apos;s talk <ArrowUpRight /></a><button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} onClick={() => setMenuOpen(value => !value)}><span /><span /></button></div></header>
}

function Hero() {
  return <section className="hero section-wrap" id="top"><div className="hero-copy"><div className="status"><span className="status-dot" />Available for new projects</div><h1>Need an extra dev for your <em>web projects?</em> I&apos;ve got you.</h1><p className="hero-lede">I help agencies and marketing teams build, fix, and launch websites. Your stack, your process, your client — I fit right in.</p><div className="hero-actions"><a className="button button-primary" href={bookingUrl} data-cal-link="tahielpedevilla/intro" data-cal-namespace="intro" data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":true,"theme":"dark"}'>Book a quick call <ArrowUpRight /></a><a className="text-link" href="#work">See my work <span>↓</span></a></div></div><div className="hero-side"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="hero-card"><span className="card-kicker">CURRENTLY</span><strong>Building good things<br />with good people.</strong><span className="card-line" /><small>Remote from Argentina<br />for teams everywhere</small></div></div><div className="tool-strip" aria-label="Tools and platforms"><span className="tool-intro">I work with</span>{tools.map(tool => <span className="tool" key={tool}>{tool}</span>)}</div></section>
}

function ProblemSolution() {
  const rows = [['Your team is fully booked', 'I jump in as extra hands. No long onboarding.'], ['Different tools for every client', 'Webflow, WordPress, Framer, React — I work with whatever you\'ve got.'], ['You need reliable, not another hire', 'No contracts, no HR headache. Just book me when you need me.']]
  return <section className="section-wrap problem-section"><SectionLabel>Sound familiar?</SectionLabel><div className="section-heading"><h2>More projects are great.<br /><span>More work isn&apos;t always.</span></h2><p>That&apos;s where I come in. I make the development part feel easy, so your team can focus on the work only they can do.</p></div><div className="problem-grid">{rows.map(([problem, solution], i) => <div className="problem-card" key={problem}><span className="number">0{i + 1}</span><h3>{problem}</h3><div className="connector">↓</div><p>{solution}</p></div>)}</div></section>
}

function WhyMe() {
  const reasons = [['01', 'I adapt to your stack', 'I’m not only a Webflow dev. I use what makes sense for the project.'], ['02', 'Fast and clean', 'Good structure, clean code, and no weird surprises six months later.'], ['03', 'Easy to work with', 'Slack, Loom, quick calls — simple communication and clear updates.'], ['04', 'White-label friendly', 'Your brand, your client, your process. I can work quietly behind the scenes.']]
  return <section className="section-wrap why-section"><div className="why-intro"><SectionLabel>Why me?</SectionLabel><h2>A dev who makes<br /><span>your job easier.</span></h2></div><div className="reason-list">{reasons.map(([number, title, body]) => <div className="reason" key={number}><span className="number">{number}</span><div><h3>{title}</h3><p>{body}</p></div><ArrowUpRight /></div>)}</div></section>
}

function Stack() {
  return <section className="section-wrap stack-section"><SectionLabel>What I can do</SectionLabel><div className="stack-layout"><h2>Whatever your<br /><span>project needs.</span></h2><div className="stack-groups"><div><span className="stack-label">No-code / low-code</span><p>Webflow <i>·</i> WordPress <i>·</i> Framer</p></div><div><span className="stack-label">Code</span><p>React <i>·</i> Next.js <i>·</i> HTML <i>·</i> CSS <i>·</i> JavaScript <i>·</i> Tailwind</p></div><div className="stack-note">Not sure which one you need? Doesn&apos;t matter — tell me about the project and we&apos;ll figure out the best fit.</div></div></div></section>
}

function ProjectCard({ project }: { project: Project }) {
  const [imageFailed, setImageFailed] = useState(false)
  const screenshotUrl = `https://api.microlink.io?url=${encodeURIComponent(project.url)}&screenshot=true&screenshot.fullPage=false&screenshot.viewport.width=1440&screenshot.viewport.height=900&meta=false&embed=screenshot.url`
  return <a className="project-card" href={project.url} target="_blank" rel="noreferrer" aria-label={`View ${project.name} project`} key={project.name}>
    <div className="project-art">
      {!imageFailed && <img src={screenshotUrl} alt="" loading="lazy" onError={() => setImageFailed(true)} />}
      {imageFailed && <span className="art-word">{project.name.split(' ')[0]}</span>}
      <span className="project-overlay" />
      <span className="visit">Visit site <ArrowUpRight /></span>
    </div>
    <div className="project-info"><div><h3>{project.name}</h3><p>{project.description}</p></div><span className="project-type">{project.type}</span></div>
  </a>
}

function Projects() {
  const filters = ['All', 'Webflow', 'WordPress', 'React', 'HTML / CSS / JS'];
  const [active, setActive] = useState('All')
  const visible = useMemo(() => active === 'All' ? projects : projects.filter(p => p.type === active), [active])
  return <section className="section-wrap work-section" id="work"><div className="work-top"><div><SectionLabel>Selected work</SectionLabel><h2>A few things I&apos;ve<br /><span>helped build.</span></h2></div><p>Real projects for real teams.<br />Choose a category to explore.</p></div><div className="filters" role="tablist" aria-label="Filter projects">{filters.map(filter => <button type="button" className={active === filter ? 'active' : ''} key={filter} onClick={() => setActive(filter)} role="tab" aria-selected={active === filter} aria-controls="project-results" id={`filter-${filter.toLowerCase().replaceAll(' ', '-')}`}>{filter}</button>)}</div><p className="results-count" aria-live="polite">Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}{active !== 'All' ? ` in ${active}` : ''}.</p><div className="project-grid" id="project-results" role="tabpanel" aria-labelledby={`filter-${active.toLowerCase().replaceAll(' ', '-')}`}>{visible.map(project => <ProjectCard project={project} key={project.name} />)}</div></section>
}

function FeaturedWork() {
  const featured = projects.slice(0, 2)
  return <section className="section-wrap featured-section" aria-labelledby="featured-title"><div className="featured-head"><SectionLabel>Featured projects</SectionLabel><h2 id="featured-title">The work behind<br /><span>the screenshots.</span></h2><p>A closer look at how I help teams ship with more clarity, speed, and confidence.</p></div><div className="case-grid">{featured.map((project, index) => <article className="case-card" key={project.name}><div className="case-meta"><span>0{index + 1}</span><span>{project.type}</span></div><h3>{project.name}</h3><div className="case-details"><div><span>Challenge</span><p>{index === 0 ? 'Turn a complex finance offering into a clear, credible digital experience.' : 'Create a polished real estate presence that feels easy to trust.'}</p></div><div><span>Contribution</span><p>Structure, responsive build, CMS setup, and a careful handoff for the team.</p></div></div><a className="text-link" href={project.url} target="_blank" rel="noreferrer">View live project <ArrowUpRight /></a></article>)}</div></section>
}

function SocialProof() {
  return <section className="section-wrap proof-section" aria-labelledby="proof-title"><div><SectionLabel>Good people, good work</SectionLabel><h2 id="proof-title">A reliable pair<br /><span>of extra hands.</span></h2></div><div className="proof-content"><blockquote>“Tahiel is the kind of developer you want on a busy project: thoughtful, fast, and easy to trust with the details.”</blockquote><p className="proof-attribution">— A partner from a recent agency project</p><a className="button button-secondary" href="#contact">Let&apos;s talk about your project <ArrowUpRight /></a></div></section>
}

function Process() {
  const steps = [['01', 'Tell me what you need', 'Send me the brief, the Figma, or just a voice note.'], ['02', 'Get a clear plan', 'I give you a timeline and a price. No surprises.'], ['03', 'I build and update you', 'You always know what is happening and what comes next.'], ['04', 'Review and launch', 'We polish it together, then get it out into the world.']]
  return <section className="section-wrap process-section" id="process"><div className="process-head"><SectionLabel>How we work</SectionLabel><h2>Simple from<br /><span>start to launch.</span></h2></div><div className="steps">{steps.map(([number, title, body]) => <div className="step" key={number}><span className="step-number">{number}</span><h3>{title}</h3><p>{body}</p></div>)}</div></section>
}

function Contact() { return <section className="contact-section" id="contact"><div className="contact-inner"><SectionLabel>Have a project?</SectionLabel><h2>Let&apos;s build something<br /><em>good together.</em></h2><a className="button button-primary" href={bookingUrl} data-cal-link="tahielpedevilla/intro" data-cal-namespace="intro" data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":true,"theme":"dark"}'>Start a conversation <ArrowUpRight /></a><div className="contact-details"><a href="mailto:tahielpeed@gmail.com">tahielpeed@gmail.com</a><a href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a><span>+54 9 11 2464-7227</span></div><p className="location">Based in Argentina, working with teams in the US and Europe.</p></div></section> }

function Footer() { return <footer className="site-footer"><span>© 2026 Tahiel Pedevilla</span><span>Made with care from Argentina</span><div><a href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a><a href="mailto:tahielpeed@gmail.com">Email</a></div></footer> }

export default function Page() { return <main><CalBookingSetup /><Header /><Hero /><ProblemSolution /><WhyMe /><Stack /><Projects /><FeaturedWork /><SocialProof /><Process /><Contact /><Footer /></main> }
