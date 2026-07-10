import type { Command } from './types.d'

// es el objeto que representa la acción
//el objetivo del patron Command, es encapsular una solicitud o accion dentro de un objeto. Este es ese objeto.
export class SortByCountryCommand implements Command {
  private receiver: (value: boolean) => void
  private previousValue: boolean

  constructor(receiver: (value: boolean) => void, previousValue: boolean) {
    this.receiver = receiver
    this.previousValue = previousValue
  }

  execute(): void {
    // Llama al receptor con la lógica encapsulada
    this.receiver(!this.previousValue)
  }

  getDescription(): string {
    return `El usuario ha ${!this.previousValue ? 'activado' : 'desactivado'} el ordenamiento por país.`
  }
}
