"use client"

import { getCalApi } from "@calcom/embed-react"
import { gsap } from "gsap"
import { useEffect, useLayoutEffect, useRef, useState } from "react"
import ContactForm from "./components/ContactForm"

type Project = { name: string; type: string; url: string; image: string }

// This list controls which projects appear in Selected work; keep it to six or fewer.
const projects: Project[] = [
	{
		name: "Dolfin Partners",
		type: "Webflow",
		url: "https://www.dolfinpartners.com/",
		image: "/images/projects/dolphin-partners.webp",
	},
	{
		name: "Purdy + Muroff",
		type: "Webflow",
		url: "https://www.purdymuroff.com/",
		image: "/images/projects/purdy-muroff.webp",
	},
	{
		name: "Capital Cars Reading",
		type: "Webflow",
		url: "https://www.capitalcarsreading.co.uk/",
		image: "/images/projects/capital-cars.webp",
	},
	{
		name: "Ironcloud",
		type: "Webflow",
		url: "https://www.ironcloud.co/",
		image: "/images/projects/ironcloud.webp",
	},
	{
		name: "Varney Inc",
		type: "WordPress",
		url: "https://www.varneyinc.com/",
		image: "/images/projects/varney.webp",
	},
	{
		name: "Tuscan Gardens",
		type: "WordPress",
		url: "https://tuscangardens.com/",
		image: "/images/projects/tuscan-gardens.webp",
	},
]

function CalBookingSetup() {
	useEffect(() => {
		void (async () => {
			const cal = await getCalApi({ namespace: "30min" })
			const calGlobal = (
				window as Window & {
					Cal?: ((
						action: string,
						namespace: string,
						options?: { origin?: string },
					) => void) & {
						config?: { forwardQueryParams?: boolean }
					}
				}
			).Cal

			if (!calGlobal) {
				throw new Error("Cal.com embed did not initialize.")
			}

			calGlobal("init", "30min", { origin: "https://app.cal.com" })
			calGlobal.config = calGlobal.config ?? {}
			calGlobal.config.forwardQueryParams = true
			cal("ui", {
				hideEventTypeDetails: false,
				layout: "month_view",
			})
		})()
	}, [])

	return null
}

function CalBookingButton({
	children,
	className = "button button-primary",
}: {
	children: React.ReactNode
	className?: string
}) {
	return (
		<button
			type="button"
			className={className}
			data-cal-namespace="30min"
			data-cal-link="tahielpedevilla/30min"
			data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
		>
			{children}
		</button>
	)
}

