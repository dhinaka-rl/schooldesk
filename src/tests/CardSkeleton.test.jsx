
import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import CardSkeleton from "../components/ui/CardSkeleton";

describe("CardSkeleton Component", () => {
  it("should display default 3 skeleton cards", () => {
    const { container } = render(<CardSkeleton />);

    const cards = container.querySelectorAll(
      ".rounded-lg.border"
    );

    expect(cards).toHaveLength(3);
  });

  it("should accept custom count", () => {
    const { container } = render(<CardSkeleton count={5} />);

    const cards = container.querySelectorAll(
      ".rounded-lg.border"
    );

    expect(cards).toHaveLength(5);
  });

  it("should have aria-busy true", () => {
    const { container } = render(<CardSkeleton />);

    expect(container.firstChild).toHaveAttribute(
      "aria-busy",
      "true"
    );
  });
});

