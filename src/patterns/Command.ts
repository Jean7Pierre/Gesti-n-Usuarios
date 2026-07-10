import type { Command } from '../commands/types.d'

export class CommandManager {
  private commandHistory: string[] = []

  executeCommand(command: Command): void {
    // 1. Ejecuta la acción
    command.execute()

    // 2. Registra la acción en el historial
    const description = command.getDescription()
    this.commandHistory.push(`[${new Date().toISOString()}] - ${description}`)

    // Opcional: Imprime el historial en la consola para verlo en tiempo real
    console.log('--- Historial de Acciones ---')
    this.commandHistory.forEach((log) => console.log(log))
    console.log('---------------------------')
  }

  getHistory(): string[] {
    return this.commandHistory
  }
}
