import { SortBy } from '../constants/constants'
import type { SortByTS } from '../types.d'
import type { Command } from './types.d'

export class SortByLastNameCommand implements Command {
  private setSortBy: React.Dispatch<React.SetStateAction<SortByTS>>
  private previousSort: SortByTS = SortBy.NONE

  constructor(setSortBy: React.Dispatch<React.SetStateAction<SortByTS>>, currentSort: SortByTS) {
    this.setSortBy = setSortBy
    this.previousSort = currentSort
  }

  execute(): void {
    const nextSort = this.previousSort === SortBy.LASTNAME ? SortBy.NONE : SortBy.LASTNAME
    this.setSortBy(nextSort)
  }

  getDescription(): string {
    // Nos basamos en 'previousSort' que ya fue capturado en el execute().
    // Esto garantiza que el texto sea 100% preciso sin importar el asincronismo de React.
    return this.previousSort === SortBy.LASTNAME
      ? 'Desactivado el ordenamiento por apellido.'
      : 'Activado el ordenamiento por apellido.'
  }

  undo(): void {
    this.setSortBy(this.previousSort)
  }
}
