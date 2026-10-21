'use client'

import { getCalApi } from '@calcom/embed-react'
import { useEffect, useMemo, useState } from 'react'

const tools = [
  { name: 'Webflow', icon: 'webflow' },
  { name: 'WordPress', icon: 'wordpress' },
  { name: 'Framer', icon: 'framer' },
  { name: 'React', icon: 'react' },
  { name: 'Next.js', icon: 'nextdotjs' },
  { name: 'Figma', icon: 'figma' },
  { name: 'Tailwind', icon: 'tailwindcss' },
]

type Project = { name: string; type: string; description: string; url: string }

const projects: Project[] = [
  { name: 'Dolfin Partners', type: 'Webflow', description: 'A clear, confident site for a finance team.', url: 'https://www.dolfinpartners.com/' },
  { name: 'Purdy + Muroff', type: 'Webflow', description: 'A polished home for a real estate group.', url: 'https://www.purdymuroff.com/' },
  { name: 'Capital Cars Reading', type: 'Webflow', description: 'A site that helps people find their next car.', url: 'https://www.capitalcarsreading.co.uk/' },
  { name: 'Ironcloud', type: 'Webflow', description: 'A sharper digital presence for a cloud partner.', url: 'https://www.ironcloud.co/' },
  { name: 'Flamingo Homes', type: 'Webflow', description: 'Friendly, simple, and made to convert.', url: 'https://www.flamingohomes.com/' },
  { name: 'We Are Posta', type: 'Webflow', description: 'A bold studio site built from a Figma file.', url: 'https://www.weareposta.com/' },
  { name: 'Datavant', type: 'Webflow', description: 'A focused microsite for health data.', url: 'https://www.datavant.com/' },
  { name: 'Future of Health Data', type: 'Webflow', description: 'A clear platform for the future of health data.', url: 'https://www.futureofhealthdata.org/' },
  { name: 'Varney Inc', type: 'WordPress', description: 'A flexible marketing site, easy to update.', url: 'https://www.varneyinc.com/' },
  { name: 'Tuscan Gardens', type: 'WordPress', description: 'A warm digital home for senior living.', url: 'https://tuscangardens.com/' },
  { name: 'Latte Agency', type: 'React', description: 'A fast and playful agency experience.', url: 'https://latteagency.com/' },
  { name: 'Errepar', type: 'HTML / CSS / JS', description: 'A clean landing page with a lot of detail.', url: 'https://errepar.com/' }
]

function ArrowUpRight() { return <span aria-hidden="true" className="arrow arrow-up-right" /> }
function ArrowRight() { return <span aria-hidden="true" className="arrow arrow-right" /> }

