import { Component, type ErrorInfo, type ReactNode } from 'react'

interface SubscribeErrorBoundaryProps {
  children: ReactNode
}

interface SubscribeErrorBoundaryState {
  hasError: boolean
}

/**
 * Isolate subscribe-popup failures so a storage/runtime error cannot blank the site.
 */
export class SubscribeErrorBoundary extends Component<
  SubscribeErrorBoundaryProps,
  SubscribeErrorBoundaryState
> {
  state: SubscribeErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): SubscribeErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Swallow — the rest of the page must keep rendering.
  }

  render() {
    if (this.state.hasError) return null
    return this.props.children
  }
}
