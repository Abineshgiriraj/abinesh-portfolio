import { Component } from 'react';
import './PortfolioErrorBoundary.css';

/* A visual recovery state is preferable to an unexplained blank screen.
   The boundary also enables a contained fallback for animated sections. */
export default class PortfolioErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('Portfolio component error:', error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;
    if (this.props.fallback) return this.props.fallback;

    return (
      <main className="portfolio-error-screen">
        <span className="portfolio-error-brand">AG<span>.Dev</span></span>
        <h1>Something interrupted the experience.</h1>
        <p>The portfolio couldn't finish loading. You can refresh to try again, or contact me directly.</p>
        {import.meta.env.DEV && (
          <pre className="portfolio-error-diagnostic">{String(this.state.error?.message || this.state.error)}</pre>
        )}
        <div className="portfolio-error-actions">
          <button type="button" onClick={() => window.location.reload()}>Reload portfolio ↻</button>
          <a href="mailto:05abinesh06@gmail.com">Email me ↗</a>
        </div>
      </main>
    );
  }
}
