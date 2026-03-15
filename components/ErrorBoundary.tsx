"use client";

import { Component, ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallbackLabel?: string;
}

interface State {
  hasError: boolean;
  error: string | null;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-xl bg-red-950/30 p-5 ring-1 ring-red-900/30">
          <p className="text-sm font-medium text-red-400">
            {this.props.fallbackLabel ?? "Something went wrong"}
          </p>
          {this.state.error && (
            <p className="mt-1 text-xs text-red-400/70">{this.state.error}</p>
          )}
        </div>
      );
    }
    return this.props.children;
  }
}
