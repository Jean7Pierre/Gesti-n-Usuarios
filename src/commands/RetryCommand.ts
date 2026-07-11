import type { Command } from './types.d'

export class RetryCommand implements Command {
  private receiver: (param: string) => void
  private url: string

  constructor(receiver: (param: string) => void, url: string) {
    this.url = url
    this.receiver = receiver
  }

  execute(): void {
    this.receiver(this.url)
  }
  getDescription(): string {
    return 'Surgió un error y el usuario usó la funcion Retry del ErrorBoundary.'
  }
  undo(): void {}
}
