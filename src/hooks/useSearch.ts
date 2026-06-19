import { useState, useEffect, useRef } from 'react'
import type { Item } from '../types'
import { searchItems } from '../services/mockApi'

export interface UseSearchReturn {
  query: string
  setQuery: (q: string) => void
  results: Item[]
  isLoading: boolean
  error: string | null
}

export function useSearch(): UseSearchReturn {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Item[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const latestRequestId = useRef(0)

  useEffect(() => {
    const requestId = ++latestRequestId.current

    const timerId = setTimeout(() => {
      setIsLoading(true)
      setError(null)

      searchItems(query)
        .then((data) => {
          if (requestId !== latestRequestId.current) return
          setResults(data)
          setIsLoading(false)
        })
        .catch((err) => {
          if (requestId !== latestRequestId.current) return
          setError(err instanceof Error ? err.message : 'Something went wrong')
          setIsLoading(false)
        })
    }, 300)

    return () => {
      clearTimeout(timerId)
    }
  }, [query])

  return { query, setQuery, results, isLoading, error }
}