function CalBookingSetup() {
  useEffect(() => {
    void (async () => {
      const cal = await getCalApi({ namespace: 'intro' })
      cal('ui', {
        hideEventTypeDetails: false,
        layout: 'month_view',
        theme: 'dark',
        cssVarsPerTheme: {
          light: { 'cal-brand': '#d4f36a' },
          dark: { 'cal-brand': '#d4f36a' },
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
function SectionLabel({ children }: { children: React.ReactNode }) { return <p className="section-label"><span />{children}</p> }

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  return <header className="site-header"><a href="#top" className="brand" aria-label="Tahiel Pedevilla home">TP<span>.</span></a><nav id="primary-navigation" className={menuOpen ? 'open' : ''} aria-label="Primary navigation"><a href="#work" onClick={closeMenu}>Work</a><a href="#process" onClick={closeMenu}>Process</a><a href="#contact" onClick={closeMenu}>Contact</a></nav><div className="header-actions"><a className="header-cta" href="#contact">Let&apos;s talk <ArrowUpRight /></a><button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} onClick={() => setMenuOpen(value => !value)}><span /><span /></button></div></header>
}

function Hero() {
  return <section className="hero section-wrap" id="top"><div className="hero-copy"><div className="status"><span className="status-dot" />Available for new projects</div><h1>Need an extra dev for your <em>web projects?</em> I&apos;ve got you.</h1><p className="hero-lede">I help agencies and marketing teams build, fix, and launch websites. Your stack, your process, your client — I fit right in.</p><div className="hero-actions"><CalBookingButton>Book a quick call <ArrowUpRight /></CalBookingButton><a className="text-link" href="#work">See my work <span>↓</span></a></div></div><div className="hero-side"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="hero-card"><span className="card-kicker">CURRENTLY</span><strong>Building good things<br />with good people.</strong><span className="card-line" /><small>Remote from Argentina<br />for teams everywhere</small></div></div><div className="tool-strip" aria-label="Tools and platforms"><span className="tool-intro">I work with</span>{tools.map(tool => <span className="tool" key={tool.name}><img src={`https://cdn.simpleicons.org/${tool.icon}/a1a29e`} alt="" aria-hidden="true" />{tool.name}</span>)}</div></section>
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
      <span className="visit">Visit site <ArrowRight /></span>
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
  return <section className="section-wrap featured-section" aria-labelledby="featured-title"><div className="featured-head"><SectionLabel>Featured projects</SectionLabel><h2 id="featured-title">The work behind<br /><span>the screenshots.</span></h2><p>A closer look at how I help teams ship with more clarity, speed, and confidence.</p></div><div className="case-grid">{featured.map((project, index) => <article className="case-card" key={project.name}><div className="case-meta"><span>0{index + 1}</span><span>{project.type}</span></div><h3>{project.name}</h3><div className="case-details"><div><span>Challenge</span><p>{index === 0 ? 'Turn AI-generated HTML into a complete 9 page Webflow site on a tight timeline.' : 'Create a polished real estate presence that feels easy to trust.'}</p></div><div><span>Contribution</span><p>{index === 0 ? 'Manually rebuilt the pages in Webflow and delivered the site in about a week.' : 'Structure, responsive build, CMS setup, and a careful handoff for the team.'}</p></div></div><a className="text-link" href={project.url} target="_blank" rel="noreferrer">View live project <ArrowUpRight /></a></article>)}</div></section>
}

function Process() {
  const steps = [['01', 'Tell me what you need', 'Send me the brief, the Figma, or just a voice note.'], ['02', 'Get a clear plan', 'I give you a timeline and a price. No surprises.'], ['03', 'I build and update you', 'You always know what is happening and what comes next.'], ['04', 'Review and launch', 'We polish it together, then get it out into the world.']]
  return <section className="section-wrap process-section" id="process"><div className="process-head"><SectionLabel>How we work</SectionLabel><h2>Simple from<br /><span>start to launch.</span></h2></div><div className="steps">{steps.map(([number, title, body]) => <div className="step" key={number}><span className="step-number">{number}</span><h3>{title}</h3><p>{body}</p></div>)}</div></section>
}

function Contact() { return <section className="contact-section" id="contact"><div className="contact-inner"><SectionLabel>Have a project?</SectionLabel><h2>Let&apos;s work <em> together.</em></h2><CalBookingButton>Book a quick call <ArrowUpRight /></CalBookingButton><div className="contact-details"><a href="mailto:tahielpeed@gmail.com">tahielpeed@gmail.com</a><span>+54 9 11 2464-7227</span></div><p className="location">Based in Argentina, working with teams in the US and Europe.</p></div></section> }

function Footer() { return <footer className="site-footer"><span>© {new Date().getFullYear()} Tahiel Pedevilla</span><span>Made with ❤️ from Argentina</span><div><a href="https://www.linkedin.com/in/tahiel-pedevilla/" target="_blank" rel="noreferrer">LinkedIn</a><a href="mailto:tahielpeed@gmail.com">Email</a></div></footer> }

export default function Page() { return <main><CalBookingSetup /><Header /><Hero /><ProblemSolution /><WhyMe /><Stack /><Projects /><FeaturedWork /><Process /><Contact /><Footer /></main> }
