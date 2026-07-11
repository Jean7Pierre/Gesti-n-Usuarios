import type { Command } from './types.d'

export class ChangeColorRowCommand implements Command {
  private setState: React.Dispatch<React.SetStateAction<boolean>>
  private previousState: boolean = false

  constructor(setState: React.Dispatch<React.SetStateAction<boolean>>) {
    this.setState = setState
  }

  execute(): void {
    this.setState((prevState) => {
      this.previousState = prevState
      return !prevState
    })
  }

  getDescription(): string {
    return 'El usuario ha implementado un cambio de color en las filas.'
  }

  undo(): void {
    this.setState(this.previousState)
  }
}
