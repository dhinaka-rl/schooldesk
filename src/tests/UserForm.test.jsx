
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import UserForm from "../UserForm";

vi.mock("../ui", () => ({
  Modal: ({ children, title }) => (
    <div>
      <h2>{title}</h2>
      {children}
    </div>
  ),
}));

const initialForm = {
  mode: "create",
  data: {
    firstName: "John",
    email: "john@gmail.com",
    phone: "9876543210",
    age: "20",
    gender: "male",
    role: "student",
    status: "Active",
    detail: "Class 10-A",
  },
};

describe("UserForm Testing", () => {
  it("should display all input fields", () => {
    render(
      <UserForm form={initialForm} onClose={vi.fn()} onSubmit={vi.fn()} />
    );

    expect(screen.getByPlaceholderText("Class 10-A"))
      .toBeInTheDocument();

    expect(screen.getByDisplayValue("John")).toBeInTheDocument();
    expect(screen.getByDisplayValue("john@gmail.com")).toBeInTheDocument();
  });

  it("should accept correct input and create user", () => {
    const onSubmit = vi.fn();

    const { container } = render(
      <UserForm form={initialForm} onClose={vi.fn()} onSubmit={onSubmit} />
    );

    const form = container.querySelector("form");

    fireEvent.submit(form);

    expect(onSubmit).toHaveBeenCalledWith(initialForm.data);
  });

  it("should reject incorrect email", () => {
    const { container } = render(
      <UserForm form={initialForm} onClose={vi.fn()} onSubmit={vi.fn()} />
    );

    const email = container.querySelector('input[type="email"]');

    fireEvent.change(email, { target: { value: "invalid-email" } });

    expect(email.checkValidity()).toBe(false);
  });

  it("should reject invalid phone number", () => {
    const { container } = render(
      <UserForm form={initialForm} onClose={vi.fn()} onSubmit={vi.fn()} />
    );

    const phone = container.querySelector('input[pattern]');

    fireEvent.change(phone, { target: { value: "123" } });

    expect(phone.checkValidity()).toBe(false);
  });

  it("should reject age below minimum value", () => {
    const { container } = render(
      <UserForm form={initialForm} onClose={vi.fn()} onSubmit={vi.fn()} />
    );

    const age = container.querySelector('input[type="number"]');

    fireEvent.change(age, { target: { value: "3" } });

    expect(age.checkValidity()).toBe(false);
  });

  it("should reject empty required fields", () => {
    const { container } = render(
      <UserForm form={initialForm} onClose={vi.fn()} onSubmit={vi.fn()} />
    );

    const name = container.querySelector('input:not([type])');

    fireEvent.change(name, { target: { value: "" } });

    expect(name.checkValidity()).toBe(false);
  });
});
