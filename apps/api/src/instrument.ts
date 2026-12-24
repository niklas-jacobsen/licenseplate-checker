import * as Sentry from '@sentry/bun'

Sentry.init({
  dsn: 'https://99b80168ff334e9bd6a77ceb04b6d8b9@o4510930471026688.ingest.us.sentry.io/4510930544033792',
  environment: process.env.SENTRY_ENVIRONMENT || 'development',
  enabled: process.env.NODE_ENV === 'production',
  // Sentry 11 collects all of this by default. The privacy policy
  // (apps/web/app/privacy/page.tsx) says we don't send it, so keep them in step.
  dataCollection: {
    userInfo: false,
    cookies: false,
    httpHeaders: false,
    httpBodies: [],
    urlQueryParams: false,
    databaseQueryData: false,
    queues: false,
    stackFrameVariables: false,
  },
})
