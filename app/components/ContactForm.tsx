"use client"

import { useEffect, useState, type FormEvent } from "react"

type SubmissionState = "idle" | "sending" | "sent" | "error"

export default function ContactForm() {
	const [status, setStatus] = useState<SubmissionState>("idle")
	const [plan, setPlan] = useState("")

	useEffect(() => {
		const selectedPlan =
			new URLSearchParams(window.location.search).get("plan")?.toLowerCase() ??
			""
		setPlan(selectedPlan)
	}, [])

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault()
		setStatus("sending")

		const form = event.currentTarget
		const formData = new FormData(form)
		const payload = Object.fromEntries(formData.entries())

		try {
			const response = await fetch("/api/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload),
			})

			if (!response.ok) {
				setStatus("error")
				return
			}

			form.reset()
			setStatus("sent")
		} catch (error) {
			console.error("Contact form request failed", error)
			setStatus("error")
		}
	}

	return (
		<form className="contact-form" onSubmit={handleSubmit}>
			<div className="contact-form-fields">
				<input type="hidden" name="plan" value={plan} />
				<label>
					<span>Name</span>
					<input autoComplete="name" name="name" required />
				</label>
				<label>
					<span>Email</span>
					<input autoComplete="email" name="email" required type="email" />
				</label>
				<label className="contact-full-width-field">
					<span>Website URL</span>
					<input
						type="text"
						inputMode="url"
						autoComplete="url"
						name="website"
						required
						placeholder="yoursite.com"
					/>
				</label>
				<label className="contact-full-width-field">
					<span>What do you need help with?</span>
					<textarea
						name="message"
						rows={4}
						placeholder="e.g. My site feels slow and the contact form stopped working."
					/>
				</label>
				<label aria-hidden="true" className="contact-form-trap">
					<span>Leave this field empty</span>
					<input autoComplete="off" name="trap" tabIndex={-1} />
				</label>
			</div>
			<div className="contact-form-footer">
				<button
					className="button button-primary"
					disabled={status === "sending"}
					type="submit"
				>
					{status === "sending" ? "Sending..." : "Get my free review"}
				</button>
			</div>
			{(status === "sent" || status === "error") && (
				<p
					aria-live="polite"
					className={`contact-form-status${status === "error" ? " is-error" : ""}`}
				>
					{status === "sent" &&
						(["care", "growth", "pro"].includes(plan)
							? `Thanks! I got your request for the ${plan.charAt(0).toUpperCase() + plan.slice(1)} plan. Within one business day I'll email you an invoice with bank transfer details. Your plan starts when the first payment arrives. After that, I'll ask for access to your site.`
							: "Thanks! I got your request.")}
					{status === "error" &&
						"Could not send your message. Please try again or email me directly."}
				</p>
			)}
		</form>
	)
}
