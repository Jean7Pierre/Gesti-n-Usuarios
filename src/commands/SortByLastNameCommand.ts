import { SortBy } from '../constants/constants'
import type { SortByTS } from '../types.d'
import type { Command } from './types.d'

export class SortByLastNameCommand implements Command {
  private setSortBy: React.Dispatch<React.SetStateAction<SortByTS>>
  private previousSort: SortByTS = SortBy.NONE

  constructor(setSortBy: React.Dispatch<React.SetStateAction<SortByTS>>) {
    this.setSortBy = setSortBy
  }

  execute(): void {
    this.setSortBy((prevState) => {
      this.previousSort = prevState

      return prevState === SortBy.LASTNAME ? SortBy.NONE : SortBy.LASTNAME
    })
  }

  getDescription(): string {
    return `El usuari ha ${this.previousSort === 'lastname' ? 'activado' : 'desactivado'} el ordenamiento por apellido.`
  }

  undo(): void {
    this.setSortBy(this.previousSort)
  }
}
