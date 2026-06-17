# Project Report

## Project Overview

This project implements an event-driven financial notification backend supporting 25+ financial event types. It can route notifications across email, SMS, push notifications, WhatsApp, and in-app channels while honoring user preferences, quiet hours, frequency capping, and TRAI DND compliance.

## Architecture

- `src/index.ts`: Express API and entry point.
- `src/events.ts`: Simple event bus for event-driven processing.
- `src/types.ts`: Shared type definitions for events, preferences, delivery, and analytics.
- `src/userPreferences.ts`: In-memory user preference management.
- `src/dnd.ts`: TRAI DND compliance enforcement.
- `src/notificationTracker.ts`: Frequency capping and notification count tracking.
- `src/templateEngine.ts`: Template rendering with personalization and localization.
- `src/delivery/deliverer.ts`: Delivery orchestration, retry queue, dead-letter queue, and tracking.
- `src/analyticsPipeline.ts`: Analytics ingestion and reporting.

## Key Features

- 25+ financial event types covered.
- Multi-channel delivery architecture.
- In-app and DND-safe routing.
- Delivery history tracking and dead-letter management.
- Retry mechanism for failed deliveries.
- Template personalization and locale-based messaging.
- Quiet hours and frequency cap enforcement.
- Real-time analytics ingestion.

## Implementation Notes

- All channel adapters are currently stubbed for demo purposes.
- Analytics are stored in-memory for fast prototyping.
- For production, persistent storage and a message queue should replace in-memory maps.

## Deployment

The project is configured for Vercel with `vercel.json`. Deploy by connecting the repo to Vercel or using the CLI.