function Header() {
	const [menuOpen, setMenuOpen] = useState(false)
	const menuButtonRef = useRef<HTMLButtonElement>(null)
	const mobileMenuRef = useRef<HTMLElement>(null)
	const menuTimelineRef = useRef<gsap.core.Timeline | null>(null)
	const restoreFocusRef = useRef(false)

	const closeMenu = (restoreFocus = false) => {
		restoreFocusRef.current = restoreFocus
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			setMenuOpen(false)
			if (restoreFocus) menuButtonRef.current?.focus({ preventScroll: true })
			return
		}
		menuTimelineRef.current?.reverse()
	}

	useLayoutEffect(() => {
		const menu = mobileMenuRef.current
		if (!menuOpen || !menu) return

		const links = gsap.utils.toArray<HTMLElement>(
			".mobile-menu-link, .mobile-menu-cta",
			menu,
		)
		const reducedMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches
		const timeline = gsap.timeline({
			paused: true,
			onComplete: () => links[0]?.focus({ preventScroll: true }),
			onReverseComplete: () => {
				setMenuOpen(false)
				if (restoreFocusRef.current)
					menuButtonRef.current?.focus({ preventScroll: true })
				restoreFocusRef.current = false
			},
		})

		if (reducedMotion) {
			gsap.set([menu, ...links], { clearProps: "all" })
			links[0]?.focus({ preventScroll: true })
		} else {
			timeline
				.fromTo(
					menu,
					{ yPercent: -100 },
					{ yPercent: 0, duration: 0.48, ease: "power3.out" },
				)
				.fromTo(
					links,
					{ y: 18, autoAlpha: 0 },
					{
						y: 0,
						autoAlpha: 1,
						duration: 0.34,
						stagger: 0.06,
						ease: "power2.out",
					},
					"-=0.2",
				)
		}
		menuTimelineRef.current = timeline
		timeline.play()
		timeline.play()

		return () => {
			timeline.kill()
			gsap.set([menu, ...links], { clearProps: "all" })
			menuTimelineRef.current = null
		}
	}, [menuOpen])

	useEffect(() => {
		if (!menuOpen) return
		const previousOverflow = document.body.style.overflow
		const pageContent = Array.from(
			document.querySelectorAll<HTMLElement>("main > section, main > footer"),
		)
		const previousInert = pageContent.map((element) => element.inert)
		document.body.style.overflow = "hidden"
		pageContent.forEach((element) => {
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
		const desktopBreakpoint = window.matchMedia("(min-width: 801px)")
		const closeOnDesktop = (event: MediaQueryListEvent) => {
			if (event.matches) setMenuOpen(false)
		}
		desktopBreakpoint.addEventListener("change", closeOnDesktop)
		return () => desktopBreakpoint.removeEventListener("change", closeOnDesktop)
	}, [menuOpen])

	const handleMenuKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
		if (event.key === "Escape") {
			event.preventDefault()
			closeMenu(true)
			return
		}

		if (event.key !== "Tab" || !mobileMenuRef.current) return
		const focusable = mobileMenuRef.current.querySelectorAll<HTMLElement>("a")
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
			<a href="#top" className="brand" aria-label="Tahiel Pedevilla home">
				Tahiel Pedevilla
			</a>
			<nav className="desktop-navigation" aria-label="Primary navigation">
				<a href="#plans">Plans</a>
				<a href="#work">Work</a>
				<a href="#about">About</a>
				<a href="#process">Process</a>
				<a href="#faq">FAQs</a>
				<a href="#contact">Contact</a>
			</nav>
			<div className="header-actions">
				<a className="header-cta" href="#contact">
					Free site review
				</a>
				<button
					ref={menuButtonRef}
					className="menu-toggle"
					type="button"
					aria-expanded={menuOpen}
					aria-controls="mobile-navigation"
					aria-label={
						menuOpen ? "Close navigation menu" : "Open navigation menu"
					}
					onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
				>
					<span />
					<span />
				</button>
			</div>
			<nav
				ref={mobileMenuRef}
				id="mobile-navigation"
				className={`mobile-menu${menuOpen ? " open" : ""}`}
				aria-label="Mobile navigation"
				aria-hidden={!menuOpen}
				onKeyDown={handleMenuKeyDown}
			>
				<a
					className="mobile-menu-link"
					href="#plans"
					onClick={() => closeMenu(true)}
				>
					Plans
				</a>
				<a
					className="mobile-menu-link"
					href="#work"
					onClick={() => closeMenu(true)}
				>
					Work
				</a>
				<a
					className="mobile-menu-link"
					href="#about"
					onClick={() => closeMenu(true)}
				>
					About
				</a>
				<a
					className="mobile-menu-link"
					href="#process"
					onClick={() => closeMenu(true)}
				>
					Process
				</a>
				<a
					className="mobile-menu-link"
					href="#faq"
					onClick={() => closeMenu(true)}
				>
					FAQs
				</a>
				<a
					className="mobile-menu-link"
					href="#contact"
					onClick={() => closeMenu(true)}
				>
					Contact
				</a>
				<a
					className="mobile-menu-cta"
					href="#contact"
					onClick={() => closeMenu(true)}
				>
					Free site review
				</a>
			</nav>
		</header>
	)
}

function Hero() {
	return (
		<section className="hero section-wrap" id="top">
			<div className="hero-copy">
				<h1>
					Your website, taken care of.
					<br />
					Every month.
				</h1>
				<p className="hero-lede">
					You don&apos;t have time for plugin updates, broken forms or a slow
					site. I take care of it for a fixed monthly price. Plans start at
					$129.
				</p>
				<div className="hero-actions">
					<a className="button button-primary" href="#contact">
						Free site review
					</a>
					<a className="text-link" href="#plans">
						See plans <span>↓</span>
					</a>
				</div>
			</div>
		</section>
	)
}

function About() {
	return (
		<section
			className="section-wrap about-section"
			id="about"
			aria-labelledby="about-title"
		>
			<img
				className="about-photo"
				src="/images/tahiel-headshot.avif"
				alt="Tahiel Pedevilla"
				loading="lazy"
			/>
			<div className="about-copy">
				<h2 id="about-title">Hi, I&apos;m Tahiel.</h2>
				<p>
					I&apos;m a web developer from Argentina with almost 5 years of
					experience. I build and maintain WordPress and Webflow sites for
					businesses and agencies in the US and Europe. I help site owners keep
					their websites updated, fast and working, without hiring a full-time
					developer.
				</p>
			</div>
		</section>
	)
}

