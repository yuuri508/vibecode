import { useEffect } from 'react'

const BRAND = 'CHRONOS WATCHES'

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} — ${BRAND}` : BRAND
  }, [title])
}
