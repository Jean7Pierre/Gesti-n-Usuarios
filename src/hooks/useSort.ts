import { useContext } from 'react'
import { SortContext } from '../context/sort'

export const useSort = () => {
  const context = useContext(SortContext)
  if (context === undefined) {
    throw new Error('SortContext ha sufrido un error catastrofico.')
  }
  return context
}
