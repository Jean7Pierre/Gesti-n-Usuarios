import type { UserIdentity } from '../types'
import type { Command } from './types.d'

export class DeleteUserCommand implements Command {
  private receiver: (identity: UserIdentity) => void
  private user: UserIdentity

  constructor(receiver: (identity: UserIdentity) => void, user: UserIdentity) {
    this.receiver = receiver
    this.user = user
  }

  execute(): void {
    this.receiver(this.user)
  }

  getDescription(): string {
    return `El usuario ha eliminado al usuario con UUID: ${this.user.uuid}.`
  }
}
