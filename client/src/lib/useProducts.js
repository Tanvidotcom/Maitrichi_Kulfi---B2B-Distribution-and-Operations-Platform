import { useEffect, useState } from 'react'
import { api } from './api'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    api('/products').then(setProducts).catch(() => {}).finally(() => setLoading(false))
  }, [])
  return { products, loading }
}
