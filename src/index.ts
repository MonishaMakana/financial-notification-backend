import express from 'express';
import morgan from 'morgan';
import { eventBus } from './events';
import { ALL_EVENT_TYPES, pickPreferredChannels, shouldSendNotification } from './utils';
import { buildEventId } from './utils';
import { getPreferences, setPreferences } from './userPreferences';
import { renderTemplate } from './templateEngine';
import { deliverEvent, getDeliveryHistory, getAnalytics, getDeadLetterQueue, processRetryQueue } from './delivery/deliverer';
import { enforceDnd, setDnd } from './dnd';
import { UserPreferences, NotificationEvent, ChannelType } from './types';
import { canSendNotification, trackNotificationSent } from './notificationTracker';

const app = express();
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (req, res) => res.json({ status: 'ok', timestamp: Date.now() }));

// root route for platforms like Vercel that hit '/' by default
app.get('/', (req, res) => res.send('Notification backend running'));

app.post('/preferences', (req, res) => {
  const preferences: UserPreferences = req.body;
  setPreferences(preferences);
  res.json({ success: true, preferences });
});

app.get('/preferences/:userId', (req, res) => {
  const preferences = getPreferences(req.params.userId);
  res.json({ preferences });
});

app.post('/dnd/:userId/:state', (req, res) => {
  const state = req.params.state === 'on';
  setDnd(req.params.userId, state);
  res.json({ success: true, userId: req.params.userId, dnd: state });
});

app.post('/notify', async (req, res) => {
  const data = req.body as Partial<NotificationEvent>;
  if (!data.userId || !data.type || !data.channelPreferences || !Array.isArray(data.channelPreferences)) {
    return res.status(400).json({ error: 'Missing required notification fields.' });
  }
  if (!ALL_EVENT_TYPES.includes(data.type as any)) {
    return res.status(400).json({ error: 'Unsupported event type.' });
  }

  const preferences = getPreferences(data.userId);
  if (!shouldSendNotification(preferences, Date.now())) {
    return res.status(202).json({ blocked: true, reason: 'Quiet hours enforced.' });
  }
  if (!canSendNotification(data.userId, preferences)) {
    return res.status(202).json({ blocked: true, reason: 'Frequency cap enforced.' });
  }

  const allowedChannels = pickPreferredChannels(preferences.channels, data.channelPreferences as ChannelType[]);
  const effectiveChannels = enforceDnd({
    eventId: buildEventId(data.userId, data.type),
    type: data.type,
    channelPreferences: allowedChannels,
    userId: data.userId,
    payload: data.payload || {},
    locale: data.locale || preferences.locale,
    receivedAt: Date.now()
  }, preferences, allowedChannels);

  const event: NotificationEvent = {
    eventId: buildEventId(data.userId, data.type),
    type: data.type,
    channelPreferences: effectiveChannels,
    userId: data.userId,
    payload: data.payload || {},
    locale: data.locale || preferences.locale,
    receivedAt: Date.now()
  };

  eventBus.publish(event).catch(error => {
    console.error('Publish error', error);
  });
  trackNotificationSent(data.userId);

  res.json({ success: true, event, message: renderTemplate(event) });
});

app.get('/deliveries', (req, res) => res.json({ history: getDeliveryHistory() }));
app.get('/analytics', (req, res) => res.json({ analytics: getAnalytics() }));
app.get('/dead-letter', (req, res) => res.json({ deadLetter: getDeadLetterQueue() }));
app.post('/retry', async (req, res) => {
  await processRetryQueue();
  res.json({ success: true });
});

if (!process.env.VERCEL) {
  app.listen(4000, () => {
    console.log('Notification backend listening on port 4000');
  });
}

const deliveryHandler = async (event: NotificationEvent) => {
  await deliverEvent(event, event.channelPreferences as ChannelType[]);
};

eventBus.subscribe(deliveryHandler);

// Export the Express app as the default export so Vercel (serverless) can use it.
export default app;
