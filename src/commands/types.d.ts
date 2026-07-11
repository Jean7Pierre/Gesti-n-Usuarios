import type { LogEntry } from '../components/features/types'

/**
 * Interfaz Command (El Contrato).
 * Cualquier comando que queramos agregar, debe implementar esta interfaz. Garantiza que todos tengan un método execute().
 */
export interface Command {
  /**
   * Método que se ejecuta cuando el usuario llama al comando.
   */
  execute(): void
  /**
   * Método que se ejecuta para agregar una descripcion al registro
   */
  getDescription(): string

  /**
   * Metodo que se ejecuta cuando el usuario llama al comando a traves del teclado
   */
  undo(): void
}

export interface CommandManager {
  executeCommand: (command: Command) => void
  getHistory: () => LogEntry[]
  executeCommandStaleState: (command: Command) => void
  getHistoryCommands: () => Command[]
}
