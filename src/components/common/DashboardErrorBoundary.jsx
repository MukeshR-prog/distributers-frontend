"use client";

import React from "react";

export default class DashboardErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    console.error("DashboardErrorBoundary caught an error:", error, errorInfo);
  }

  resetErrorBoundary = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    if (this.props.onReset) {
      this.props.onReset();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[400px] text-center p-8 bg-rose-50/10 dark:bg-rose-955/5 border border-rose-250/20 dark:border-rose-800/10 rounded-3xl transition-colors duration-300">
          <div className="w-16 h-16 rounded-2xl bg-rose-100 dark:bg-rose-950 flex items-center justify-center mb-6">
            <svg className="w-8 h-8 text-rose-600 dark:text-rose-455" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          
          <h3 className="text-lg font-black text-gray-900 dark:text-white mb-2">
            Workspace Render Exception
          </h3>
          
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-6 max-w-md leading-relaxed">
            An unexpected error occurred while loading this workspace. The error has been logged, and you can try recovering the workspace by resetting below.
          </p>

          <div className="flex gap-4">
            <button
              onClick={this.resetErrorBoundary}
              className="inline-flex items-center justify-center px-6 py-2.5 text-xs font-black uppercase tracking-wider text-white bg-rose-600 hover:bg-rose-750 rounded-xl shadow-lg shadow-rose-600/20 active:scale-[0.98] transition-all cursor-pointer"
            >
              Reset Workspace
            </button>
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center px-6 py-2.5 text-xs font-black uppercase tracking-wider text-gray-700 dark:text-gray-250 bg-white dark:bg-gray-850 hover:bg-gray-50 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-800 rounded-xl active:scale-[0.98] transition-all cursor-pointer"
            >
              Reload Page
            </button>
          </div>

          {process.env.NODE_ENV !== "production" && this.state.error && (
            <details className="mt-8 text-left max-w-xl w-full bg-gray-50 dark:bg-gray-950 border border-gray-150 dark:border-gray-800 rounded-2xl p-4 text-xs font-mono overflow-auto max-h-60 text-rose-650 dark:text-rose-400">
              <summary className="cursor-pointer font-bold select-none text-gray-500 dark:text-gray-400 mb-2">
                Technical Details (Dev Mode Only)
              </summary>
              <p className="font-extrabold mb-1">{this.state.error.toString()}</p>
              <pre className="whitespace-pre-wrap mt-2">{this.state.errorInfo?.componentStack}</pre>
            </details>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}
