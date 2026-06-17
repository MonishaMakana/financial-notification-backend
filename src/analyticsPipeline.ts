import { AnalyticsRecord } from './types';

const analyticsStore: AnalyticsRecord[] = [];

export function recordAnalytics(record: AnalyticsRecord) {
  analyticsStore.push(record);
}

export function getAnalytics() {
  return analyticsStore;
}

export function getSuccessRateByChannel(channel: string) {
  const items = analyticsStore.filter(record => record.channel === channel);
  const total = items.length;
  const success = items.filter(record => record.success).length;
  return total === 0 ? 0 : (success / total) * 100;
}

export function getEventCountsByType() {
  return analyticsStore.reduce<Record<string, number>>((acc, record) => {
    acc[record.type] = (acc[record.type] || 0) + 1;
    return acc;
  }, {});
}
