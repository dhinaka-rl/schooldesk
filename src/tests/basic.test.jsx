import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

function TestButton() {
  return <button>Save</button>;
}

describe("Button Test", () => {
  it("should display Save button", () => {
    render(<TestButton />);

    expect(
      screen.getByRole("button", { name: "Save" })
    ).toBeInTheDocument();
  });
});