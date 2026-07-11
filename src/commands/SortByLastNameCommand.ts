import type { Command } from './types.d'

type param = 'none' | 'lastname'

export class SortByLastNameCommand implements Command {
  private receiver: (value: param) => void
  private value: param

  constructor(receiver: (value: param) => void, value: param) {
    this.receiver = receiver
    this.value = value
  }

  execute(): void {
    this.receiver(this.value)
  }

  getDescription(): string {
    return `El usuari ha ${this.value === 'lastname' ? 'activado' : 'desactivado'} el ordenamiento por apellido.`
  }
}
