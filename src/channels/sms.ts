import { NotificationEvent, DeliveryResult } from '../types';

export async function sendSms(event: NotificationEvent): Promise<DeliveryResult> {
  return {
    eventId: event.eventId,
    channel: 'sms',
    success: true,
    timestamp: Date.now()
  };
}
