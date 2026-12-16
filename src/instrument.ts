import * as Sentry from '@sentry/nestjs';

Sentry.init({
  dsn: process.env.SENTRY_DSN ?? 'http://public@localhost/1', // placeholder, replace with your DSN
  tracesSampleRate: 1,
});
