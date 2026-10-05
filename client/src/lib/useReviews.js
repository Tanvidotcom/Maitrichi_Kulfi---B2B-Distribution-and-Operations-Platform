import { useEffect, useState } from 'react'
import { api } from './api'

export function useReviews() {
  const [reviews, setReviews] = useState([])
  useEffect(() => {
    api('/reviews').then(setReviews).catch(() => {})
  }, [])
  return { reviews }
}