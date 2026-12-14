
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ErrorState from "../components/ui/ErrorState";

describe("ErrorState Component", () => {
  it("should display error message", () => {
    const error = {
      response: { status: 404 },
    };

    render(
      <MemoryRouter>
        <ErrorState error={error} />
      </MemoryRouter>
    );

    expect(
      screen.getByText("The requested data was not found.")
    ).toBeInTheDocument();
  });

  it("should display Try Again button for normal errors", () => {
    const onRetry = vi.fn();

    render(
      <MemoryRouter>
        <ErrorState error={{ response: { status: 500 } }} onRetry={onRetry} />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("button", { name: "Try Again" })
    ).toBeInTheDocument();
  });

  it("should call onRetry when clicked", () => {
    const onRetry = vi.fn();

    render(
      <MemoryRouter>
        <ErrorState error={{ response: { status: 500 } }} onRetry={onRetry} />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: "Try Again" }));

    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("should display dashboard link for 401 errors", () => {
    render(
      <MemoryRouter>
        <ErrorState error={{ response: { status: 401 } }} onRetry={vi.fn()} />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("link", { name: "Go to dashboard" })
    ).toBeInTheDocument();
  });
});
