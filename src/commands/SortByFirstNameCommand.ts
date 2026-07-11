import type { Command } from './types.d'
import { SortBy } from '../constants/constants'
import type { SortByTS } from '../types.d'

export class SortByFirstNameCommand implements Command {
  private setSortBy: React.Dispatch<React.SetStateAction<SortByTS>>
  private previousSort: SortByTS = SortBy.NONE

  constructor(setSortBy: React.Dispatch<React.SetStateAction<SortByTS>>) {
    this.setSortBy = setSortBy
  }

  execute(): void {
    this.setSortBy((prevState) => {
      this.previousSort = prevState

      return prevState === SortBy.FIRSTNAME ? SortBy.NONE : SortBy.FIRSTNAME
    })
  }

  getDescription(): string {
    return `El usuario ha ${this.previousSort === 'firstname' ? 'activado' : 'desactivado'} el ordenamiento por nombre.`
  }
  undo(): void {
    this.setSortBy(this.previousSort)
  }
}
