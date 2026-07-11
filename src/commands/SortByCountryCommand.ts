import type { SortByTS } from '../types.d'
import { SortBy } from '../constants/constants'
import type { Command } from './types.d'

// es el objeto que representa la acción
//el objetivo del patron Command, es encapsular una solicitud o accion dentro de un objeto. Este es ese objeto.
export class SortByCountryCommand implements Command {
  private setSortBy: React.Dispatch<React.SetStateAction<SortByTS>>
  private previousSort: SortByTS = SortBy.NONE

  constructor(setSortBy: React.Dispatch<React.SetStateAction<SortByTS>>) {
    this.setSortBy = setSortBy
  }

  execute(): void {
    this.setSortBy((prevState) => {
      this.previousSort = prevState

      return prevState === SortBy.COUNTRY ? SortBy.NONE : SortBy.COUNTRY
    })
  }

  getDescription(): string {
    return `El usuario ha ${this.previousSort === 'country' ? 'activado' : 'desactivado'} el ordenamiento por país.`
  }

  undo(): void {
    this.setSortBy(this.previousSort)
  }
}
