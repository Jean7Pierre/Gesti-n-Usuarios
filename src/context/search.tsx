import { createContext, useState } from 'react'

interface ContextValue {
  search: string
  setSearch: (param: string) => void
}
//1. Crear el contexto
export const ContextSearch = createContext<ContextValue>({ search: '', setSearch: () => undefined })

//2. Proveer a la APP con el contexto
export function ContextSearchProvider({ children }: { children: React.JSX.Element }) {
  const [search, setSearch] = useState<string>('')
  return <ContextSearch.Provider value={{ search, setSearch }}>{children}</ContextSearch.Provider>
}
