import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { useToastStore } from '../../store/toast'
import type { ToastData } from '../../types'

function ToastCard({ toast }: { toast: ToastData }) {
  const dismiss = useToastStore((state) => state.dismiss)

  useEffect(() => {
    const timer = window.setTimeout(() => dismiss(toast.id), 4800)
    return () => window.clearTimeout(timer)
  }, [dismiss, toast.id])

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 24, transition: { duration: 0.22 } }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      role="status"
      className="relative flex w-full items-start gap-3.5 border border-white/10 bg-night px-4 py-4 text-cream shadow-[0_24px_50px_-20px_rgba(0,0,0,0.55)] sm:px-5"
    >
      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold">
        {toast.tone === 'success' ? (
          <Check size={12} strokeWidth={1.6} aria-hidden="true" />
        ) : (
          <span className="h-1 w-1 rounded-full bg-current" aria-hidden="true" />
        )}
      </span>
      <div className="min-w-0 flex-1 pr-5">
        <p className="font-serif text-[1.02rem] leading-snug text-cream">{toast.title}</p>
        {toast.description && (
          <p className="mt-1 text-[0.72rem] leading-5 text-cream/50">{toast.description}</p>
        )}
        {toast.action && (
          <button
            type="button"
            onClick={() => {
              toast.action?.onClick()
              dismiss(toast.id)
            }}
            className="mt-2.5 border-b border-gold/50 pb-0.5 text-[0.6rem] font-medium uppercase tracking-[0.16em] text-gold transition-colors hover:border-gold hover:text-gold-soft"
          >
            {toast.action.label}
          </button>
        )}
      </div>
      <button
        type="button"
        onClick={() => dismiss(toast.id)}
        aria-label="Dismiss notification"
        className="absolute right-3 top-3 text-cream/35 transition-colors hover:text-cream"
      >
        <X size={13} strokeWidth={1.5} />
      </button>
    </motion.div>
  )
}

export function Toaster() {
  const toasts = useToastStore((state) => state.toasts)

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed bottom-4 left-1/2 z-[1200] flex w-[calc(100%-2rem)] max-w-[400px] -translate-x-1/2 flex-col gap-2.5 sm:bottom-8 sm:left-8 sm:w-[390px] sm:translate-x-0"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <div key={toast.id} className="pointer-events-auto">
            <ToastCard toast={toast} />
          </div>
        ))}
      </AnimatePresence>
    </div>
  )
}