function MonthlyPlans() {
	const plans = [
		{
			name: "Care",
			hours: "1 hour per month",
			price: "$129 per month",
			features: [
				"Uptime and backup monitoring",
				"Platform updates (plus plugins and themes on WordPress)",
				"Monthly health check: forms, links, and speed",
				"1 hour of small changes",
			],
		},
		{
			name: "Growth",
			hours: "3 hours per month",
			price: "$249 per month",
			features: [
				"Everything in Care",
				"3 hours of changes and content updates",
				"Monthly speed and SEO report, with 2 fixes applied",
				"Reply within 1 business day",
			],
		},
		{
			name: "Pro",
			hours: "6 hours per month",
			price: "$449 per month",
			features: [
				"Everything in Growth",
				"6 hours of changes, content, and small builds",
				"Analytics and tracking check (GA4 and Tag Manager)",
				"One improvement every 3 months: a new landing page or conversion fix",
				"Same-day reply for urgent issues",
			],
		},
	]

	return (
		<section
			className="section-wrap plans-section"
			id="plans"
			aria-labelledby="plans-title"
		>
			<div className="section-heading">
				<div>
					<h2 id="plans-title">Monthly support plans</h2>
				</div>
				<p>Fixed price. No surprises.</p>
			</div>
			<div className="plans-grid">
				{plans.map(({ name, hours, price, features }) => (
					<article className="plan-card" key={name}>
						<div className="plan-head">
							<h3>{name}</h3>
							<p className="plan-hours">{hours}</p>
						</div>
						<p className="plan-price">{price}</p>
						<ul className="plan-features">
							{features.map((feature) => (
								<li key={feature}>{feature}</li>
							))}
						</ul>
						<a
							className="button button-primary"
							href={`/?plan=${name.toLowerCase()}#contact`}
						>
							Start with {name}
						</a>
					</article>
				))}
			</div>
			<p className="availability">
				Each plan covers one website. Unused hours don&apos;t roll over. Larger
				projects are quoted separately. Additional development: $65/hour.
			</p>
			<p className="availability">
				No contracts. Cancel any time.
			</p>
			<a className="text-link" href="#contact">
				Not sure which one? Send me your site
			</a>
		</section>
	)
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

		image.addEventListener("load", handleLoad, { once: true })
		image.addEventListener("error", handleError, { once: true })
		return () => {
			image.removeEventListener("load", handleLoad)
			image.removeEventListener("error", handleError)
		}
	}, [])

	return (
		<a
			className="project-card"
			href={project.url}
			target="_blank"
			rel="noreferrer"
			aria-label={`View ${project.name} project`}
			key={project.name}
		>
			<div className="project-art">
				{!imageFailed && (
					<img
						ref={imageRef}
						src={project.image}
						alt=""
						className={imageLoaded ? "is-loaded" : ""}
						loading="lazy"
						decoding="async"
					/>
				)}
				{imageFailed && (
					<span className="art-word">{project.name.split(" ")[0]}</span>
				)}
				<span className="project-type">{project.type}</span>
				<div className="project-info">
					<h3>{project.name}</h3>
				</div>
			</div>
		</a>
	)
}

function Projects() {
	return (
		<section
			className="section-wrap work-section"
			id="work"
			aria-labelledby="work-title"
		>
			<div className="work-top">
				<div>
					<h2 id="work-title">My <span>work.</span></h2>
				</div>
				<p>
					Experienced in maintaining multiple websites, handling ongoing
					updates, fixing issues, and improving performance for US-based teams.
				</p>
			</div>
			<div className="project-grid">
				{projects.slice(0, 6).map((project) => (
					<ProjectCard project={project} key={project.name} />
				))}
			</div>
		</section>
	)
}

function Offer() {
	return (
		<section
			className="section-wrap offer-section"
			id="start-small"
			aria-labelledby="offer-title"
		>
			<div>
				<h2 id="offer-title">
					Not sure yet?
					<br />
					<span>Start small.</span>
				</h2>
			</div>
			<div className="offer-content">
				<p>
					Not sure which monthly plan fits? Send me one small website issue to
					start. I&apos;ll tell you the cost first, then we can choose the right
					plan for ongoing support.
				</p>
				<a className="text-link" href="/?plan=task#contact">
					Send me a task →
				</a>
			</div>
		</section>
	)
}

