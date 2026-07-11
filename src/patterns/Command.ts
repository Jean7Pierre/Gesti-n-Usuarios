import type { Command } from '../commands/types.d'
import type { LogEntry } from '../components/features/types.d'

export class CommandManager {
  private commandHistory: LogEntry[] = []
  private commandHistoryObject: Command[] = []
  private readonly MAX_HISTORY = 20

  executeCommand(command: Command): void {
    // 1. Ejecuta la acción
    command.execute()

    // 2. Registra la acción en el historial
    const description = command.getDescription()
    const date = new Date()
    const entry = {
      date,
      description
    }
    this.commandHistory.push(entry)
    this.commandHistoryObject.push(command)

    // Opcional: Imprime el historial en la consola para verlo en tiempo real
    console.log('--- Historial de Commands ---')
    this.commandHistoryObject.forEach((log) => console.log(log))

    // Límite para la bitácora visual
    if (this.commandHistory.length > this.MAX_HISTORY) {
      this.commandHistory.shift() // Elimina el elemento más antiguo
    }

    // Límite para los objetos en memoria
    if (this.commandHistoryObject.length > this.MAX_HISTORY) {
      this.commandHistoryObject.shift()
    }
  }

  undoLastCommand(): void {
    const lastConcreteCommand = this.commandHistoryObject.pop()

    if (lastConcreteCommand) {
      lastConcreteCommand.undo()

      this.commandHistory.push({
        date: new Date(),
        description: `Deshizo: ${lastConcreteCommand.getDescription()}`
      })
      // verificar el límite aquí, ya que agregamos un nuevo log
      if (this.commandHistory.length > this.MAX_HISTORY) {
        this.commandHistory.shift()
      }
    } else {
      console.log('No hay comandos para deshacer')
    }
  }

  getHistory(): LogEntry[] {
    return this.commandHistory
  }
}
