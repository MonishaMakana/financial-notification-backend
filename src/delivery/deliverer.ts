import { NotificationEvent, DeliveryResult, RetryRecord } from '../types';
import { sendEmail } from '../channels/email';
import { sendSms } from '../channels/sms';
import { sendPush } from '../channels/push';
import { sendWhatsApp } from '../channels/whatsapp';
import { sendInApp } from '../channels/inApp';
import { recordAnalytics, getAnalytics } from '../analyticsPipeline';

const deadLetterQueue: RetryRecord[] = [];
const retryQueue: RetryRecord[] = [];
const deliveryHistory: DeliveryResult[] = [];

const channelMap = {
  email: sendEmail,
  sms: sendSms,
  push: sendPush,
  whatsapp: sendWhatsApp,
  inApp: sendInApp
};

export async function deliverEvent(event: NotificationEvent, channels: Array<keyof typeof channelMap>) {
  for (const channel of channels) {
    try {
      const result: DeliveryResult = await channelMap[channel](event);
      recordDelivery(result);
      recordAnalytics({
        type: event.type,
        channel,
        success: result.success,
        userId: event.userId,
        locale: event.locale,
        timestamp: result.timestamp
      });
      if (!result.success) {
        queueRetry({ event, attempt: 1, lastAttemptAt: Date.now() });
      }
    } catch (error) {
      queueRetry({ event, attempt: 1, lastAttemptAt: Date.now() });
      recordAnalytics({
        type: event.type,
        channel,
        success: false,
        userId: event.userId,
        locale: event.locale,
        timestamp: Date.now()
      });
    }
  }
}

export function recordDelivery(result: DeliveryResult) {
  deliveryHistory.push(result);
}

export function getDeliveryHistory() {
  return deliveryHistory;
}

export { getAnalytics };

function queueRetry(record: RetryRecord) {
  if (record.attempt >= 3) {
    deadLetterQueue.push(record);
    return;
  }
  retryQueue.push(record);
}

export async function processRetryQueue() {
  const now = Date.now();
  while (retryQueue.length > 0) {
    const record = retryQueue.shift();
    if (!record) break;
    if (now - record.lastAttemptAt < 5000) {
      retryQueue.push(record);
      break;
    }
    try {
      const toSend = record.event.channelPreferences;
      await Promise.all(toSend.map(channel => channelMap[channel](record.event)));
      recordDelivery({
        eventId: record.event.eventId,
        channel: 'email',
        success: true,
        timestamp: Date.now()
      });
      recordAnalytics({
        type: record.event.type,
        channel: 'email',
        success: true,
        userId: record.event.userId,
        locale: record.event.locale,
        timestamp: Date.now()
      });
    } catch (error) {
      const nextAttempt = record.attempt + 1;
      record.lastAttemptAt = now;
      queueRetry({ ...record, attempt: nextAttempt });
    }
  }
}

export function getDeadLetterQueue() {
  return deadLetterQueue;
}
