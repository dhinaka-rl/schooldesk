
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Spinner from "../components/ui/Spinner";

describe("Spinner Component", () => {
  it("should display loading spinner", () => {
    render(<Spinner />);

    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("should have default class names", () => {
    render(<Spinner />);

    const spinner = screen.getByRole("status");

    expect(spinner).toHaveClass("animate-spin");
    expect(spinner).toHaveClass("h-5", "w-5");
  });

  it("should accept custom className", () => {
    render(<Spinner className="h-8 w-8" />);

    const spinner = screen.getByRole("status");

    expect(spinner).toHaveClass("h-8", "w-8");
  });

  it("should have Loading accessibility label", () => {
    render(<Spinner />);

    expect(screen.getByLabelText("Loading")).toBeInTheDocument();
  });
});
