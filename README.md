# Financial Notification Backend

A TypeScript event-driven backend for financial notifications that supports:

- 25+ financial event types
- Multi-channel delivery: email, SMS, push, WhatsApp, in-app
- User preference management
- TRAI DND compliance enforcement
- Delivery tracking and dead-letter queue
- Retry strategy with exponential backoff
- Template engine with personalization and localization
- Frequency capping and quiet hours enforcement
- Real-time analytics pipeline

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Build the project:

   ```bash
   npm run build
   ```

3. Run locally:

   ```bash
   npm run dev
   ```

4. API endpoints:

   - `GET /health`
   - `POST /preferences`
   - `GET /preferences/:userId`
   - `POST /dnd/:userId/:state`
   - `POST /notify`
   - `GET /deliveries`
   - `GET /analytics`
   - `GET /dead-letter`
   - `POST /retry`

## Deployment

This project includes `vercel.json` configuration. Deploy to Vercel using:

```bash
vercel
```

Or connect the repository to Vercel and deploy using the dashboard.

## Repository files to push

- `package.json`
- `tsconfig.json`
- `vercel.json`
- `.gitignore`
- `README.md`
- `src/`

## Notes

- Replace stub channel senders with real provider integrations for production.
- Store preferences and analytics in persistent storage instead of in-memory maps.
