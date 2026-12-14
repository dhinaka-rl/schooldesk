
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LoadingButton from "../components/ui/LoadingButton";

describe("LoadingButton Component", () => {
  it("should display button text", () => {
    render(<LoadingButton>Save</LoadingButton>);

    expect(
      screen.getByRole("button", { name: "Save" })
    ).toBeInTheDocument();
  });

  it("should disable button when loading", () => {
    render(<LoadingButton loading>Save</LoadingButton>);

    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("should disable button when disabled is true", () => {
    render(<LoadingButton disabled>Save</LoadingButton>);

    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("should call onClick when clicked", async () => {
    const user = userEvent.setup();
    let clicked = false;

    render(
      <LoadingButton onClick={() => (clicked = true)}>
        Save
      </LoadingButton>
    );

    await user.click(screen.getByRole("button"));

    expect(clicked).toBe(true);
  });
});
