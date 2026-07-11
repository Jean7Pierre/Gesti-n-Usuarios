import { createContext, useState } from 'react'
import { SortBy } from '../constants/constants'
import type { SortByTS } from '../types.d'

interface SortContext {
  sortBy: SortByTS
  setSortBy: React.Dispatch<React.SetStateAction<SortByTS>>
}

// 1. Crear el contexto
export const SortContext = createContext<SortContext>({ sortBy: 'none', setSortBy: () => undefined })

// 2. Proveer a la APP con el contexto
export function SortContextProvider({ children }: { children: React.JSX.Element }) {
  const [sortBy, setSortBy] = useState<SortByTS>(SortBy.NONE)
  return <SortContext.Provider value={{ sortBy, setSortBy }}>{children}</SortContext.Provider>
}
