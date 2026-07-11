import { useContext } from 'react'
import { ContextSearch } from '../context/search'

export const useSearch = () => {
  const context = useContext(ContextSearch)
  if (context === undefined) {
    throw new Error('El contexto de search ha sufrido daños.')
  }
  return context
}
