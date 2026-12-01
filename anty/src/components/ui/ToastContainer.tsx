import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useStore } from '../../store/useStore';

export function ToastContainer() {
  const toasts = useStore((s) => s.toasts);
  const removeToast = useStore((s) => s.removeToast);

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => {
          const Icon =
            toast.type === 'warning'
              ? AlertCircle
              : toast.type === 'info'
                ? Info
                : CheckCircle2;

          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="pointer-events-auto flex items-start gap-3 bg-[#171717] text-[#F7F6F2] px-4 py-3.5 border border-[#A68A5B]/40 shadow-xl"
            >
              <Icon
                className={`w-4 h-4 mt-0.5 shrink-0 ${
                  toast.type === 'warning'
                    ? 'text-amber-400'
                    : toast.type === 'info'
                      ? 'text-[#E5E2DC]'
                      : 'text-[#A68A5B]'
                }`}
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium tracking-wide uppercase text-[#F7F6F2]">
                  {toast.title}
                </p>
                {toast.description && (
                  <p className="text-xs text-[#E5E2DC]/80 mt-0.5 leading-relaxed">
                    {toast.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => removeToast(toast.id)}
                aria-label="Đóng thông báo"
                className="text-[#E5E2DC]/60 hover:text-white transition-colors p-0.5 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
