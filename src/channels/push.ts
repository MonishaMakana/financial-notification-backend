import { NotificationEvent, DeliveryResult } from '../types';

export async function sendPush(event: NotificationEvent): Promise<DeliveryResult> {
  return {
    eventId: event.eventId,
    channel: 'push',
    success: true,
    timestamp: Date.now()
  };
}
