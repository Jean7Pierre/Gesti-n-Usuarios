import type { Command } from './types.d'
import { SortBy } from '../constants/constants'
import type { SortByTS } from '../types.d'

export class SortByFirstNameCommand implements Command {
  private setSortBy: React.Dispatch<React.SetStateAction<SortByTS>>
  private previousSort: SortByTS

  constructor(setSortBy: React.Dispatch<React.SetStateAction<SortByTS>>, currentSort: SortByTS) {
    this.setSortBy = setSortBy
    this.previousSort = currentSort
  }

  execute(): void {
    const newSort = this.previousSort === SortBy.FIRSTNAME ? SortBy.NONE : SortBy.FIRSTNAME
    this.setSortBy(newSort)
  }

  getDescription(): string {
    return `${this.previousSort === SortBy.FIRSTNAME ? 'Desactivado' : 'Activado'} el ordenamiento por nombre.`
  }
  undo(): void {
    this.setSortBy(this.previousSort)
  }
}
