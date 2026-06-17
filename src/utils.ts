import { ChannelType, Locale, UserPreferences } from './types';

export const ALL_EVENT_TYPES = [
  'transaction_alert',
  'settlement_confirmation',
  'margin_call',
  'portfolio_rebalance',
  'sip_reminder',
  'price_alert',
  'expiry_notification',
  'regulatory_notice',
  'tax_report',
  'interest_credit',
  'dividend_payment',
  'account_statement',
  'kyc_reminder',
  'loan_due_reminder',
  'credit_limit_alert',
  'fraud_alert',
  'account_security',
  'market_open',
  'market_close',
  'investment_opportunity',
  'trade_execution',
  'margin_update',
  'cash_call',
  'policy_change',
  'rate_change',
  'payment_received',
  'withdrawal_confirmation',
  'fund_transfer_alert',
  'subscription_to_subscription',
  'service_update',
  'balance_threshold',
  'compliance_update',
  'remediation_task',
  'settlement_delay',
  'portfolio_summary',
  'insurance_renewal'
] as const;

export const CHANNEL_LABELS: Record<ChannelType, string> = {
  email: 'Email',
  sms: 'SMS',
  push: 'Push Notification',
  whatsapp: 'WhatsApp',
  inApp: 'In-App'
};

export const LOCALE_STRINGS: Record<Locale, Record<string, string>> = {
  en: {
    greeting: 'Hello',
    signature: 'Regards, Your Financial Alerts Team'
  },
  hi: {
    greeting: 'नमस्ते',
    signature: 'सादर, आपकी वित्तीय अलर्ट टीम'
  },
  es: {
    greeting: 'Hola',
    signature: 'Saludos, Equipo de Alertas Financieras'
  },
  fr: {
    greeting: 'Bonjour',
    signature: 'Cordialement, Équipe des Alertes Financières'
  }
};

export function isWithinQuietHours(startHour: number, endHour: number, timestamp: number): boolean {
  const date = new Date(timestamp);
  const hour = date.getHours();
  if (startHour === endHour) return true;
  if (startHour < endHour) {
    return hour >= startHour && hour < endHour;
  }
  return hour >= startHour || hour < endHour;
}

export function buildEventId(userId: string, type: string): string {
  return `${userId}-${type}-${Date.now()}`;
}

export function pickPreferredChannels(preferences: ChannelType[], requested: ChannelType[]): ChannelType[] {
  return requested.filter(channel => preferences.includes(channel));
}

export function shouldSendNotification(preferences: UserPreferences, timestamp: number): boolean {
  if (isWithinQuietHours(preferences.quietHours.start, preferences.quietHours.end, timestamp)) {
    return false;
  }
  return true;
}
