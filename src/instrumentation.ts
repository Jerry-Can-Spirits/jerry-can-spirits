import type { Instrumentation } from 'next'

// This file has to live in src/. Next.js looks for it beside the app
// directory's parent, so the copy that sat at the repo root until December
// 2026 was never loaded and this hook never ran.
//
// There is no register(): the Sentry server SDK it used to initialise is
// built on Node internals that workerd does not provide, and never sent an
// event from this site (docs/SENTRY_SERVER_CAPTURE.md).

// Every uncaught server error, whether in a route handler, a server
// component or a server action, lands here. The Sentry SDK's own capture is
// a no-op on the Worker (src/lib/server-error-capture.ts explains), so this
// posts the event itself.
export const onRequestError: Instrumentation.onRequestError = async (err, request, context) => {
  const { captureServerError } = await import('./lib/server-error-capture')
  await captureServerError(err, {
    tags: {
      source: 'onRequestError',
      method: request.method,
      path: request.path,
      routePath: context.routePath,
      routeType: context.routeType,
    },
  })
}
