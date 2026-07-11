import type { NotificationObserver, TaskEventPayload } from '../patterns/types.d'

// Definimos la estructura interna de una notificación para la UI
export interface Toast {
  id: string
  message: string
}

export class UINotification implements NotificationObserver {
  // Guardamos las notificaciones activas en memoria
  private toasts: Toast[] = []
  // Almacenamos las funciones de limpieza/suscripción de React
  private listeners: Set<() => void> = new Set()

  update(payload: TaskEventPayload): void {
    // 1. Creamos una nueva notificación única
    const newToast: Toast = {
      id: crypto.randomUUID(),
      message: payload.message
    }

    // 2. Actualizamos el estado de manera inmutable
    this.toasts = [newToast, ...this.toasts]

    // 3. Notificamos a React que el estado cambió
    this.notifyListeners()

    // Opcional: Auto-eliminar la notificación después de 4 segundos
    setTimeout(() => {
      this.removeToast(newToast.id)
    }, 2000)
  }

  // Métodos necesarios para que React se sincronice
  public subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  public getSnapshot = (): Toast[] => {
    return this.toasts
  }

  private notifyListeners(): void {
    this.listeners.forEach((listener) => listener())
  }

  private removeToast(id: string): void {
    this.toasts = this.toasts.filter((t) => t.id !== id)
    this.notifyListeners()
  }
}

// Exportamos una única instancia global de tu observador
export const uiNotificationStore = new UINotification()
