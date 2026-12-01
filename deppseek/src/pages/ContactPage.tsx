import { useState, type FormEvent } from 'react'
import {
  ArrowRight,
  Check,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { isValidEmail } from '../lib/utils'
import { useToastStore } from '../store/toast'
import { Accordion } from '../components/ui/Accordion'
import { Button } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'

interface ContactForm {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

type ContactErrors = Partial<Record<keyof ContactForm, string>>

const subjects = [
  'General enquiry',
  'Private appointment',
  'Order support',
  'Servicing & repairs',
  'Press & partnerships',
]

const faqs = [
  {
    title: 'Do I need an appointment?',
    body: 'You are welcome to visit during boutique hours without an appointment. For a dedicated viewing — with several references prepared in advance — we recommend booking 24 hours ahead by email or telephone.',
  },
  {
    title: 'Can you source a specific reference?',
    body: 'Often, yes. Our relationships with the five houses give us access to references that are not listed online. Write to us with the maison, reference number and any photographs you have, and we will respond within two business days.',
  },
  {
    title: 'Do you ship internationally?',
    body: 'We ship to selected destinations in Southeast Asia, Japan, Hong Kong and the European Union. Please contact us before ordering from outside Vietnam so we can confirm service availability and estimate delivery.',
  },
  {
    title: 'Can I service a watch bought elsewhere?',
    body: 'Our watchmakers service the five houses we represent regardless of where the watch was purchased. A written estimate is provided before any work begins.',
  },
]

export function ContactPage() {
  useDocumentTitle('Contact & appointments')
  const addToast = useToastStore((state) => state.addToast)
  const [form, setForm] = useState<ContactForm>({
    name: '',
    email: '',
    phone: '',
    subject: subjects[0],
    message: '',
  })
  const [errors, setErrors] = useState<ContactErrors>({})
  const [submitted, setSubmitted] = useState(false)

  const update = <K extends keyof ContactForm>(key: K, value: ContactForm[K]) => {
    setForm((current) => ({ ...current, [key]: value }))
    setErrors((current) => {
      if (!current[key]) return current
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const next: ContactErrors = {}
    if (form.name.trim().length < 2) next.name = 'Please enter your name.'
    if (!isValidEmail(form.email)) next.email = 'Please enter a valid email address.'
    if (form.message.trim().length < 10) {
      next.message = 'Please tell us a little more (at least 10 characters).'
    }
    setErrors(next)

    if (Object.keys(next).length > 0) {
      const first = Object.keys(next)[0]
      const field = document.getElementById(`contact-${first}`)
      field?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
        field.focus({ preventScroll: true })
      }
      return
    }

    try {
      const stored = window.localStorage.getItem('chronos-messages')
      const list = stored ? JSON.parse(stored) : []
      window.localStorage.setItem(
        'chronos-messages',
        JSON.stringify([
          ...list,
          { ...form, createdAt: new Date().toISOString() },
        ]),
      )
    } catch {
      // A failed local write should not prevent the confirmation state.
    }

    setSubmitted(true)
    addToast({
      title: 'Your message has been recorded',
      description: 'This demonstration does not send email, but the form works.',
      tone: 'success',
    })
  }

  const resetForm = () => {
    setSubmitted(false)
    setForm({ name: '', email: '', phone: '', subject: subjects[0], message: '' })
    setErrors({})
  }

  return (
    <div className="pb-16 sm:pb-20 lg:pb-28">
      <div className="border-b border-line bg-cream/50">
        <div className="container-x flex items-center gap-2 py-4 text-[0.58rem] uppercase tracking-[0.16em] text-muted">
          <Link to="/" className="transition-colors hover:text-ink">
            Home
          </Link>
          <span className="text-line">/</span>
          <span className="text-ink">Contact</span>
        </div>
      </div>

      <section className="container-x pt-10 sm:pt-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Client care</p>
            <h1 className="mt-5 font-serif text-[clamp(2.9rem,6vw,5rem)] leading-[0.94] tracking-[-0.025em] text-ink">
              Begin a
              <br />
              <em className="font-light italic text-gold-deep">conversation.</em>
            </h1>
            <p className="mt-6 max-w-md text-[0.92rem] leading-7 text-muted">
              Whether you are choosing a first watch, seeking a rare reference or
              arranging a service, a person — not a form — will read your message and
              reply.
            </p>

            <div className="mt-8 space-y-5 border-t border-line pt-6">
              <a href={`mailto:${site.email}`} className="group flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line text-gold-deep transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-canvas">
                  <Mail size={15} strokeWidth={1.3} />
                </span>
                <span>
                  <span className="block text-[0.54rem] font-medium uppercase tracking-[0.18em] text-muted">
                    Write to us
                  </span>
                  <span className="mt-1 block text-[0.88rem] text-ink transition-colors group-hover:text-gold-deep">
                    {site.email}
                  </span>
                </span>
              </a>

              <a href={`tel:${site.phoneHref}`} className="group flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line text-gold-deep transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-canvas">
                  <Phone size={15} strokeWidth={1.3} />
                </span>
                <span>
                  <span className="block text-[0.54rem] font-medium uppercase tracking-[0.18em] text-muted">
                    Call the boutique
                  </span>
                  <span className="mt-1 block text-[0.88rem] text-ink transition-colors group-hover:text-gold-deep">
                    {site.phone}
                  </span>
                </span>
              </a>

              <a href={`mailto:${site.appointmentsEmail}`} className="group flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line text-gold-deep transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-canvas">
                  <Clock size={15} strokeWidth={1.3} />
                </span>
                <span>
                  <span className="block text-[0.54rem] font-medium uppercase tracking-[0.18em] text-muted">
                    Private appointments
                  </span>
                  <span className="mt-1 block text-[0.88rem] text-ink transition-colors group-hover:text-gold-deep">
                    {site.appointmentsEmail}
                  </span>
                </span>
              </a>
            </div>

            <p className="mt-7 border-l border-gold/40 pl-4 text-[0.72rem] leading-6 text-muted">
              Our client care team replies within one business day, Monday to Saturday.
              Messages sent through this demonstration form are stored only in your
              browser.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.08}>
            {submitted ? (
              <div className="flex h-full min-h-[420px] flex-col items-center justify-center border border-line bg-cream/50 px-6 py-14 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold-deep">
                  <Check size={22} strokeWidth={1.3} />
                </span>
                <h2 className="mt-6 font-serif text-[2.2rem] leading-tight text-ink">
                  Thank you, {form.name.split(' ')[0]}.
                </h2>
                <p className="mt-3 max-w-sm text-[0.84rem] leading-6 text-muted">
                  Your message about “{form.subject.toLowerCase()}” has been recorded.
                  In a live boutique, our team would reply to {form.email} within one
                  business day.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                  <Button type="button" variant="outline" onClick={resetForm}>
                    Send another message
                  </Button>
                  <Link to="/collections" className="link-underline self-center">
                    Browse the collection
                    <ArrowRight size={13} strokeWidth={1.4} />
                  </Link>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-line bg-cream/50 p-6 sm:p-8"
              >
                <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
                  <h2 className="font-serif text-[1.75rem] leading-none text-ink">
                    Send a message
                  </h2>
                  <span className="text-[0.52rem] uppercase tracking-[0.14em] text-muted">
                    Name, email &amp; message*
                  </span>
                </div>

                <div className="mt-5 grid gap-x-6 gap-y-5 sm:grid-cols-2">
                  <ContactField
                    id="contact-name"
                    label="Your name"
                    error={errors.name}
                  >
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(event) => update('name', event.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      className="field-line"
                      placeholder="Full name"
                    />
                  </ContactField>

                  <ContactField
                    id="contact-email"
                    label="Email address"
                    error={errors.email}
                  >
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(event) => update('email', event.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      className="field-line"
                      placeholder="you@example.com"
                    />
                  </ContactField>

                  <ContactField
                    id="contact-phone"
                    label="Phone (optional)"
                    error={errors.phone}
                  >
                    <input
                      id="contact-phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(event) => update('phone', event.target.value)}
                      className="field-line"
                      placeholder="+84 90 000 0000"
                    />
                  </ContactField>

                  <ContactField
                    id="contact-subject"
                    label="Subject"
                    error={errors.subject}
                  >
                    <select
                      id="contact-subject"
                      value={form.subject}
                      onChange={(event) => update('subject', event.target.value)}
                      className="field-line"
                    >
                      {subjects.map((subject) => (
                        <option key={subject} value={subject}>
                          {subject}
                        </option>
                      ))}
                    </select>
                  </ContactField>
                </div>

                <div className="mt-5">
                  <ContactField
                    id="contact-message"
                    label="Your message"
                    error={errors.message}
                  >
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(event) => update('message', event.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      className="field-line resize-none"
                      placeholder="Tell us what you are looking for, or which reference you would like to see."
                    />
                  </ContactField>
                  <p className="mt-1.5 text-right text-[0.58rem] text-muted/60">
                    {form.message.length} characters
                  </p>
                </div>

                <div className="mt-5 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-[240px] text-[0.6rem] leading-5 text-muted">
                    By sending this message you agree to our{' '}
                    <Link
                      to="/care/privacy"
                      className="text-ink underline underline-offset-2 hover:text-gold-deep"
                    >
                      privacy policy
                    </Link>
                    .
                  </p>
                  <Button type="submit">
                    Send message
                    <Send size={14} strokeWidth={1.4} />
                  </Button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      <section className="container-x mt-16 sm:mt-20">
        <div className="border-t border-line pt-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Our boutiques</p>
              <h2 className="mt-4 font-serif text-[clamp(2.2rem,4.5vw,3.5rem)] leading-none text-ink">
                Two rooms, two cities.
              </h2>
            </div>
            <p className="max-w-sm text-[0.8rem] leading-6 text-muted">
              Tea is always on. Appointments are recommended for viewings of more than
              two references.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {site.boutiques.map((boutique) => (
              <div key={boutique.city} className="border border-line bg-cream/40 p-6 sm:p-7">
                <p className="text-[0.52rem] font-medium uppercase tracking-[0.2em] text-gold-deep">
                  {boutique.city}
                </p>
                <h3 className="mt-3 font-serif text-[1.9rem] leading-none text-ink">
                  {boutique.name}
                </h3>
                <p className="mt-4 flex items-start gap-2.5 text-[0.8rem] leading-6 text-muted">
                  <MapPin size={14} strokeWidth={1.3} className="mt-1 shrink-0 text-gold-deep" />
                  {boutique.address}, {boutique.city}
                </p>
                <p className="mt-2 flex items-start gap-2.5 text-[0.8rem] leading-6 text-muted">
                  <Clock size={14} strokeWidth={1.3} className="mt-1 shrink-0 text-gold-deep" />
                  {boutique.hours}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-line pt-4">
                  <a
                    href={boutique.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[0.58rem] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:text-gold-deep"
                  >
                    Get directions
                    <ArrowRight size={12} strokeWidth={1.4} />
                  </a>
                  <a
                    href={`tel:${site.phoneHref}`}
                    className="text-[0.72rem] text-muted transition-colors hover:text-ink"
                  >
                    {site.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x mt-16 sm:mt-20">
        <div className="grid gap-10 border-t border-line pt-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="eyebrow">Before you write</p>
            <h2 className="mt-4 font-serif text-[2.2rem] leading-none text-ink sm:text-[2.6rem]">
              A few answers.
            </h2>
            <p className="mt-3 max-w-xs text-[0.8rem] leading-6 text-muted">
              The questions we are asked most often, answered plainly.
            </p>
          </div>
          <div className="lg:col-span-8">
            {faqs.map((faq, index) => (
              <Accordion
                key={faq.title}
                title={faq.title}
                defaultOpen={index === 0}
                className={index === faqs.length - 1 ? 'border-b border-line' : undefined}
              >
                {faq.body}
              </Accordion>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

function ContactField({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-[0.66rem] text-danger" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
