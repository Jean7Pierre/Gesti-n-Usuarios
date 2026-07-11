import { useEffect, useState } from 'react'
import { useSearch } from './useSearch'

type params = {
  ms: number
}

export default function useDebounce({ ms }: params) {
  const { search } = useSearch()
  const [debounce, setDebounce] = useState(search)

  useEffect(() => {
    const clearId = setTimeout(() => {
      setDebounce(search)
    }, ms)

    return () => {
      clearTimeout(clearId)
    }
  }, [search, ms])

  return debounce
}
