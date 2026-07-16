"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";
import { Button } from "@/components/design-system/ui/button";

type Props = { children: ReactNode; fallbackTitle?: string };
type State = { hasError: boolean };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("ErrorBoundary:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 p-8 text-center">
          <h2 className="text-h2">{this.props.fallbackTitle ?? "Something went wrong"}</h2>
          <p className="text-body-sm text-muted-foreground">Please try again or return home.</p>
          <Button onClick={() => this.setState({ hasError: false })}>Try again</Button>
        </div>
      );
    }
    return this.props.children;
  }
}
