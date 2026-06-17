# Feedback Report

## What Worked Well

- Clean event-driven architecture for notifications.
- Modular channel adapters and delivery orchestration.
- User preferences and DND compliance handled clearly.
- Template engine supports localization and personalization.
- Build and runtime behavior validated with TypeScript compilation.

## Areas for Improvement

- Replace in-memory stores with a database for production readiness.
- Add actual provider integrations for email, SMS, WhatsApp, and push.
- Expand analytics to persistent dashboards and alerting.
- Add unit and integration tests for event routing.
- Support native retry backoff and queue persistence.

## Lessons Learned

- Quiet hours and frequency capping are essential for customer trust.
- TRAI DND enforcement must route notifications to in-app when external channels are blocked.
- Event-driven flows simplify multi-channel fan-out.

## Next Steps

- Implement provider-specific channel adapters.
- Add persistent storage (PostgreSQL, Redis, or MongoDB).
- Integrate a proper message broker for durability.
- Deploy on Vercel and add CI/CD validation.
