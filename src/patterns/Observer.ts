import type { NotificationObserver, ObserverSubject, TaskEventPayload } from './types.d'

export class EventEmitter implements ObserverSubject {
  // Usamos Set para evitar suscripciones duplicadas
  private observers: Set<NotificationObserver> = new Set()

  public attach(observer: NotificationObserver): void {
    this.observers.add(observer)
  }

  public detach(observer: NotificationObserver): void {
    this.observers.delete(observer)
  }

  // Recorre todos los observadores y llama a su método update
  public notify(payload: TaskEventPayload): void {
    for (const observer of this.observers) {
      observer.update(payload)
    }
  }
}
