import { useEffect, useState } from 'react'
import type { Product } from '../types'
import { fetchProducts } from '../lib/productService'

export function useProducts(delay = 480) {
  const [data, setData] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let active = true

    fetchProducts(delay)
      .then((products) => {
        if (!active) return
        setData(products)
        setIsLoading(false)
      })
      .catch(() => {
        if (active) setIsLoading(false)
      })

    return () => {
      active = false
    }
  }, [delay])

  return { products: data, isLoading }
}
