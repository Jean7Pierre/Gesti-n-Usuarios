import type { SortByTS } from '../types.d'
import { SortBy } from '../constants/constants'
import type { Command } from './types.d'

// es el objeto que representa la acción
//el objetivo del patron Command, es encapsular una solicitud o accion dentro de un objeto. Este es ese objeto.
export class SortByCountryCommand implements Command {
  private setSortBy: React.Dispatch<React.SetStateAction<SortByTS>>
  private previousSort: SortByTS

  constructor(setSortBy: React.Dispatch<React.SetStateAction<SortByTS>>, currentSort: SortByTS) {
    this.setSortBy = setSortBy
    this.previousSort = currentSort
  }

  execute(): void {
    const newSort = this.previousSort === SortBy.COUNTRY ? SortBy.NONE : SortBy.COUNTRY
    this.setSortBy(newSort)
  }

  getDescription(): string {
    return `${this.previousSort === SortBy.COUNTRY ? 'Desactivado' : 'Activado'} el ordenamiento por país.`
  }

  undo(): void {
    this.setSortBy(this.previousSort)
  }
}
