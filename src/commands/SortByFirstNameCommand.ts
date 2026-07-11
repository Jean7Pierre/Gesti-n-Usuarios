import type { Command } from './types'

type params = 'none' | 'firstname'

export class SortByFirstNameCommand implements Command {
  private receiver: (value: params) => void
  private value: params

  constructor(receiver: (value: params) => void, value: params) {
    this.receiver = receiver
    this.value = value
  }

  execute(): void {
    this.receiver(this.value)
  }

  getDescription(): string {
    return `El usuario ha ${this.value === 'firstname' ? 'activado' : 'desactivado'} el ordenamiento por nombre.`
  }
}
