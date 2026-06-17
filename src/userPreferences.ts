import { ChannelType, Locale, UserPreferences } from './types';

const defaultPreferences: UserPreferences = {
  userId: 'unknown',
  channels: ['email', 'sms', 'inApp'],
  locale: 'en',
  allowMarketing: false,
  quietHours: {
    start: 22,
    end: 6
  },
  frequencyCap: {
    windowMinutes: 60,
    maxMessages: 5
  }
};

const preferenceStore = new Map<string, UserPreferences>();

export function getPreferences(userId: string): UserPreferences {
  return preferenceStore.get(userId) || { ...defaultPreferences, userId };
}

export function setPreferences(preferences: UserPreferences): UserPreferences {
  preferenceStore.set(preferences.userId, preferences);
  return preferences;
}

export function resetPreferences(userId: string): UserPreferences {
  preferenceStore.delete(userId);
  return getPreferences(userId);
}

export function isChannelAllowed(userId: string, channel: ChannelType): boolean {
  const preferences = getPreferences(userId);
  return preferences.channels.includes(channel);
}

export function getActiveChannels(userId: string): ChannelType[] {
  return getPreferences(userId).channels;
}
