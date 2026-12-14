
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import ErrorBoundary from "../components/ui/ErrorBoundary";

function ProblemComponent() {
  throw new Error("Test render error");
}

describe("ErrorBoundary Component", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should render children normally", () => {
    render(
      <ErrorBoundary>
        <p>Dashboard Content</p>
      </ErrorBoundary>
    );

    expect(screen.getByText("Dashboard Content"))
      .toBeInTheDocument();
  });

  it("should display fallback UI when child throws error", () => {
    render(
      <ErrorBoundary>
        <ProblemComponent />
      </ErrorBoundary>
    );

    expect(screen.getByText("Something went wrong."))
      .toBeInTheDocument();

    expect(screen.getByText("Reload the page to try again."))
      .toBeInTheDocument();
  });

  it("should display Reload page button", () => {
    render(
      <ErrorBoundary>
        <ProblemComponent />
      </ErrorBoundary>
    );

    expect(
      screen.getByRole("button", { name: "Reload page" })
    ).toBeInTheDocument();
  });
});
