import { NotificationEvent, DeliveryResult } from '../types';

export async function sendInApp(event: NotificationEvent): Promise<DeliveryResult> {
  return {
    eventId: event.eventId,
    channel: 'inApp',
    success: true,
    timestamp: Date.now()
  };
}
