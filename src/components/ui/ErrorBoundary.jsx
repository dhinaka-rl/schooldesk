import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Render error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-page text-body p-6 text-center">
          <p className="text-xl font-bold text-title">Something went wrong.</p>
          <p className="text-sm text-muted">Reload the page to try again.</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-2 bg-btn hover:bg-btn-hover text-btn-text hover:text-btn-hover-text text-sm px-4 py-2 rounded transition active:scale-95"
          >
            Reload page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}