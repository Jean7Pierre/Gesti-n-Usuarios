import { useEffect, useState } from 'react'

type params = {
  search: string
  ms: number
}

export default function useDebounce({ search, ms }: params) {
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
