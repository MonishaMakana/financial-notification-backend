import { NotificationEvent, DeliveryResult } from '../types';

export async function sendWhatsApp(event: NotificationEvent): Promise<DeliveryResult> {
  return {
    eventId: event.eventId,
    channel: 'whatsapp',
    success: true,
    timestamp: Date.now()
  };
}