function Process() {
	const steps = [
		[
			"01",
			"Send me your site",
			"Share your URL in the form. Within one business day I review it and tell you what needs attention.",
		],
		[
			"02",
			"Pick a plan",
			"I tell you which plan fits. You choose it. Fixed price, no surprises.",
		],
		[
			"03",
			"First week",
			"I set up backups and monitoring, update everything and fix the first issues.",
		],
		[
			"04",
			"Every month",
			"I keep it running and send you a short note with what I did and the hours used.",
		],
	]

	return (
		<section className="section-wrap process-section" id="process">
			<div className="process-head">
				<h2>
					How it
					<br />
					<span>works.</span>
				</h2>
			</div>
			<div className="process-steps">
				{steps.map(([number, title, body]) => (
					<article className="process-step" key={number}>
						<span className="process-step-number" aria-hidden="true">
							{number}
						</span>
						<div>
							<h3>{title}</h3>
							<p>{body}</p>
						</div>
					</article>
				))}
			</div>
		</section>
	)
}

function FAQ() {
	const questions = [
		[
			"What counts as a small change?",
			"Text and image edits, new sections on existing pages, form fixes and small design tweaks. If a task will take longer, I'll tell you how many hours it needs before I start.",
		],
		[
			"Can I cancel?",
			"Yes. There are no contracts. Cancel anytime, and your plan ends at the end of that month.",
		],
		[
			"What do you need to start?",
			"Your site URL and access to your Webflow or WordPress account.",
		],
		[
			"Who pays for hosting and plugins?",
			"You do, directly. My plans cover my time only. If a plugin needs a paid license, I'll ask you before buying it.",
		],
		[
			"What if an update breaks my site?",
			"Before I update anything, I check that a recent backup exists. If something breaks, I restore it or fix it and tell you what happened. For urgent issues on the Pro plan, I reply the same day.",
		],
		[
			"Do you work with agencies?",
			"Yes. If you build sites for clients, I can take care of them for you. You keep the client relationship, and I do the maintenance behind the scenes. Send me a message and we can discuss how to work together.",
		],
	]
	return (
		<section className="section-wrap stack-section faq-section" id="faq">
			<div>
				<h2 className="capability-heading">FAQs.</h2>
			</div>
			<ul className="capability-list">
				{questions.map(([title, description]) => (
					<li className="capability-item" key={title}>
						<details className="faq-item">
							<summary>
								<h3>{title}</h3>
							</summary>
							<p>{description}</p>
						</details>
					</li>
				))}
			</ul>
		</section>
	)
}

function Contact() {
	return (
		<section className="contact-section" id="contact">
			<div className="contact-inner">
				<div className="contact-top">
					<div className="contact-copy">
						<h2>Get a free review of your website.</h2>
						<p className="contact-lede">
							I check speed, outdated plugins and platform, broken forms and
							broken links. Within one business day you get a short list of what
							to fix and the plan that fits.
						</p>
					</div>
				</div>
				<ContactForm />
				<CalBookingButton className="text-link">
					Prefer to talk? Book a 30-minute call
				</CalBookingButton>
				<div className="contact-details">
					<a href="mailto:tahielpeed@gmail.com">tahielpeed@gmail.com</a>
					<span>+54 9 11 2464-7227</span>
				</div>
				<p className="location">
					Based in Argentina, working with teams in the US and Europe.
				</p>
			</div>
		</section>
	)
}

function Footer() {
	return (
		<footer className="site-footer">
			<span>© {new Date().getFullYear()} Tahiel Pedevilla</span>
			<span>Made with ❤️ from Argentina</span>
			<div>
				<a
					href="https://www.linkedin.com/in/tahiel-pedevilla/"
					target="_blank"
					rel="noreferrer"
				>
					LinkedIn
				</a>
				<a href="mailto:tahielpeed@gmail.com">Email</a>
			</div>
		</footer>
	)
}

export default function Page() {
	return (
		<main>
			<CalBookingSetup />
			<Header />
			<Hero />
			<MonthlyPlans />
			<Offer />
			<About />
			<Projects />
			<Process />
			<FAQ />
			<Contact />
			<Footer />
		</main>
	)
}
