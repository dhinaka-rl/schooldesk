
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import EmptyState from "../components/ui/EmptyState";

describe("EmptyState Component", () => {
  it("should display default message", () => {
    render(<EmptyState />);

    expect(screen.getByText("No data found.")).toBeInTheDocument();
  });

  it("should display custom message", () => {
    render(<EmptyState message="No students found." />);

    expect(screen.getByText("No students found.")).toBeInTheDocument();
  });

  it("should display hint when provided", () => {
    render(
      <EmptyState
        message="No users found."
        hint="Try changing your filters."
      />
    );

    expect(
      screen.getByText("Try changing your filters.")
    ).toBeInTheDocument();
  });
});
