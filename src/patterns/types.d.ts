import type { LogEntry } from '../components/features/types.d'

export interface CommandManager {
  executeCommand: (command: Command) => void
  getHistory: () => LogEntry[]
  undoLastCommand: () => void
}

// Tipos para los eventos que soporta nuestro sistema
export type TaskEventType = 'start' | 'error'

export interface TaskEventPayload {
  type: TaskEventType
  message: string
  error?: Error
}

// 1. Interfaz que deben implementar TODOS los Observadores
export interface NotificationObserver {
  update(payload: TaskEventPayload): void
}

// 2. Interfaz que debe implementar el Sujeto
export interface ObserverSubject {
  attach(observer: NotificationObserver): void
  detach(observer: NotificationObserver): void
  notify(payload: TaskEventPayload): void
}
