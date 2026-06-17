import { NotificationEvent, DeliveryResult } from '../types';

export async function sendEmail(event: NotificationEvent): Promise<DeliveryResult> {
  return {
    eventId: event.eventId,
    channel: 'email',
    success: true,
    timestamp: Date.now()
  };
}
