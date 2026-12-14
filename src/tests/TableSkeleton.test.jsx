
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import TableSkeleton from "../components/ui/TableSkeleton";

describe("TableSkeleton Component", () => {
  it("should display loading table", () => {
    render(<TableSkeleton />);

    expect(screen.getByLabelText("Loading table")).toBeInTheDocument();
  });

  it("should have aria-busy true", () => {
    render(<TableSkeleton />);

    expect(screen.getByLabelText("Loading table"))
      .toHaveAttribute("aria-busy", "true");
  });

  it("should render default 6 rows and 4 columns", () => {
    const { container } = render(<TableSkeleton />);

    const rows = container.querySelectorAll(".flex.gap-4");

    expect(rows).toHaveLength(6);
    expect(rows[0].querySelectorAll(".skeleton")).toHaveLength(4);
  });

  it("should accept custom rows and columns", () => {
    const { container } = render(
      <TableSkeleton rows={3} cols={2} />
    );

    const rows = container.querySelectorAll(".flex.gap-4");

    expect(rows).toHaveLength(3);
    expect(rows[0].querySelectorAll(".skeleton")).toHaveLength(2);
  });
});
