import { useState, type FormEvent } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useToastStore } from '../../store/toast'
import { isValidEmail } from '../../lib/utils'
import { Reveal } from '../ui/Reveal'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const addToast = useToastStore((state) => state.addToast)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const trimmed = email.trim().toLowerCase()

    if (!isValidEmail(trimmed)) {
      setError('Please enter a valid email address.')
      return
    }

    try {
      const stored = window.localStorage.getItem('chronos-newsletter')
      const list: string[] = stored ? JSON.parse(stored) : []
      if (list.includes(trimmed)) {
        setSubscribed(true)
        setError('')
        addToast({
          title: 'You are already on the list',
          description: 'The next Chronos letter will find you.',
        })
        return
      }
      window.localStorage.setItem(
        'chronos-newsletter',
        JSON.stringify([...list, trimmed]),
      )
    } catch {
      // A failed local write should not prevent the confirmation state.
    }

    setError('')
    setSubscribed(true)
    addToast({
      title: 'Welcome to the Chronos letter',
      description: 'Four considered letters a year. Nothing more.',
      tone: 'success',
    })
  }

  return (
    <section id="newsletter" className="border-t border-line bg-canvas">
      <div className="container-x py-16 sm:py-20 lg:py-24">
        <Reveal className="grid gap-10 border border-line bg-cream/55 p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-16 lg:p-14">
          <div className="lg:col-span-5">
            <p className="eyebrow">The Chronos letter</p>
            <h2 className="mt-5 font-serif text-[clamp(2.4rem,4.2vw,3.8rem)] leading-[0.98] tracking-[-0.02em] text-ink">
              A letter for the
              <br />
              <em className="font-light text-gold-deep">unhurried.</em>
            </h2>
            <p className="mt-5 max-w-sm text-[0.86rem] leading-7 text-muted">
              New references, atelier notes and the occasional story from the bench.
              Four letters a year, written slowly.
            </p>
          </div>

          <div className="lg:col-span-7">
            {subscribed ? (
              <div className="flex flex-col items-start gap-4 border-t border-gold/40 pt-7 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold-deep">
                    <Check size={15} strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="font-serif text-[1.5rem] leading-tight text-ink">
                      You’re on the list.
                    </p>
                    <p className="mt-1 text-[0.78rem] leading-6 text-muted">
                      A quiet confirmation is on its way to {email}.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubscribed(false)
                    setEmail('')
                  }}
                  className="text-[0.6rem] font-medium uppercase tracking-[0.16em] text-muted underline underline-offset-4 transition-colors hover:text-ink"
                >
                  Use another email
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <label htmlFor="newsletter-email" className="field-label">
                  Email address
                </label>
                <div className="flex items-center gap-3 border-b border-ink/25 pb-2 transition-colors focus-within:border-gold">
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value)
                      if (error) setError('')
                    }}
                    placeholder="you@example.com"
                    autoComplete="email"
                    aria-invalid={Boolean(error)}
                    className="w-full bg-transparent py-2 font-serif text-[1.25rem] text-ink outline-none placeholder:text-ink/25 sm:text-[1.5rem]"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to the Chronos letter"
                    className="flex h-11 w-11 shrink-0 items-center justify-center border border-ink bg-ink text-canvas transition-colors hover:border-gold-deep hover:bg-gold-deep"
                  >
                    <ArrowRight size={17} strokeWidth={1.4} />
                  </button>
                </div>
                {error && (
                  <p className="mt-2 text-[0.7rem] text-danger" role="alert">
                    {error}
                  </p>
                )}
                <p className="mt-4 text-[0.66rem] leading-5 text-muted">
                  No noise, no sharing. Read our{' '}
                  <Link
                    to="/care/privacy"
                    className="text-ink underline underline-offset-2 hover:text-gold-deep"
                  >
                    privacy policy
                  </Link>
                  .
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
