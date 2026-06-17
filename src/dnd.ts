import { NotificationEvent, UserPreferences, ChannelType } from './types';

const dndRegistry = new Map<string, boolean>();

export function setDnd(userId: string, isDndEnabled: boolean) {
  dndRegistry.set(userId, isDndEnabled);
}

export function isDndEnabled(userId: string): boolean {
  return dndRegistry.get(userId) ?? false;
}

export function enforceDnd(event: NotificationEvent, preferences: UserPreferences, channels: ChannelType[]) {
  if (isDndEnabled(event.userId)) {
    return channels.filter(channel => channel === 'inApp');
  }
  return channels;
}
