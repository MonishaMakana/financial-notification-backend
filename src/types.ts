export type ChannelType = 'email' | 'sms' | 'push' | 'whatsapp' | 'inApp';

export type Locale = 'en' | 'hi' | 'es' | 'fr';

export interface NotificationEvent {
  eventId: string;
  type: string;
  channelPreferences: ChannelType[];
  userId: string;
  payload: Record<string, any>;
  locale: Locale;
  tags?: string[];
  receivedAt: number;
}

export interface UserPreferences {
  userId: string;
  channels: ChannelType[];
  locale: Locale;
  allowMarketing: boolean;
  quietHours: {
    start: number;
    end: number;
  };
  frequencyCap: {
    windowMinutes: number;
    maxMessages: number;
  };
}

export interface DeliveryResult {
  eventId: string;
  channel: ChannelType;
  success: boolean;
  error?: string;
  timestamp: number;
}

export interface AnalyticsRecord {
  type: string;
  channel: ChannelType;
  success: boolean;
  userId: string;
  locale: Locale;
  timestamp: number;
}

export interface RetryRecord {
  event: NotificationEvent;
  attempt: number;
  lastAttemptAt: number;
}
