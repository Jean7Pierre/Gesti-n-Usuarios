import type { UserIdentity } from '../types.d'
import type { Command } from './types.d'

export class DeleteUserCommand implements Command {
  private receiver: (identity: UserIdentity) => void
  private restoreReceiver: (identity: UserIdentity) => void
  private user: UserIdentity

  constructor(
    receiver: (identity: UserIdentity) => void,
    user: UserIdentity,
    restoreReceiver: (identity: UserIdentity) => void
  ) {
    this.receiver = receiver
    this.user = user
    this.restoreReceiver = restoreReceiver
  }

  execute(): void {
    this.receiver(this.user)
  }

  getDescription(): string {
    return `El usuario ha eliminado al usuario con UUID: ${this.user.uuid}.`
  }

  undo(): void {
    this.restoreReceiver(this.user)
  }
}
