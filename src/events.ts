import { NotificationEvent } from './types';

export class EventBus {
  private handlers: Array<(event: NotificationEvent) => Promise<void>> = [];

  subscribe(handler: (event: NotificationEvent) => Promise<void>) {
    this.handlers.push(handler);
  }

  async publish(event: NotificationEvent) {
    for (const handler of this.handlers) {
      await handler(event);
    }
  }
}

export const eventBus = new EventBus();
