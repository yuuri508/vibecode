import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Eye, EyeOff, X } from 'lucide-react'
import { createPortal } from 'react-dom'
import { Link, useNavigate } from 'react-router-dom'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { isValidEmail } from '../../lib/utils'
import { useAccountStore } from '../../store/account'
import { useToastStore } from '../../store/toast'
import { useUIStore } from '../../store/ui'
import { Button } from '../ui/Button'
import { Logo } from '../ui/Logo'

type Mode = 'signin' | 'create'

interface FormErrors {
  name?: string
  email?: string
  password?: string
}

export function AuthModal() {
  const authOpen = useUIStore((state) => state.authOpen)
  const closeAuth = useUIStore((state) => state.closeAuth)
  const user = useAccountStore((state) => state.user)
  const signIn = useAccountStore((state) => state.signIn)
  const signOut = useAccountStore((state) => state.signOut)
  const addToast = useToastStore((state) => state.addToast)
  const navigate = useNavigate()

  const [mode, setMode] = useState<Mode>('signin')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const firstFieldRef = useRef<HTMLInputElement>(null)

  useLockBodyScroll(authOpen)

  useEffect(() => {
    if (!authOpen) return
    setMode('signin')
    setName('')
    setEmail('')
    setPassword('')
    setShowPassword(false)
    setErrors({})
    const timer = window.setTimeout(() => firstFieldRef.current?.focus(), 140)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeAuth()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [authOpen, closeAuth])

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const nextErrors: FormErrors = {}

    if (mode === 'create' && name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.'
    }
    if (!isValidEmail(email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (password.length < 6) {
      nextErrors.password = 'Use at least 6 characters.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const fallbackName = email
      .split('@')[0]
      .replace(/[._-]+/g, ' ')
      .replace(/\b\w/g, (letter) => letter.toUpperCase())

    signIn({
      name: mode === 'create' ? name.trim() : fallbackName,
      email: email.trim(),
    })
    closeAuth()
    addToast({
      title: mode === 'create' ? 'Your cabinet is ready' : 'Welcome back',
      description: 'Your account is stored privately in this browser.',
      tone: 'success',
      action: { label: 'My account', onClick: () => navigate('/account') },
    })
  }

  return createPortal(
    <AnimatePresence>
      {authOpen && (
        <div className="fixed inset-0 z-[1090] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 bg-night/55 backdrop-blur-[3px]"
            onClick={closeAuth}
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[92svh] w-full max-w-[470px] overflow-y-auto bg-canvas p-6 shadow-2xl sm:p-9"
            role="dialog"
            aria-modal="true"
            aria-label={user ? 'Your account' : 'Sign in or create an account'}
          >
            <div className="flex items-start justify-between">
              <Logo />
              <button
                type="button"
                onClick={closeAuth}
                aria-label="Close account panel"
                className="-mr-1 -mt-1 flex h-9 w-9 items-center justify-center text-muted transition-colors hover:text-ink"
              >
                <X size={17} strokeWidth={1.4} />
              </button>
            </div>

            {user ? (
              <div className="pt-10">
                <p className="eyebrow">Your cabinet</p>
                <h2 className="mt-4 font-serif text-[2.3rem] leading-tight text-ink">
                  Welcome, {user.name.split(' ')[0]}.
                </h2>
                <p className="mt-3 text-[0.85rem] leading-6 text-muted">
                  You are signed in as {user.email}. Your wishlist and order history
                  are stored in this browser.
                </p>
                <div className="mt-8 grid gap-2">
                  <Button
                    type="button"
                    className="w-full"
                    onClick={() => {
                      closeAuth()
                      navigate('/account')
                    }}
                  >
                    View my account
                    <ArrowRight size={14} strokeWidth={1.4} />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      signOut()
                      closeAuth()
                      addToast({ title: 'You have been signed out' })
                    }}
                  >
                    Sign out
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div className="pt-8">
                  <p className="eyebrow">Client access</p>
                  <h2 className="mt-4 font-serif text-[2.35rem] leading-[1.05] text-ink">
                    A private cabinet.
                  </h2>
                  <p className="mt-3 text-[0.82rem] leading-6 text-muted">
                    Save pieces, follow orders and keep your details close at hand.
                  </p>
                </div>

                <div className="mt-7 grid grid-cols-2 border-b border-line">
                  {(['signin', 'create'] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => {
                        setMode(tab)
                        setErrors({})
                      }}
                      className={`relative pb-3 text-[0.62rem] font-medium uppercase tracking-[0.16em] transition-colors ${
                        mode === tab ? 'text-ink' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {tab === 'signin' ? 'Sign in' : 'Create account'}
                      {mode === tab && (
                        <span className="absolute inset-x-0 -bottom-px h-[1.5px] bg-gold" />
                      )}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleSubmit} className="mt-6" noValidate>
                  {mode === 'create' && (
                    <div className="mb-4">
                      <label htmlFor="auth-name" className="field-label">
                        Full name
                      </label>
                      <input
                        ref={firstFieldRef}
                        id="auth-name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        autoComplete="name"
                        className="field-line"
                        aria-invalid={Boolean(errors.name)}
                        placeholder="Your name"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-[0.66rem] text-danger">{errors.name}</p>
                      )}
                    </div>
                  )}

                  <div className="mb-4">
                    <label htmlFor="auth-email" className="field-label">
                      Email address
                    </label>
                    <input
                      ref={mode === 'signin' ? firstFieldRef : undefined}
                      id="auth-email"
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      autoComplete="email"
                      className="field-line"
                      aria-invalid={Boolean(errors.email)}
                      placeholder="you@example.com"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-[0.66rem] text-danger">{errors.email}</p>
                    )}
                  </div>

                  <div className="mb-2">
                    <label htmlFor="auth-password" className="field-label">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="auth-password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        autoComplete={mode === 'create' ? 'new-password' : 'current-password'}
                        className="field-line pr-10"
                        aria-invalid={Boolean(errors.password)}
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((current) => !current)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute bottom-3 right-0 flex h-7 w-7 items-center justify-center text-muted transition-colors hover:text-ink"
                      >
                        {showPassword ? (
                          <EyeOff size={15} strokeWidth={1.4} />
                        ) : (
                          <Eye size={15} strokeWidth={1.4} />
                        )}
                      </button>
                    </div>
                    {errors.password && (
                      <p className="mt-1.5 text-[0.66rem] text-danger">{errors.password}</p>
                    )}
                  </div>

                  <p className="mt-3 text-[0.62rem] leading-5 text-muted">
                    Demo access: credentials are validated in the browser and never sent
                    to a server. Your password is not stored.
                  </p>

                  <Button type="submit" className="mt-6 w-full">
                    {mode === 'create' ? 'Create my account' : 'Sign in'}
                    <ArrowRight size={14} strokeWidth={1.4} />
                  </Button>
                </form>

                <p className="mt-5 text-center text-[0.65rem] leading-5 text-muted">
                  {mode === 'create' ? (
                    <>
                      By creating an account you agree to our{' '}
                      <Link
                        to="/care/privacy"
                        onClick={closeAuth}
                        className="text-ink underline underline-offset-2 hover:text-gold-deep"
                      >
                        privacy policy
                      </Link>
                      .
                    </>
                  ) : (
                    'New to Chronos? Create an account above to save your selection.'
                  )}
                </p>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
