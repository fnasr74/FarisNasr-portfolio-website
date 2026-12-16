import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import posthog from 'posthog-js'
import { PostHogErrorBoundary, PostHogProvider } from '@posthog/react'

import { App } from './app/App'
import './styles.css'

// Read the project token without a fallback value. When it is missing, leave the SDK
// uninitialised and skip PostHogProvider rather than using a placeholder key.
const posthogToken = import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim()

if (posthogToken) {
  posthog.init(posthogToken, {
    api_host: import.meta.env.VITE_PUBLIC_POSTHOG_HOST,
    defaults: '2026-08-30',
    // Uncaught errors and unhandled promise rejections; React render errors are caught by PostHogErrorBoundary below.
    capture_exceptions: true,
    // Structured logs sent through posthog.logger only; console output is not forwarded.
    logs: {
      serviceName: 'farisnasr-portfolio-web',
      environment: import.meta.env.MODE,
    },
  })
  posthog.logger.info('portfolio app started', { mode: import.meta.env.MODE })
} else if (import.meta.env.DEV) {
  console.error(
    'VITE_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once VITE_PUBLIC_POSTHOG_PROJECT_TOKEN is configured',
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {posthogToken ? (
      <PostHogProvider client={posthog}>
        <PostHogErrorBoundary>
          <App />
        </PostHogErrorBoundary>
      </PostHogProvider>
    ) : (
      <App />
    )}
  </StrictMode>,
)
