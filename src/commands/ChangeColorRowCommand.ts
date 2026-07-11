import type { Command } from './types.d'

export class ChangeColorRowCommand implements Command {
  private setState: (arg: boolean) => void
  private rowColorBoolean: boolean
  constructor(setState: (arg: boolean) => void, rowColorBoolean: boolean) {
    this.setState = setState
    this.rowColorBoolean = rowColorBoolean
  }

  execute(): void {
    this.setState(!this.rowColorBoolean)
  }

  getDescription(): string {
    return 'El usuario ha implementado un cambio de color en las filas.'
  }

  undo(): void {
    this.setState(this.rowColorBoolean)
  }
}
