import type { Command } from '../commands/types.d'
import type { LogEntry } from '../components/features/types.d'

export class CommandManager {
  private commandHistory: LogEntry[] = []
  private commandHistoryObject: Command[] = []

  executeCommand(command: Command): void {
    // 1. Ejecuta la acción
    command.execute()

    // 2. Registra la acción en el historial
    const description = command.getDescription()
    const date = new Date().toLocaleString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
    const entry = {
      date,
      description
    }
    this.commandHistory.push(entry)
    this.commandHistoryObject.push(command)

    // Opcional: Imprime el historial en la consola para verlo en tiempo real
    console.log('--- Historial de Commands ---')
    this.commandHistoryObject.forEach((log) => console.log(log))
  }

  executeCommandStaleState(command: Command): void {
    command.undo()

    this.commandHistoryObject.pop()
  }

  getHistory(): LogEntry[] {
    return this.commandHistory
  }

  getHistoryCommands(): Command[] {
    return this.commandHistoryObject
  }
}
