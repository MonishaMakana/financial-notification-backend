import { UserPreferences } from './types';

const notificationHistory = new Map<string, number[]>();

export function canSendNotification(userId: string, preferences: UserPreferences): boolean {
  const now = Date.now();
  const windowMs = preferences.frequencyCap.windowMinutes * 60_000;
  const cutoff = now - windowMs;
  const timestamps = notificationHistory.get(userId) || [];
  const recent = timestamps.filter(ts => ts >= cutoff);
  notificationHistory.set(userId, recent);
  return recent.length < preferences.frequencyCap.maxMessages;
}

export function trackNotificationSent(userId: string): void {
  const now = Date.now();
  const timestamps = notificationHistory.get(userId) || [];
  timestamps.push(now);
  notificationHistory.set(userId, timestamps);
}
